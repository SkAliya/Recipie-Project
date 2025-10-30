// import { useSelector } from 'react-redux';
// import type { RootState } from '../app/store';
// import { Typography, Button } from '@mui/material';
// import RecipeCard from '../components/recipeCard';
// import { useNavigate } from 'react-router-dom';

// export default function RecipesPage() {
//   const recipes = useSelector((s: RootState) => s.recipes.list);
//   const navigate = useNavigate();

//   return (
//     <>
//       <Typography variant="h4" mb={2}>My Recipes</Typography>
//       <Button variant="contained" onClick={() => navigate('/create')} sx={{ mb: 2 }}>
//         Create New Recipe
//       </Button>
//       {recipes.map((r) => (
//         <RecipeCard key={r.id} recipe={r} />
//       ))}
//       {recipes.length === 0 && (
//         <Typography variant="body1" color="text.secondary">
//           No recipes found. Create one!
//         </Typography>
//       )}
//     </>
//   );
// }
// import { useSelector } from 'react-redux';
// import type { RootState } from '../app/store';

// import {
//   Typography,
//   Button,
//   Grid,
//   Paper,
//   Box,
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';

// export default function RecipesPage() {
//   const recipes = useSelector((s: RootState) => s.recipes.list);
//   const navigate = useNavigate();

//   return (
//     <Box>
//       <Typography variant="h4" mb={3} textAlign="center" color="primary">
//         My Recipes
//       </Typography>

//       <Box display="flex" justifyContent="center" mb={3}>
//         <Button
//           variant="contained"
//           color="primary"
//           startIcon={<RestaurantMenuIcon />}
//           onClick={() => navigate('/create')}
//         >
//           Create New Recipe
//         </Button>
//       </Box>

//       <Grid container spacing={3}>
//         {recipes.map((r) => (
//           <Grid item xs={12} sm={6} md={4} key={r.id}>
//             <Paper
//               sx={{
//                 p: 3,
//                 cursor: 'pointer',
//                 transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//                 '&:hover': { transform: 'translateY(-4px)', boxShadow: 6 },
//               }}
//               onClick={() => navigate(`/cook/${r.id}`)}
//             >
//               <Typography variant="h6" color="primary">{r.title}</Typography>
//               <Typography variant="body2" color="text.secondary" mt={1}>
//                 Difficulty: {r.difficulty}
//               </Typography>
//               <Typography variant="caption" color="text.secondary">
//                 {r.ingredients.length} Ingredients
//               </Typography>
//             </Paper>
//           </Grid>
//         ))}
//       </Grid>

//       {recipes.length === 0 && (
//         <Typography
//           variant="body1"
//           color="text.secondary"
//           textAlign="center"
//           mt={4}
//         >
//           No recipes found. Create one!
//         </Typography>
//       )}
//     </Box>
//   );
// }

// import { useSelector } from 'react-redux';
// import type { RootState } from '../app/store';
// import {
//   Typography,
//   Button,
//   Grid,
//   Paper,
//   Box,
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
// import bgImage from '../assets/backgrounds/recipie-bg.avif'; // 👈 Add image here

// export default function RecipesPage() {
//   const recipes = useSelector((s: RootState) => s.recipes.list);
//   const navigate = useNavigate();

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundAttachment: 'fixed',
//         position: 'relative',
//         '&::before': {
//           content: '""',
//           position: 'absolute',
//           inset: 0,
//           bgcolor: 'rgba(0,0,0,0.5)', // dark overlay for contrast
//         },
//       }}
//     >
//       <Box
//         sx={{
//           position: 'relative',
//           zIndex: 1,
//           p: 4,
//           maxWidth: 1200,
//           mx: 'auto',
//           color: 'white',
//         }}
//       >
//         <Typography
//           variant="h4"
//           mb={3}
//           textAlign="center"
//           sx={{ fontWeight: 'bold', color: '#ffb74d' }}
//         >
//           🍴 My Recipes
//         </Typography>

//         <Box display="flex" justifyContent="center" mb={4}>
//           <Button
//             variant="contained"
//             color="warning" // orange tone
//             startIcon={<RestaurantMenuIcon />}
//             onClick={() => navigate('/create')}
//             sx={{
//               px: 3,
//               py: 1,
//               fontWeight: 'bold',
//               borderRadius: 2,
//               bgcolor: '#ff9800',
//               '&:hover': { bgcolor: '#f57c00' },
//             }}
//           >
//             Create New Recipe
//           </Button>
//         </Box>

//         <Grid container spacing={3}>
//           {recipes.map((r) => (
//             <Grid item xs={12} sm={6} md={4} key={r.id}>
//               <Paper
//                 sx={{
//                   p: 3,
//                   cursor: 'pointer',
//                   borderRadius: 3,
//                   bgcolor: 'rgba(255, 255, 255, 0.9)',
//                   transition: 'transform 0.25s ease, box-shadow 0.25s ease',
//                   '&:hover': {
//                     transform: 'translateY(-6px)',
//                     boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
//                   },
//                 }}
//                 onClick={() => navigate(`/cook/${r.id}`)}
//               >
//                 <Typography
//                   variant="h6"
//                   sx={{ color: '#2e7d32', fontWeight: 'bold' }}
//                 >
//                   {r.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" mt={1}>
//                   Difficulty: {r.difficulty}
//                 </Typography>
//                 <Typography variant="caption" color="text.secondary">
//                   {r.ingredients.length} Ingredients
//                 </Typography>
//               </Paper>
//             </Grid>
//           ))}
//         </Grid>

//         {recipes.length === 0 && (
//           <Typography
//             variant="body1"
//             textAlign="center"
//             mt={6}
//             sx={{ color: 'white', opacity: 0.8 }}
//           >
//             No recipes found. Create one!
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   );
// }
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import {
//   Typography,
//   Button,
//   Grid,
//   Paper,
//   Box,
//   IconButton,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogContentText,
//   DialogActions,
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useState } from 'react';
// import { removeRecipe } from '../slices/recipes/recipieSlice'; // ✅ make sure this exists
// import bgImage from '../assets/backgrounds/recipie-bg.avif'; // 👈 same image

// export default function RecipesPage() {
//   const recipes = useSelector((s: RootState) => s.recipes.list);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [openConfirm, setOpenConfirm] = useState(false);
//   const [selectedId, setSelectedId] = useState<string | null>(null);

//   const handleDelete = (id: string) => {
//     setSelectedId(id);
//     setOpenConfirm(true);
//   };

//   const confirmDelete = () => {
//     if (selectedId) {
//       dispatch(removeRecipe(selectedId));
//     }
//     setOpenConfirm(false);
//     setSelectedId(null);
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundAttachment: 'fixed',
//         position: 'relative',
//         '&::before': {
//           content: '""',
//           position: 'absolute',
//           inset: 0,
//           bgcolor: 'rgba(0,0,0,0.5)', // overlay
//         },
//       }}
//     >
//       <Box
//         sx={{
//           position: 'relative',
//           zIndex: 1,
//           p: 4,
//           maxWidth: 1200,
//           mx: 'auto',
//           color: 'white',
//         }}
//       >
//         {/* Title */}
//         <Typography
//           variant="h4"
//           mb={3}
//           textAlign="center"
//           sx={{ fontWeight: 'bold', color: '#ffb74d' }}
//         >
//           🍴 My Recipes
//         </Typography>

//         {/* Create Button */}
//         <Box display="flex" justifyContent="center" mb={4}>
//           <Button
//             variant="contained"
//             color="warning"
//             startIcon={<RestaurantMenuIcon />}
//             onClick={() => navigate('/create')}
//             sx={{
//               px: 3,
//               py: 1,
//               fontWeight: 'bold',
//               borderRadius: 2,
//               bgcolor: '#ff9800',
//               '&:hover': { bgcolor: '#f57c00' },
//             }}
//           >
//             Create New Recipe
//           </Button>
//         </Box>

//         {/* Recipes Grid */}
//         <Grid container spacing={3}>
//           {recipes.map((r) => (
//             <Grid item xs={12} sm={6} md={4} key={r.id}>
//               <Paper
//                 sx={{
//                   p: 5,
//                 //   px: 3,
//                   cursor: 'pointer',
//                   borderRadius: 3,
//                   bgcolor: 'rgba(255, 255, 255, 0.9)',
//                   position: 'relative',
//                   transition: 'transform 0.25s ease, box-shadow 0.25s ease',
//                   '&:hover': {
//                     transform: 'translateY(-6px)',
//                     boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
//                   },
//                 }}
//                 onClick={() => navigate(`/cook/${r.id}`)}
//               >
//                 {/* Delete Icon */}
//                 <IconButton
//                   size="small"
//                   sx={{
//                     position: 'absolute',
//                     top: 8,
//                     right: 8,
//                     color: '#e65100',
//                     '&:hover': { color: '#d32f2f' },
//                   }}
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     handleDelete(r.id);
//                   }}
//                 >
//                   <DeleteIcon />
//                 </IconButton>

//                 <Typography
//                   variant="h6"
//                   sx={{ color: '#2e7d32', fontWeight: 'bold' }}
//                 >
//                   {r.title}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary" mt={1}>
//                   Difficulty: {r.difficulty}
//                 </Typography>
//                 <Typography variant="caption" color="text.secondary">
//                   {r.ingredients.length} Ingredients
//                 </Typography>
//               </Paper>
//             </Grid>
//           ))}
//         </Grid>

//         {/* Empty State */}
//         {recipes.length === 0 && (
//           <Typography
//             variant="body1"
//             textAlign="center"
//             mt={6}
//             sx={{ color: 'white', opacity: 0.8 }}
//           >
//             No recipes found. Create one!
//           </Typography>
//         )}
//       </Box>

//       {/* Confirm Delete Dialog */}
//       <Dialog open={openConfirm} onClose={() => setOpenConfirm(false)}>
//         <DialogTitle>Delete Recipe?</DialogTitle>
//         <DialogContent>
//           <DialogContentText>
//             Are you sure you want to delete this recipe? This action cannot be undone.
//           </DialogContentText>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={() => setOpenConfirm(false)}>Cancel</Button>
//           <Button onClick={confirmDelete} color="error" variant="contained">
//             Delete
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }
// import { useSelector, useDispatch } from 'react-redux';
// import type { RootState } from '../app/store';
// import {
//   Typography,
//   Button,
//   Grid,
//   Paper,
//   Box,
//   IconButton,
//   Chip,
//   Tooltip,
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
// import DeleteIcon from '@mui/icons-material/Delete';
// import StarIcon from '@mui/icons-material/Star';
// import StarBorderIcon from '@mui/icons-material/StarBorder';
// import { removeRecipe, toggleFavorite } from '../slices/recipes/recipieSlice';
// import bgImage from '../assets/backgrounds/recipie-bg.avif';
// import { useState } from 'react';

// export default function RecipesPage() {
//   const recipes = useSelector((s: RootState) => s.recipes.list);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [hovered, setHovered] = useState<string | null>(null);

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundAttachment: 'fixed',
//         position: 'relative',
//         '&::before': {
//           content: '""',
//           position: 'absolute',
//           inset: 0,
//           bgcolor: 'rgba(0,0,0,0.5)',
//         },
//       }}
//     >
//       <Box
//         sx={{
//           position: 'relative',
//           zIndex: 1,
//           p: 4,
//           maxWidth: 1200,
//           mx: 'auto',
//           color: 'white',
//         }}
//       >
//         <Typography
//           variant="h4"
//           mb={3}
//           textAlign="center"
//           sx={{ fontWeight: 'bold', color: '#ffb74d' }}
//         >
//           🍴 My Recipes
//         </Typography>

//         <Box display="flex" justifyContent="center" mb={4}>
//           <Button
//             variant="contained"
//             color="warning"
//             startIcon={<RestaurantMenuIcon />}
//             onClick={() => navigate('/create')}
//             sx={{
//               px: 3,
//               py: 1,
//               fontWeight: 'bold',
//               borderRadius: 2,
//               bgcolor: '#ff9800',
//               '&:hover': { bgcolor: '#f57c00' },
//             }}
//           >
//             Create New Recipe
//           </Button>
//         </Box>

//         <Grid container spacing={3}>
//           {recipes.map((r) => (
//             <Grid item xs={12} sm={6} md={4} key={r.id}>
//               <Paper
//                 sx={{
//                   p: 10,
//                   borderRadius: 3,
//                   bgcolor: 'rgba(255, 255, 255, 0.9)',
//                   position: 'relative',
//                   cursor: 'pointer',
//                   transition: 'transform 0.25s ease, box-shadow 0.25s ease',
//                   '&:hover': {
//                     transform: 'translateY(-6px)',
//                     boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
//                   },
//                 }}
//                 onClick={() => navigate(`/cook/${r.id}`)}
//                 onMouseEnter={() => setHovered(r.id)}
//                 onMouseLeave={() => setHovered(null)}
//               >
//                 {/* Favorite */}
//                 <Tooltip title={r.isFavorite ? 'Unfavorite' : 'Mark Favorite'}>
//                   <IconButton
//                     sx={{
//                       position: 'absolute',
//                       top: 8,
//                       left: 8,
//                       color: r.isFavorite ? '#ffb300' : '#bdbdbd',
//                     }}
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       dispatch(toggleFavorite(r.id));
//                     }}
//                   >
//                     {r.isFavorite ? <StarIcon /> : <StarBorderIcon />}
//                   </IconButton>
//                 </Tooltip>

//                 {/* Delete */}
//                 <IconButton
//                   sx={{
//                     position: 'absolute',
//                     top: 8,
//                     right: 8,
//                     color: '#e65100',
//                     '&:hover': { color: '#d32f2f' },
//                   }}
//                   onClick={(e) => {
//                     e.stopPropagation();
//                     dispatch(removeRecipe(r.id));
//                   }}
//                 >
//                   <DeleteIcon />
//                 </IconButton>

//                 <Typography variant="h6" sx={{ color: '#2e7d32', fontWeight: 'bold' }}>
//                   {r.title}
//                 </Typography>

//                 <Chip
//                   label={r.difficulty}
//                   color={
//                     r.difficulty === 'Easy'
//                       ? 'success'
//                       : r.difficulty === 'Medium'
//                       ? 'warning'
//                       : 'error'
//                   }
//                   size="small"
//                   sx={{ mt: 1, fontWeight: 600 }}
//                 />

//                 <Typography variant="body2" color="text.secondary" mt={1}>
//                   {r.ingredients.length} Ingredients • {r.steps.length} Steps
//                 </Typography>
//               </Paper>
//             </Grid>
//           ))}
//         </Grid>

//         {recipes.length === 0 && (
//           <Typography variant="body1" textAlign="center" mt={6} sx={{ color: 'white', opacity: 0.8 }}>
//             No recipes found. Create one!
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   );
// }
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../app/store';
import {
  Typography,
  Button,
  Grid,
  Paper,
  Box,
  IconButton,
  Chip,
  Tooltip,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { removeRecipe, toggleFavorite } from '../slices/recipes/recipieSlice';
import bgImage from '../assets/backgrounds/recipie-bg.avif'; // replace with your own local bg
// import { motion } from 'framer-motion';
import MiniPlayer from '../components/progressBar';

export default function RecipesPage() {
  const recipes = useSelector((s: RootState) => s.recipes.list);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(0,0,0,0.55)',
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          p: 4,
          maxWidth: 1300,
          mx: 'auto',
        }}
      >
        <Typography
          variant="h3"
          mb={3}
          textAlign="center"
          sx={{
            fontWeight: 'bold',
            color: '#ffb74d',
            textShadow: '0 2px 6px rgba(0,0,0,0.4)',
          }}
        >
          🍳 My Delicious Recipes
        </Typography>

        <Box display="flex" justifyContent="center" mb={5}>
          <Button
            variant="contained"
            startIcon={<RestaurantMenuIcon />}
            onClick={() => navigate('/create')}
            sx={{
              px: 3,
              py: 1,
              fontWeight: 'bold',
              borderRadius: 3,
              background: 'linear-gradient(90deg, #ff9800, #f57c00)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
              '&:hover': {
                background: 'linear-gradient(90deg, #f57c00, #ff9800)',
                transform: 'scale(1.05)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Create New Recipe
          </Button>
        </Box>

        <Grid container spacing={4}>
          {recipes.map((r) => (
            <Grid item xs={12} sm={6} md={4} key={r.id}>
              {/* <motion.div whileHover={{ scale: 1.03 }}> */}
                <Paper
                  elevation={8}
                  sx={{
                    p:6,
                    // px: 4,
                    borderRadius: 4,
                    backdropFilter: 'blur(10px)',
                    background: 'rgba(255,255,255,0.15)',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.4s ease',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.25)',
                    },
                  }}
                  onClick={() => navigate(`/cook/${r.id}`)}
                >
                  {/* Favorite Icon */}
                  <Tooltip title={r.isFavorite ? 'Unfavorite' : 'Mark Favorite'}>
                    <IconButton
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        color: r.isFavorite ? '#ffc107' : '#e0e0e0',
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'scale(1.1)' },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(toggleFavorite(r.id));
                      }}
                    >
                      {r.isFavorite ? <StarIcon /> : <StarBorderIcon />}
                    </IconButton>
                  </Tooltip>

                  {/* Title */}
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 'bold',
                      color: '#fff',
                      mb: 1,
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    }}
                  >
                    {r.title}
                  </Typography>

                  {/* Difficulty
                  <Chip
                    label={r.difficulty}
                    sx={{
                      backgroundColor:
                        r.difficulty === 'Easy'
                          ? 'rgba(76,175,80,0.9)'
                          : r.difficulty === 'Medium'
                          ? 'rgba(255,152,0,0.9)'
                          : 'rgba(244,67,54,0.9)',
                      color: '#fff',
                      fontWeight: 'bold',
                      mb: 2,
                    }}
                  /> */}
                  {/* Difficulty (Plain Text) */}
                    <Typography
                    variant="subtitle2"
                    sx={{
                        color: '#fff',
                        fontWeight: 500,
                        mb: 2,
                        opacity: 0.9,
                    }}
                    >
                    Difficulty: {r.difficulty}
                    </Typography>


                  {/* Recipe Info */}
                  <Stack spacing={1.2}>
                    <Typography
                      variant="body2"
                      sx={{ color: '#e0f2f1', display: 'flex', alignItems: 'center' }}
                    >
                      🧂 {r.ingredients.length} Ingredients
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ color: '#e0f2f1', display: 'flex', alignItems: 'center' }}
                    >
                      👨‍🍳 {r.steps.length} Steps
                    </Typography>
                    {/* <Typography
                      variant="caption"
                      sx={{ color: 'rgba(255,255,255,0.6)' }}
                    >
                      Added on {new Date(r.createdAt).toLocaleDateString()}
                    </Typography> */}
                  </Stack>

                  {/* Delete */}
                  <Tooltip title="Delete Recipe">
                    <IconButton
                      sx={{
                        position: 'absolute',
                        bottom: 12,
                        right: 12,
                        color: '#ff7043',
                        backgroundColor: 'rgba(255,255,255,0.15)',
                        '&:hover': {
                          backgroundColor: 'rgba(255,255,255,0.3)',
                          color: '#f44336',
                        },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(removeRecipe(r.id));
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </Paper>
              {/* </motion.div> */}
            </Grid>
          ))}
        </Grid>

        {recipes.length === 0 && (
          <Typography
            variant="h6"
            textAlign="center"
            mt={6}
            sx={{ color: '#fff', opacity: 0.8 }}
          >
            No recipes yet. Start cooking your first dish! 🍝
          </Typography>
        )}
      </Box>
      <MiniPlayer />
    </Box>
  );
}
