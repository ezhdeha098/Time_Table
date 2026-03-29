import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'
import api from '../api/client'

interface SchedulerStatus {
  is_running: boolean
  type: string | null
  start_time: string | null
}

export default function SchedulerStatusIndicator() {
  const [status, setStatus] = useState<SchedulerStatus>({
    is_running: false,
    type: null,
    start_time: null,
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

    // Poll every 2 seconds when running, every 5 seconds when idle
    const interval = setInterval(
      checkStatus,
      status.is_running ? 2000 : 5000
    )

    return () => clearInterval(interval)
  }, [status.is_running])

  if (!status.is_running) {
    return null
  }

  const getStatusText = () => {
    if (status.type === 'main') {
      return 'Generating main schedule...'
    } else if (status.type === 'electives') {
      return 'Generating electives...'
    }
    return 'Scheduler running...'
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
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          boxShadow: 2,
        }}
      >
        <CircularProgress size={16} thickness={5} sx={{ color: 'inherit' }} />
        <Typography variant="caption" fontWeight={600}>
          {status.type === 'main' ? 'Schedule' : 'Electives'}
        </Typography>
      </Box>
    </Tooltip>
  )
}
