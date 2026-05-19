import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline'
import api from '../api/client'

interface SchedulerStatus {
  is_running: boolean
  type: string | null
  start_time: string | null
  last_result?: { status?: string; created?: number; hash?: string; message?: string } | null
  last_error?: string | null
  last_error_type?: string | null
  last_traceback?: string | null
}

export default function SchedulerStatusIndicator() {
  const [status, setStatus] = useState<SchedulerStatus>({
    is_running: false,
    type: null,
    start_time: null,
    last_result: null,
    last_error: null,
    last_error_type: null,
    last_traceback: null,
  })

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const response = await api.get('/scheduler-status/')
        setStatus(response.data)
      } catch (error) {
        console.error('Failed to fetch scheduler status:', error)
      }
    }

    // Initial check
    checkStatus()

    // Poll frequently enough to catch short-lived runs and show completion/failure.
    const interval = setInterval(checkStatus, 1500)

    return () => clearInterval(interval)
  }, [status.is_running])

  if (!status.is_running) {
    if (!status.last_result && !status.last_error) {
      return null
    }
  }

  const getStatusText = () => {
    if (status.type === 'main') {
      return 'Generating main schedule...'
    } else if (status.type === 'electives') {
      return 'Generating electives...'
    }
    if (status.last_error) {
      return `Last run failed${status.last_error_type ? ` (${status.last_error_type})` : ''}: ${status.last_error}${status.last_traceback ? `\n\n${status.last_traceback}` : ''}`
    }
    if (status.last_result?.status) {
      const suffix = typeof status.last_result.created === 'number' ? ` (${status.last_result.created} slots)` : ''
      const msg = status.last_result.message ? `\n\n${status.last_result.message}` : ''
      return `Last run: ${status.last_result.status}${suffix}${msg}`
    }
    return 'Scheduler running...'
  }

  const getLabel = () => {
    if (status.is_running) return status.type === 'electives' ? 'Electives' : 'Schedule'
    if (status.last_error) return 'Error'
    if (status.last_result?.status === 'infeasible') return 'Infeasible'
    if (status.last_result?.status === 'no-change') return 'No Change'
    return 'Done'
  }

  const isErrorState = Boolean(status.last_error || status.last_result?.status === 'infeasible')

  const getIcon = () => {
    if (status.is_running) return <CircularProgress size={16} thickness={5} sx={{ color: 'inherit' }} />
    if (isErrorState) return <ErrorOutlineIcon fontSize="small" />
    return <CheckCircleIcon fontSize="small" />
  }

  return (
    <Tooltip title={getStatusText()} placement="bottom">
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          px: 1.5,
          py: 0.5,
          borderRadius: 2,
          bgcolor: isErrorState ? 'error.main' : status.is_running ? 'primary.main' : status.last_result?.status === 'no-change' ? 'warning.main' : 'success.main',
          color: 'primary.contrastText',
          boxShadow: 2,
        }}
      >
        {getIcon()}
        <Typography variant="caption" fontWeight={600}>
          {getLabel()}
        </Typography>
      </Box>
    </Tooltip>
  )
}
