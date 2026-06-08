import React, { useState } from 'react'
import Planner from '../components/Planner'
import UploadExcel from '../components/UploadExcel'
import RunSchedule from '../components/RunSchedule'
import api from '../api/client'
import { toast } from '../utils/toast'
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@mui/material'
import Grid from '@mui/material/GridLegacy'
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep'

export default function PlannerPage() {
  const [clearDialogOpen, setClearDialogOpen] = useState(false)
  const [clearing, setClearing] = useState(false)
  const [dataVersion, setDataVersion] = useState(0)
  const [resetVersion, setResetVersion] = useState(0)

  const handleClearAll = async () => {
    setClearing(true)
    try {
      await api.post('/clear-all/')
      toast.success('All data cleared', { description: 'Database has been reset successfully.' })
      setDataVersion((prev) => prev + 1)
      setResetVersion((prev) => prev + 1)
      setClearDialogOpen(false)
    } catch (err: any) {
      const msg = err?.response?.data?.error || err.message || 'Clear failed'
      toast.error('Clear failed', { description: msg })
    } finally {
      setClearing(false)
    }
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>Subject Planner</Typography>
          <Typography variant="body2" color="text.secondary">Upload the latest data and adjust capacity in one place.</Typography>
        </Box>
        <Button 
          variant="outlined" 
          color="error" 
          startIcon={<DeleteSweepIcon />}
          onClick={() => setClearDialogOpen(true)}
        >
          Clear All Data
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={12}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <UploadExcel
              resetToken={resetVersion}
              onUploaded={() => setDataVersion((prev) => prev + 1)}
            />
            <RunSchedule refreshToken={dataVersion} />
            <Planner refreshToken={dataVersion} />
          </Box>
        </Grid>
      </Grid>

      <Dialog open={clearDialogOpen} onClose={() => !clearing && setClearDialogOpen(false)}>
        <DialogTitle>Clear All Data?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This will delete all semesters, sections, subjects, rooms, timeslots, timetable slots, electives, teachers, and uploaded data from the database. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setClearDialogOpen(false)} disabled={clearing}>Cancel</Button>
          <Button onClick={handleClearAll} color="error" variant="contained" disabled={clearing}>
            {clearing ? 'Clearing...' : 'Clear Everything'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
