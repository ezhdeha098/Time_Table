import React, { useEffect, useState } from 'react';
import api from '../api/client';
import { toast } from '../utils/toast';
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import CircularProgress from '@mui/material/CircularProgress'
import Chip from '@mui/material/Chip'
import { getConstraints } from '../lib/constraints'

interface RunScheduleProps {
  refreshToken?: number;
}

const RunSchedule: React.FC<RunScheduleProps> = ({ refreshToken = 0 }) => {
  const [enableCohort, setEnableCohort] = useState<boolean>(false);
  const [semesters, setSemesters] = useState<number[]>([]);
  const [selectedSemesters, setSelectedSemesters] = useState<number[]>([]);
  const [message, setMessage] = useState<string>("");
  const [running, setRunning] = useState<boolean>(false);

  const loadSemesters = async () => {
    const res = await api.get('/semesters/');
    const nums = (res.data as any[]).map((s: any) => s.number).sort((a: number, b: number) => a - b);
    setSemesters(nums);
    setSelectedSemesters(nums);
  };

  useEffect(() => {
    (async () => {
      try {
        await loadSemesters();
      } catch {
        setSemesters([]);
        setSelectedSemesters([]);
      }
    })();
  }, []);

  useEffect(() => {
    setEnableCohort(false);
    setSelectedSemesters(semesters);
    setMessage('');
    setRunning(false);
  }, [refreshToken]);

  const run = async () => {
    setMessage("");
    setRunning(true);
    try {
      const constraints = getConstraints()
      const res = await api.post('/run-schedule/', {
        selected_semesters: selectedSemesters,
        enable_cohort: enableCohort,
        clear_existing: true,
        constraints,
      });
      
      if (res.data.status === 'started') {
        toast.success('Scheduler started', { description: 'Timetable generation is running in the background. Watch the indicator in the top right.' })
        setMessage('Schedule generation started in background');
      } else {
        toast.success('Scheduler ran', { description: 'Timetable generated successfully.' })
        setMessage('OK: ' + JSON.stringify(res.data));
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.response?.data?.error || err.message || 'Schedule failed';
      toast.error('Scheduler failed', { description: msg })
      setMessage('ERROR: ' + msg);
    }
    finally {
      setRunning(false)
    }
  };

  return (
    <Card elevation={2}>
      <CardHeader title={<Typography variant="subtitle1" fontWeight={700}>Generate Timetable</Typography>} />
      <CardContent>
        <Stack spacing={2}>
          <FormControlLabel control={<Checkbox checked={enableCohort} onChange={(e)=>setEnableCohort(e.target.checked)} />} label="Enable Synergy reservations" />
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {semesters.map((s) => {
              const checked = selectedSemesters.includes(s)
              return (
                <Chip
                  key={s}
                  label={`S${s}`}
                  color={checked ? 'primary' : 'default'}
                  variant={checked ? 'filled' : 'outlined'}
                  onClick={() => setSelectedSemesters(prev => checked ? prev.filter(x => x !== s) : Array.from(new Set([...prev, s])))}
                  clickable
                  sx={{ minWidth: 48 }}
                />
              )
            })}
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Selected for run: {selectedSemesters.length ? selectedSemesters.join(', ') : 'None'}
          </Typography>
          <Button onClick={run} variant="contained" size="large" disabled={running || selectedSemesters.length === 0} startIcon={running ? <CircularProgress size={16} color="inherit" /> : undefined}>
            {running ? 'Running…' : 'Run Scheduler'}
          </Button>
          {message && <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>{message}</Typography>}
        </Stack>
      </CardContent>
    </Card>
  );
};

export default RunSchedule;
