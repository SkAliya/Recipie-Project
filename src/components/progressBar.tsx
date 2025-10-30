// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import { Paper, Typography, IconButton, LinearProgress, Stack } from '@mui/material';
// import PauseIcon from '@mui/icons-material/Pause';
// import PlayArrowIcon from '@mui/icons-material/PlayArrow';
// import StopIcon from '@mui/icons-material/Stop';
// import { pauseSession, resumeSession, stopSession } from '../slices/session/sessionSlice';
// import { useNavigate, useLocation } from 'react-router-dom';

// export default function MiniPlayer() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { pathname } = useLocation();
//   const session = useSelector((s: RootState) => s.session);
//   const recipes = useSelector((s: RootState) => s.recipes.list);

//   if (!session.activeRecipeId) return null;
//   if (pathname.includes(`/cook/${session.activeRecipeId}`)) return null;

//   const recipe = recipes.find(r => r.id === session.activeRecipeId);
//   if (!recipe) return null;

//   return (
//     <Paper
//       sx={{
//         position: 'fixed',
//         bottom: 0,
//         left: 0,
//         right: 0,
//         p: 2,
//         background: '#fff',
//         borderTop: '1px solid #ddd',
//       }}
//     >
//       <Stack direction="row" alignItems="center" spacing={2}>
//         <Typography sx={{ cursor: 'pointer' }} onClick={() => navigate(`/cook/${recipe.id}`)}>
//           {recipe.title}
//         </Typography>
//         <LinearProgress
//           sx={{ flexGrow: 1 }}
//           variant="determinate"
//           value={100 - (session.overallRemainingSec / (recipe.steps.reduce((a, b) => a + b.durationMinutes, 0) * 60)) * 100}
//         />
//         {session.isRunning ? (
//           <IconButton onClick={() => dispatch(pauseSession())}><PauseIcon /></IconButton>
//         ) : (
//           <IconButton onClick={() => dispatch(resumeSession())}><PlayArrowIcon /></IconButton>
//         )}
//         <IconButton onClick={() => dispatch(stopSession())}><StopIcon /></IconButton>
//       </Stack>
//     </Paper>
//   );
// }
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Paper, Typography, IconButton, LinearProgress, Stack } from '@mui/material';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StopIcon from '@mui/icons-material/Stop';
import { useNavigate, useLocation } from 'react-router-dom';
import { tick, pauseSession, resumeSession, stopSession } from '../slices/session/sessionSlice';
import type { RootState } from '../app/store';

export default function MiniPlayer() {
  // 🧠 All hooks at the top
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const session = useSelector((s: RootState) => s.session);
  const recipes = useSelector((s: RootState) => s.recipes.list);

  // 🧮 Compute data after hooks
  const recipe = recipes?.find((r) => r.id === session.activeRecipeId);
  const totalDuration =
    recipe?.steps?.reduce((sum, step) => sum + (step.durationMinutes || 0), 0) * 60 || 0;

  const progress =
    totalDuration > 0
      ? 100 - (session.overallRemainingSec / totalDuration) * 100
      : 0;

  // ⏰ Timer effect (safe)
  useEffect(() => {
    if (!session.isRunning) return;
    const interval = setInterval(() => dispatch(tick()), 1000);
    return () => clearInterval(interval);
  }, [session.isRunning, dispatch]);

  // 🚫 Conditional render AFTER all hooks
  if (
    !session.activeRecipeId ||
    !recipe ||
    !recipe.steps ||
    pathname.includes(`/cook/${recipe.id}`)
  ) {
    return null;
  }

  // 🎨 Render mini player
  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        p: 2,
        background: 'linear-gradient(90deg, #43a047, #ff9800)',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        color: '#fff',
        boxShadow: '0 -3px 12px rgba(0,0,0,0.3)',
        zIndex: 999,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={2}>
        <Typography
          variant="subtitle1"
          sx={{ cursor: 'pointer', fontWeight: 'bold', flexShrink: 0 }}
          onClick={() => navigate(`/cook/${recipe.id}`)}
        >
          🍳 {recipe.title}
        </Typography>

        <LinearProgress
          sx={{
            flexGrow: 1,
            height: 8,
            borderRadius: 4,
            backgroundColor: 'rgba(255,255,255,0.3)',
            '& .MuiLinearProgress-bar': { backgroundColor: '#fff' },
          }}
          variant="determinate"
          value={progress}
        />

        {session.isRunning ? (
          <IconButton onClick={() => dispatch(pauseSession())} sx={{ color: '#fff' }}>
            <PauseIcon />
          </IconButton>
        ) : (
          <IconButton onClick={() => dispatch(resumeSession())} sx={{ color: '#fff' }}>
            <PlayArrowIcon />
          </IconButton>
        )}

        <IconButton onClick={() => dispatch(stopSession())} sx={{ color: '#fff' }}>
          <StopIcon />
        </IconButton>
      </Stack>
    </Paper>
  );
}
