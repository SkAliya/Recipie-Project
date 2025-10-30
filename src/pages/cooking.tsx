// import { useParams } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import { useEffect } from 'react';
// import {
//   startSession, pauseSession, resumeSession, stopSession, tick, nextStep,
// } from '../slices/session/sessionSlice';
// import { Button, Typography, LinearProgress, Stack, Paper } from '@mui/material';

// export default function CookPage() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const recipe = useSelector((s: RootState) => s.recipes.list.find(r => r.id === id));
//   const session = useSelector((s: RootState) => s.session);

//   useEffect(() => {
//     let interval: any;
//     if (session.isRunning) {
//       interval = setInterval(() => dispatch(tick()), 1000);
//     }
//     return () => clearInterval(interval);
//   }, [session.isRunning]);

//   if (!recipe) return <Typography>Recipe not found</Typography>;

//   const currentStep = recipe.steps[session.currentStepIndex];

//   return (
//     <Paper sx={{ p: 3 }}>
//       <Typography variant="h5">{recipe.title}</Typography>
//       <Typography variant="subtitle1">
//         Step {session.currentStepIndex + 1} of {recipe.steps.length}
//       </Typography>
//       <Typography variant="body1" mt={1}>{currentStep.description}</Typography>

//       <LinearProgress
//         variant="determinate"
//         value={((currentStep.durationMinutes * 60 - session.stepRemainingSec) /
//           (currentStep.durationMinutes * 60)) * 100}
//         sx={{ my: 2 }}
//       />

//       <Stack direction="row" spacing={2}>
//         {!session.isRunning && (
//           <Button
//             variant="contained"
//             onClick={() =>
//               dispatch(startSession({
//                 recipeId: recipe.id,
//                 totalDuration: recipe.steps.reduce((a, b) => a + b.durationMinutes, 0),
//                 firstStepDuration: recipe.steps[0].durationMinutes,
//               }))
//             }
//           >
//             Start
//           </Button>
//         )}
//         {session.isRunning && (
//           <Button variant="outlined" onClick={() => dispatch(pauseSession())}>
//             Pause
//           </Button>
//         )}
//         {!session.isRunning && session.activeRecipeId && (
//           <Button variant="contained" onClick={() => dispatch(resumeSession())}>
//             Resume
//           </Button>
//         )}
//         <Button variant="text" color="error" onClick={() => dispatch(stopSession())}>
//           Stop
//         </Button>
//       </Stack>
//     </Paper>
//   );
// }

// import { useParams, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import { useEffect } from 'react';
// import {
//   startSession,
//   pauseSession,
//   resumeSession,
//   stopSession,
//   tick,
// } from '../slices/session/sessionSlice';
// import {
//   Button,
//   Typography,
//   LinearProgress,
//   Stack,
//   Paper,
//   IconButton,
//   Divider,
//   Box,
// } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import PlayArrowIcon from '@mui/icons-material/PlayArrow';
// import PauseIcon from '@mui/icons-material/Pause';
// import StopIcon from '@mui/icons-material/Stop';
// import RestartAltIcon from '@mui/icons-material/RestartAlt';

// export default function CookPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const recipe = useSelector((s: RootState) =>
//     s.recipes.list.find((r) => r.id === id)
//   );
//   const session = useSelector((s: RootState) => s.session);

//   useEffect(() => {
//     let interval: any;
//     if (session.isRunning) {
//       interval = setInterval(() => dispatch(tick()), 1000);
//     }
//     return () => clearInterval(interval);
//   }, [session.isRunning, dispatch]);

//   if (!recipe)
//     return (
//       <Typography variant="h6" textAlign="center" mt={5}>
//         Recipe not found 🥺
//       </Typography>
//     );

//   const currentStep = recipe.steps[session.currentStepIndex];
//   const stepProgress =
//     ((currentStep.durationMinutes * 60 - session.stepRemainingSec) /
//       (currentStep.durationMinutes * 60)) *
//     100;

//   return (
//     <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 600, mx: 'auto' }}>
//       {/* Back Navigation */}
//       <Stack direction="row" alignItems="center" spacing={1} mb={3}>
//         <IconButton onClick={() => navigate('/')}>
//           <ArrowBackIcon />
//         </IconButton>
//         <Typography variant="h5" fontWeight="bold">
//           {recipe.title}
//         </Typography>
//       </Stack>

//       {/* Recipe Details */}
//       <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
//         <Typography variant="subtitle1" color="text.secondary">
//           Step {session.currentStepIndex + 1} of {recipe.steps.length}
//         </Typography>

//         <Typography
//           variant="h6"
//           sx={{ mt: 2, mb: 1, color: 'primary.main', fontWeight: 600 }}
//         >
//           {currentStep.description}
//         </Typography>

//         <Typography variant="body2" color="text.secondary">
//           Duration: {currentStep.durationMinutes} min
//         </Typography>

//         <Divider sx={{ my: 3 }} />

//         {/* Progress Bar */}
//         <Typography variant="body2" sx={{ mb: 0.5 }}>
//           Progress
//         </Typography>
//         <LinearProgress
//           variant="determinate"
//           value={stepProgress}
//           sx={{
//             height: 10,
//             borderRadius: 5,
//             backgroundColor: 'grey.200',
//             '& .MuiLinearProgress-bar': { borderRadius: 5 },
//           }}
//         />

//         {/* Timer Controls */}
//         <Stack direction="row" justifyContent="center" spacing={2} mt={4}>
//           {!session.isRunning && !session.activeRecipeId && (
//             <Button
//               variant="contained"
//               startIcon={<PlayArrowIcon />}
//               onClick={() =>
//                 dispatch(
//                   startSession({
//                     recipeId: recipe.id,
//                     totalDuration: recipe.steps.reduce(
//                       (a, b) => a + b.durationMinutes,
//                       0
//                     ),
//                     firstStepDuration: recipe.steps[0].durationMinutes,
//                   })
//                 )
//               }
//             >
//               Start
//             </Button>
//           )}

//           {session.isRunning && (
//             <Button
//               variant="outlined"
//               startIcon={<PauseIcon />}
//               onClick={() => dispatch(pauseSession())}
//             >
//               Pause
//             </Button>
//           )}

//           {!session.isRunning && session.activeRecipeId && (
//             <Button
//               variant="contained"
//               startIcon={<RestartAltIcon />}
//               onClick={() => dispatch(resumeSession())}
//             >
//               Resume
//             </Button>
//           )}

//           <Button
//             variant="text"
//             color="error"
//             startIcon={<StopIcon />}
//             onClick={() => dispatch(stopSession())}
//           >
//             Stop
//           </Button>
//         </Stack>
//       </Paper>
//     </Box>
//   );
// }
// import { useParams, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import { useEffect } from 'react';
// import {
//   startSession,
//   pauseSession,
//   resumeSession,
//   stopSession,
//   tick,
// } from '../slices/session/sessionSlice';
// import {
//   Button,
//   Typography,
//   LinearProgress,
//   Stack,
//   Paper,
//   IconButton,
// } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// export default function CookPage() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const recipe = useSelector((s: RootState) => s.recipes.list.find((r) => r.id === id));
//   const session = useSelector((s: RootState) => s.session);

//   useEffect(() => {
//     let interval: any;
//     if (session.isRunning) {
//       interval = setInterval(() => dispatch(tick()), 1000);
//     }
//     return () => clearInterval(interval);
//   }, [session.isRunning]);

//   if (!recipe) return <Typography>Recipe not found</Typography>;
//   const currentStep = recipe.steps[session.currentStepIndex];

//   return (
//     <Paper sx={{ p: 4, maxWidth: 700, mx: 'auto' }}>
//       <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//         <IconButton onClick={() => navigate('/recipes')}>
//           <ArrowBackIcon color="primary" />
//         </IconButton>
//         <Typography variant="h5" color="primary">
//           {recipe.title}
//         </Typography>
//       </Stack>

//       <Typography variant="subtitle1" mb={1}>
//         Step {session.currentStepIndex + 1} of {recipe.steps.length}
//       </Typography>
//       <Typography variant="body1" mb={2}>
//         {currentStep.description}
//       </Typography>

//       <LinearProgress
//         variant="determinate"
//         value={
//           ((currentStep.durationMinutes * 60 - session.stepRemainingSec) /
//             (currentStep.durationMinutes * 60)) *
//           100
//         }
//         sx={{ my: 2, height: 10, borderRadius: 5 }}
//       />

//       <Stack direction="row" spacing={2} justifyContent="center" mt={2}>
//         {!session.isRunning && !session.activeRecipeId && (
//           <Button
//             variant="contained"
//             onClick={() =>
//               dispatch(
//                 startSession({
//                   recipeId: recipe.id,
//                   totalDuration: recipe.steps.reduce((a, b) => a + b.durationMinutes, 0),
//                   firstStepDuration: recipe.steps[0].durationMinutes,
//                 })
//               )
//             }
//           >
//             Start
//           </Button>
//         )}
//         {session.isRunning && (
//           <Button variant="outlined" onClick={() => dispatch(pauseSession())}>
//             Pause
//           </Button>
//         )}
//         {!session.isRunning && session.activeRecipeId && (
//           <Button variant="contained" onClick={() => dispatch(resumeSession())}>
//             Resume
//           </Button>
//         )}
//         <Button variant="text" color="error" onClick={() => dispatch(stopSession())}>
//           Stop
//         </Button>
//       </Stack>
//     </Paper>
//   );
// }
// src/pages/CookPage.tsx
// import { useParams, useNavigate } from 'react-router-dom';
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import { useEffect } from 'react';
// import {
//   startSession,
//   pauseSession,
//   resumeSession,
//   stopSession,
//   tick,
// } from '../slices/session/sessionSlice';
// import {
//   Button,
//   Typography,
//   LinearProgress,
//   Stack,
//   Paper,
//   IconButton,
//   Box,
// } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

// export default function CookPage() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const recipe = useSelector((s: RootState) => s.recipes.list.find((r) => r.id === id));
//   const session = useSelector((s: RootState) => s.session);

//   useEffect(() => {
//     let interval: any;
//     if (session.isRunning) {
//       interval = setInterval(() => dispatch(tick()), 1000);
//     }
//     return () => clearInterval(interval);
//   }, [session.isRunning]);

//   if (!recipe) return <Typography>Recipe not found</Typography>;
//   const currentStep = recipe.steps[session.currentStepIndex];

//   return (
//     <Box sx={{ backgroundColor: '#f4f7f6', minHeight: '100vh', py: 4 }}>
//       <Paper
//         sx={{
//           p: 4,
//           maxWidth: 700,
//           mx: 'auto',
//           borderRadius: 3,
//           boxShadow: 3,
//           background: 'linear-gradient(135deg, #ffffff, #f9f9f9)',
//         }}
//       >
//         {/* Back Button */}
//         <Stack direction="row" alignItems="center" spacing={1} mb={3}>
//           <IconButton onClick={() => navigate('/recipes')}>
//             <ArrowBackIcon color="primary" />
//           </IconButton>
//           <Typography variant="h5" color="primary" fontWeight={600}>
//             {recipe.title}
//           </Typography>
//         </Stack>

//         {/* Current Step Info */}
//         <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//           <RestaurantMenuIcon color="secondary" />
//           <Typography variant="subtitle1" color="text.secondary">
//             Step {session.currentStepIndex + 1} of {recipe.steps.length}
//           </Typography>
//         </Stack>

//         <Typography variant="body1" mb={2} sx={{ fontSize: '1.1rem' }}>
//           {currentStep.description}
//         </Typography>

//         {/* Progress Bar */}
//         <LinearProgress
//           variant="determinate"
//           value={
//             ((currentStep.durationMinutes * 60 - session.stepRemainingSec) /
//               (currentStep.durationMinutes * 60)) *
//             100
//           }
//           sx={{
//             my: 3,
//             height: 10,
//             borderRadius: 5,
//             backgroundColor: '#e0e0e0',
//             '& .MuiLinearProgress-bar': { backgroundColor: '#ff7043' },
//           }}
//         />

//         {/* Buttons */}
//         <Stack direction="row" spacing={2} justifyContent="center">
//           {!session.isRunning && !session.activeRecipeId && (
//             <Button
//               variant="contained"
//               color="primary"
//               size="large"
//               onClick={() =>
//                 dispatch(
//                   startSession({
//                     recipeId: recipe.id,
//                     totalDuration: recipe.steps.reduce((a, b) => a + b.durationMinutes, 0),
//                     firstStepDuration: recipe.steps[0].durationMinutes,
//                   })
//                 )
//               }
//             >
//               Start
//             </Button>
//           )}
//           {session.isRunning && (
//             <Button variant="outlined" color="secondary" size="large" onClick={() => dispatch(pauseSession())}>
//               Pause
//             </Button>
//           )}
//           {!session.isRunning && session.activeRecipeId && (
//             <Button variant="contained" color="primary" size="large" onClick={() => dispatch(resumeSession())}>
//               Resume
//             </Button>
//           )}
//           <Button variant="text" color="error" size="large" onClick={() => dispatch(stopSession())}>
//             Stop
//           </Button>
//         </Stack>
//       </Paper>
//     </Box>
//   );
// }
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../app/store';
import { useEffect } from 'react';
import {
  startSession,
  pauseSession,
  resumeSession,
  stopSession,
  tick,
} from '../slices/session/sessionSlice';
import {
  Button,
  Typography,
  LinearProgress,
  Stack,
  Paper,
  IconButton,
  Box,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

export default function CookPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const recipe = useSelector((s: RootState) =>
    s.recipes.list.find((r) => r.id === id)
  );
  const session = useSelector((s: RootState) => s.session);

  useEffect(() => {
    let interval: any;
    if (session.isRunning) {
      interval = setInterval(() => dispatch(tick()), 1000);
    }
    return () => clearInterval(interval);
  }, [session.isRunning]);

  if (!recipe)
    return (
      <Typography
        variant="h5"
        color="error"
        textAlign="center"
        mt={5}
      >
        Recipe not found 😔
      </Typography>
    );

  const currentStep = recipe.steps[session.currentStepIndex];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        py: 6,
        px: 2,
      }}
    >
      <Paper
        sx={{
          p: 4,
          maxWidth: 700,
          mx: 'auto',
          borderRadius: 4,
          boxShadow: 6,
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.9)',
        }}
      >
        {/* Back Button */}
        <Stack direction="row" alignItems="center" spacing={1} mb={3}>
          <IconButton
            onClick={() => navigate('/recipes')}
            sx={{
              backgroundColor: '#fff3e0',
              '&:hover': { backgroundColor: '#ffe0b2' },
            }}
          >
            <ArrowBackIcon sx={{ color: '#fb8c00' }} />
          </IconButton>
          <Typography variant="h5" color="primary" fontWeight={700}>
            {recipe.title}
          </Typography>
        </Stack>

        {/* Step Info */}
        <Stack direction="row" alignItems="center" spacing={1} mb={2}>
          <RestaurantMenuIcon sx={{ color: '#43a047' }} />
          <Typography variant="subtitle1" color="text.secondary">
            Step {session.currentStepIndex + 1} of {recipe.steps.length}
          </Typography>
        </Stack>

        <Typography
          variant="body1"
          mb={2}
          sx={{ fontSize: '1.1rem', color: '#333' }}
        >
          {currentStep.description}
        </Typography>

        {/* Progress Bar */}
        <LinearProgress
          variant="determinate"
          value={
            ((currentStep.durationMinutes * 60 - session.stepRemainingSec) /
              (currentStep.durationMinutes * 60)) *
            100
          }
          sx={{
            my: 3,
            height: 10,
            borderRadius: 5,
            backgroundColor: '#fbe9e7',
            '& .MuiLinearProgress-bar': {
              background: 'linear-gradient(90deg, #fb8c00, #43a047)',
            },
          }}
        />

        {/* Action Buttons */}
        <Stack direction="row" spacing={2} justifyContent="center">
          {!session.isRunning && !session.activeRecipeId && (
            <Button
              variant="contained"
              sx={{
                background: 'linear-gradient(90deg, #fb8c00, #43a047)',
                color: '#fff',
                fontWeight: 600,
                '&:hover': { opacity: 0.9 },
              }}
              size="large"
              onClick={() =>
                dispatch(
                  startSession({
                    recipeId: recipe.id,
                    totalDuration: recipe.steps.reduce(
                      (a, b) => a + b.durationMinutes,
                      0
                    ),
                    firstStepDuration: recipe.steps[0].durationMinutes,
                  })
                )
              }
            >
              Start Cooking
            </Button>
          )}
          {session.isRunning && (
            <Button
              variant="outlined"
              color="secondary"
              size="large"
              onClick={() => dispatch(pauseSession())}
            >
              Pause
            </Button>
          )}
          {!session.isRunning && session.activeRecipeId && (
            <Button
              variant="contained"
              sx={{
                background: 'linear-gradient(90deg, #43a047, #fb8c00)',
                color: '#fff',
                fontWeight: 600,
                '&:hover': { opacity: 0.9 },
              }}
              size="large"
              onClick={() => dispatch(resumeSession())}
            >
              Resume
            </Button>
          )}
          <Button
            variant="text"
            color="error"
            size="large"
            onClick={() => dispatch(stopSession())}
          >
            Stop
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
