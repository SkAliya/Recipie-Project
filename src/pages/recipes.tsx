import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../app/store';
import {
  Typography,
  Button,
  Paper,
  Box,
  IconButton,
  Tooltip,
  Stack,
  // Grid,
} from '@mui/material';
// import {Grid} from '@mui/material';


import { useNavigate } from 'react-router-dom';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { removeRecipe, toggleFavorite } from '../slices/recipes/recipieSlice';
import bgImage from '../assets/backgrounds/recipie-bg.avif';
import {MiniPlayer} from '../components/progressBar';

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

        {/* ✅ Fixed Grid syntax */}
        {/* <Grid container spacing={4}>
            {recipes.map((r) => (
              <Grid item xs={12} sm={6} md={4} key={r.id}>
              <Paper
                elevation={8}
                sx={{
                  p: 6,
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
                {/* Favorite Icon 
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

                {/* Title 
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

                {/* Recipe Info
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
                </Stack>

                {/* Delete 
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
            </Grid>
          ))}
        </Grid> */}

        {/* ✅ Replaced Grid with Box grid layout */}
<Box
  display="grid"
  gridTemplateColumns={{
    xs: '1fr',
    sm: 'repeat(2, 1fr)',
    md: 'repeat(3, 1fr)',
  }}
  gap={4}
>
  {recipes.map((r) => (
    <Box key={r.id}>
      <Paper
        elevation={8}
        sx={{
          p: 6,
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

        {/* Difficulty */}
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
    </Box>
  ))}
</Box>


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
