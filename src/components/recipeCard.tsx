import { Card, CardContent, Typography, IconButton, Chip, Stack } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useAppDispatch } from '../app/store';
import { toggleFavorite } from '../slices/recipes/recipieSlice';
import { useNavigate } from 'react-router-dom';
import type { Recipe } from '../slices/recipes/types';

type Props = { recipe: Recipe };

export default function RecipeCard({ recipe }: Props) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return (
    <Card
      sx={{ mb: 2, cursor: 'pointer' }}
      onClick={() => navigate(`/cook/${recipe.id}`)}
    >
      <CardContent>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="h6">{recipe.title}</Typography>
          <IconButton
            onClick={(e) => {
              e.stopPropagation();
              dispatch(toggleFavorite(recipe.id));
            }}
          >
            {recipe.isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
          </IconButton>
        </Stack>
        <Typography variant="body2" color="text.secondary">
          {recipe.difficulty} • {recipe.steps.length} steps
        </Typography>
        <Stack direction="row" spacing={1} mt={1}>
          {recipe.ingredients.slice(0, 3).map((i) => (
            <Chip key={i.id} label={i.name} size="small" />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
