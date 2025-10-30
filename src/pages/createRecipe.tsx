// import {
//   Typography, TextField, Button, Stack, MenuItem, Paper,
// } from '@mui/material';
// import { useState } from 'react';
// import { useAppDispatch } from '../app/store';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import type { Recipe, ingredient, RecipeStep } from '../slices/recipes/types';
// import { v4 as uuid } from 'uuid';
// import { useNavigate } from 'react-router-dom';

// export default function CreatePage() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
//   const [ingredients, setIngredients] = useState<ingredient[]>([]);
//   const [steps, setSteps] = useState<RecipeStep[]>([]);

//   const addIngredient = () => {
//     setIngredients([...ingredients, { id: uuid(), name: '', quantity: 1, unit: 'g' }]);
//   };

//   const addStep = () => {
//     setSteps([
//       ...steps,
//       { id: uuid(), description: '', type: 'instruction', durationMinutes: 1 },
//     ]);
//   };

//   const saveRecipe = () => {
//     const newRecipe: Recipe = {
//       id: uuid(),
//       title,
//       difficulty,
//       ingredients,
//       steps,
//       isFavorite: false,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/recipes');
//   };

//   return (
//     <Paper sx={{ p: 3 }}>
//       <Typography variant="h5" mb={2}>Create Recipe</Typography>

//       <Stack spacing={2}>
//         <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
//         <TextField
//           select
//           label="Difficulty"
//           value={difficulty}
//           onChange={(e) => setDifficulty(e.target.value as any)}
//         >
//           {['Easy', 'Medium', 'Hard'].map((lvl) => (
//             <MenuItem key={lvl} value={lvl}>{lvl}</MenuItem>
//           ))}
//         </TextField>

//         <Typography variant="h6">Ingredients</Typography>
//         {ingredients.map((ing, i) => (
//           <Stack key={ing.id} direction="row" spacing={1}>
//             <TextField
//               label="Name"
//               value={ing.name}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].name = e.target.value;
//                 setIngredients(copy);
//               }}
//             />
//             <TextField
//               label="Qty"
//               type="number"
//               value={ing.quantity}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].quantity = +e.target.value;
//                 setIngredients(copy);
//               }}
//             />
//             <TextField
//               label="Unit"
//               value={ing.unit}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].unit = e.target.value;
//                 setIngredients(copy);
//               }}
//             />
//           </Stack>
//         ))}
//         <Button onClick={addIngredient}>Add Ingredient</Button>

//         <Typography variant="h6">Steps</Typography>
//         {steps.map((st, i) => (
//           <Stack key={st.id} direction="row" spacing={1}>
//             <TextField
//               label="Description"
//               value={st.description}
//               onChange={(e) => {
//                 const copy = [...steps];
//                 copy[i].description = e.target.value;
//                 setSteps(copy);
//               }}
//               fullWidth
//             />
//             <TextField
//               label="Duration (min)"
//               type="number"
//               value={st.durationMinutes}
//               onChange={(e) => {
//                 const copy = [...steps];
//                 copy[i].durationMinutes = +e.target.value;
//                 setSteps(copy);
//               }}
//             />
//           </Stack>
//         ))}
//         <Button onClick={addStep}>Add Step</Button>

//         <Button variant="contained" onClick={saveRecipe}>Save Recipe</Button>
//       </Stack>
//     </Paper>
//   );
// }
// import {
//   Typography,
//   TextField,
//   Button,
//   Stack,
//   MenuItem,
//   Paper,
//   IconButton,
//   Divider,
//   Box,
// } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
// import SaveAltIcon from '@mui/icons-material/SaveAlt';
// import { useState } from 'react';
// import { useAppDispatch } from '../app/store';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import type { Recipe, ingredient, RecipeStep } from '../slices/recipes/types';
// import { v4 as uuid } from 'uuid';
// import { useNavigate } from 'react-router-dom';

// export default function CreatePage() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
//   const [ingredients, setIngredients] = useState<ingredient[]>([]);
//   const [steps, setSteps] = useState<RecipeStep[]>([]);

//   const addIngredient = () => {
//     setIngredients([...ingredients, { id: uuid(), name: '', quantity: 1, unit: 'g' }]);
//   };

//   const addStep = () => {
//     setSteps([
//       ...steps,
//       { id: uuid(), description: '', type: 'instruction', durationMinutes: 1 },
//     ]);
//   };

//   const saveRecipe = () => {
//     const newRecipe: Recipe = {
//       id: uuid(),
//       title,
//       difficulty,
//       ingredients,
//       steps,
//       isFavorite: false,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/recipes');
//   };

//   return (
//     <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 700, mx: 'auto' }}>
//       {/* Header with Back Arrow */}
//       <Stack direction="row" alignItems="center" spacing={1} mb={3}>
//         <IconButton onClick={() => navigate('/recipes')}>
//           <ArrowBackIcon />
//         </IconButton>
//         <Typography variant="h5" fontWeight="bold">
//           Create Recipe
//         </Typography>
//       </Stack>

//       <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
//         <Stack spacing={3}>
//           {/* Title */}
//           <TextField
//             label="Recipe Title"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             fullWidth
//           />

//           {/* Difficulty */}
//           <TextField
//             select
//             label="Difficulty"
//             value={difficulty}
//             onChange={(e) => setDifficulty(e.target.value as any)}
//             fullWidth
//           >
//             {['Easy', 'Medium', 'Hard'].map((lvl) => (
//               <MenuItem key={lvl} value={lvl}>
//                 {lvl}
//               </MenuItem>
//             ))}
//           </TextField>

//           <Divider sx={{ my: 2 }} />

//           {/* Ingredients Section */}
//           <Typography variant="h6" fontWeight="bold">
//             Ingredients
//           </Typography>
//           {ingredients.map((ing, i) => (
//             <Stack key={ing.id} direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//               <TextField
//                 label="Name"
//                 value={ing.name}
//                 onChange={(e) => {
//                   const copy = [...ingredients];
//                   copy[i].name = e.target.value;
//                   setIngredients(copy);
//                 }}
//                 fullWidth
//               />
//               <TextField
//                 label="Qty"
//                 type="number"
//                 value={ing.quantity}
//                 onChange={(e) => {
//                   const copy = [...ingredients];
//                   copy[i].quantity = +e.target.value;
//                   setIngredients(copy);
//                 }}
//                 sx={{ width: { sm: '120px' } }}
//               />
//               <TextField
//                 label="Unit"
//                 value={ing.unit}
//                 onChange={(e) => {
//                   const copy = [...ingredients];
//                   copy[i].unit = e.target.value;
//                   setIngredients(copy);
//                 }}
//                 sx={{ width: { sm: '120px' } }}
//               />
//             </Stack>
//           ))}

//           <Button
//             variant="outlined"
//             startIcon={<AddCircleOutlineIcon />}
//             onClick={addIngredient}
//           >
//             Add Ingredient
//           </Button>

//           <Divider sx={{ my: 2 }} />

//           {/* Steps Section */}
//           <Typography variant="h6" fontWeight="bold">
//             Steps
//           </Typography>
//           {steps.map((st, i) => (
//             <Stack key={st.id} direction={{ xs: 'column', sm: 'row' }} spacing={2}>
//               <TextField
//                 label="Description"
//                 value={st.description}
//                 onChange={(e) => {
//                   const copy = [...steps];
//                   copy[i].description = e.target.value;
//                   setSteps(copy);
//                 }}
//                 fullWidth
//               />
//               <TextField
//                 label="Duration (min)"
//                 type="number"
//                 value={st.durationMinutes}
//                 onChange={(e) => {
//                   const copy = [...steps];
//                   copy[i].durationMinutes = +e.target.value;
//                   setSteps(copy);
//                 }}
//                 sx={{ width: { sm: '160px' } }}
//               />
//             </Stack>
//           ))}

//           <Button
//             variant="outlined"
//             startIcon={<AddCircleOutlineIcon />}
//             onClick={addStep}
//           >
//             Add Step
//           </Button>

//           <Divider sx={{ my: 2 }} />

//           {/* Save Button */}
//           <Button
//             variant="contained"
//             color="primary"
//             startIcon={<SaveAltIcon />}
//             onClick={saveRecipe}
//             sx={{ alignSelf: 'flex-end', borderRadius: 2 }}
//           >
//             Save Recipe
//           </Button>
//         </Stack>
//       </Paper>
//     </Box>
//   );
// }
// import {
//   Typography,
//   TextField,
//   Button,
//   Stack,
//   MenuItem,
//   Paper,
//   IconButton,
// } from '@mui/material';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import { useState } from 'react';
// import { useAppDispatch } from '../app/store';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import type { Recipe, ingredient, RecipeStep } from '../slices/recipes/types';
// import { v4 as uuid } from 'uuid';
// import { useNavigate } from 'react-router-dom';

// export default function CreatePage() {
//   const dispatch = useAppDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [difficulty, setDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
//   const [ingredients, setIngredients] = useState<ingredient[]>([]);
//   const [steps, setSteps] = useState<RecipeStep[]>([]);

//   const addIngredient = () => {
//     setIngredients([...ingredients, { id: uuid(), name: '', quantity: 1, unit: 'g' }]);
//   };

//   const addStep = () => {
//     setSteps([...steps, { id: uuid(), description: '', type: 'instruction', durationMinutes: 1 }]);
//   };

//   const saveRecipe = () => {
//     const newRecipe: Recipe = {
//       id: uuid(),
//       title,
//       difficulty,
//       ingredients,
//       steps,
//       isFavorite: false,
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/recipes');
//   };

//   return (
//     <Paper sx={{ p: 4, maxWidth: 700, mx: 'auto' }}>
//       <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//         <IconButton onClick={() => navigate('/recipes')}>
//           <ArrowBackIcon color="primary" />
//         </IconButton>
//         <Typography variant="h5">Create Recipe</Typography>
//       </Stack>

//       <Stack spacing={2}>
//         <TextField
//           label="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           fullWidth
//         />
//         <TextField
//           select
//           label="Difficulty"
//           value={difficulty}
//           onChange={(e) => setDifficulty(e.target.value as any)}
//           fullWidth
//         >
//           {['Easy', 'Medium', 'Hard'].map((lvl) => (
//             <MenuItem key={lvl} value={lvl}>{lvl}</MenuItem>
//           ))}
//         </TextField>

//         <Typography variant="h6" mt={2}>Ingredients</Typography>
//         {ingredients.map((ing, i) => (
//           <Stack key={ing.id} direction="row" spacing={1}>
//             <TextField
//               label="Name"
//               value={ing.name}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].name = e.target.value;
//                 setIngredients(copy);
//               }}
//               fullWidth
//             />
//             <TextField
//               label="Qty"
//               type="number"
//               value={ing.quantity}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].quantity = +e.target.value;
//                 setIngredients(copy);
//               }}
//               sx={{ width: '120px' }}
//             />
//             <TextField
//               label="Unit"
//               value={ing.unit}
//               onChange={(e) => {
//                 const copy = [...ingredients];
//                 copy[i].unit = e.target.value;
//                 setIngredients(copy);
//               }}
//               sx={{ width: '120px' }}
//             />
//           </Stack>
//         ))}
//         <Button onClick={addIngredient} variant="outlined">
//           + Add Ingredient
//         </Button>

//         <Typography variant="h6" mt={2}>Steps</Typography>
//         {steps.map((st, i) => (
//           <Stack key={st.id} direction="row" spacing={1}>
//             <TextField
//               label="Description"
//               value={st.description}
//               onChange={(e) => {
//                 const copy = [...steps];
//                 copy[i].description = e.target.value;
//                 setSteps(copy);
//               }}
//               fullWidth
//             />
//             <TextField
//               label="Duration (min)"
//               type="number"
//               value={st.durationMinutes}
//               onChange={(e) => {
//                 const copy = [...steps];
//                 copy[i].durationMinutes = +e.target.value;
//                 setSteps(copy);
//               }}
//               sx={{ width: '150px' }}
//             />
//           </Stack>
//         ))}
//         <Button onClick={addStep} variant="outlined">
//           + Add Step
//         </Button>

//         <Button
//           variant="contained"
//           color="primary"
//           onClick={saveRecipe}
//           sx={{ mt: 2 }}
//         >
//           Save Recipe
//         </Button>
//       </Stack>
//     </Paper>
//   );
// }
// src/pages/CreateRecipePage.tsx
// import { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import {
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   Stack,
//   IconButton,
// } from '@mui/material';
// import { Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { v4 as uuidv4 } from 'uuid';

// export default function CreateRecipePage() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [ingredients, setIngredients] = useState<string[]>(['']);
//   const [steps, setSteps] = useState<{ description: string; durationMinutes: number }[]>([
//     { description: '', durationMinutes: 1 },
//   ]);

//   const handleAddIngredient = () => setIngredients([...ingredients, '']);
//   const handleIngredientChange = (index: number, value: string) => {
//     const updated = [...ingredients];
//     updated[index] = value;
//     setIngredients(updated);
//   };
//   const handleDeleteIngredient = (index: number) => {
//     setIngredients(ingredients.filter((_, i) => i !== index));
//   };

//   const handleAddStep = () =>
//     setSteps([...steps, { description: '', durationMinutes: 1 }]);
//   const handleStepChange = (index: number, field: string, value: any) => {
//     const updated = [...steps];
//     updated[index] = { ...updated[index], [field]: value };
//     setSteps(updated);
//   };
//   const handleDeleteStep = (index: number) => {
//     setSteps(steps.filter((_, i) => i !== index));
//   };

//   const handleSubmit = () => {
//     if (!title.trim()) return alert('Please enter recipe title');
//     const newRecipe = {
//       id: uuidv4(),
//       title,
//       ingredients: ingredients.filter(Boolean),
//       steps: steps.filter(s => s.description.trim() !== ''),
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/');
//   };

//   return (
//     <Paper sx={{ p: 4, maxWidth: 700, mx: 'auto', backgroundColor: 'background.paper' }}>
//       <Typography variant="h4" mb={3} color="primary">
//         Create New Recipe
//       </Typography>

//       <TextField
//         label="Recipe Title"
//         fullWidth
//         variant="outlined"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         sx={{ mb: 3 }}
//       />

//       {/* INGREDIENTS */}
//       <Typography variant="h6" mb={1}>Ingredients</Typography>
//       {ingredients.map((ing, index) => (
//         <Stack key={index} direction="row" spacing={1} alignItems="center" mb={1}>
//           <TextField
//             fullWidth
//             value={ing}
//             onChange={(e) => handleIngredientChange(index, e.target.value)}
//             placeholder={`Ingredient ${index + 1}`}
//           />
//           <IconButton color="secondary" onClick={() => handleDeleteIngredient(index)}>
//             <DeleteIcon />
//           </IconButton>
//         </Stack>
//       ))}
//       <Button
//         startIcon={<AddIcon />}
//         variant="outlined"
//         color="secondary"
//         onClick={handleAddIngredient}
//         sx={{ mb: 3 }}
//       >
//         Add Ingredient
//       </Button>

//       {/* STEPS */}
//       <Typography variant="h6" mb={1}>Steps</Typography>
//       {steps.map((step, index) => (
//         <Paper
//           key={index}
//           variant="outlined"
//           sx={{ p: 2, mb: 2, borderColor: 'secondary.light' }}
//         >
//           <Stack direction="row" spacing={1} alignItems="center">
//             <TextField
//               label={`Step ${index + 1}`}
//               fullWidth
//               value={step.description}
//               onChange={(e) => handleStepChange(index, 'description', e.target.value)}
//               placeholder="Describe this step"
//             />
//             <TextField
//               label="Duration (min)"
//               type="number"
//               sx={{ width: 130 }}
//               value={step.durationMinutes}
//               onChange={(e) =>
//                 handleStepChange(index, 'durationMinutes', Number(e.target.value))
//               }
//             />
//             <IconButton color="secondary" onClick={() => handleDeleteStep(index)}>
//               <DeleteIcon />
//             </IconButton>
//           </Stack>
//         </Paper>
//       ))}
//       <Button
//         startIcon={<AddIcon />}
//         variant="outlined"
//         color="secondary"
//         onClick={handleAddStep}
//         sx={{ mb: 3 }}
//       >
//         Add Step
//       </Button>

//       <Stack direction="row" spacing={2}>
//         <Button variant="contained" color="primary" onClick={handleSubmit}>
//           Save Recipe
//         </Button>
//         <Button variant="outlined" color="secondary" onClick={() => navigate('/')}>
//           Cancel
//         </Button>
//       </Stack>
//     </Paper>
//   );
// }
// src/pages/CreateRecipePage.tsx
// import { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import {
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   Stack,
//   IconButton,
//   Box,
// } from '@mui/material';
// import { Delete as DeleteIcon, Add as AddIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { v4 as uuidv4 } from 'uuid';

// export default function CreateRecipePage() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [ingredients, setIngredients] = useState<string[]>(['']);
//   const [steps, setSteps] = useState<{ description: string; durationMinutes: number }[]>([
//     { description: '', durationMinutes: 1 },
//   ]);

//   const handleAddIngredient = () => setIngredients([...ingredients, '']);
//   const handleDeleteIngredient = (i: number) => setIngredients(ingredients.filter((_, idx) => idx !== i));
//   const handleAddStep = () => setSteps([...steps, { description: '', durationMinutes: 1 }]);
//   const handleDeleteStep = (i: number) => setSteps(steps.filter((_, idx) => idx !== i));

//   const handleSubmit = () => {
//     if (!title.trim()) return alert('Please enter recipe title');
//     const newRecipe = {
//       id: uuidv4(),
//       title,
//       ingredients,
//       steps,
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/recipes');
//   };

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
//             Create New Recipe
//           </Typography>
//         </Stack>

//         {/* Title */}
//         <TextField
//           label="Recipe Title"
//           fullWidth
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           sx={{ mb: 3 }}
//         />

//         {/* Ingredients */}
//         <Typography variant="h6" color="secondary" mb={1}>
//           Ingredients
//         </Typography>
//         {ingredients.map((ing, i) => (
//           <Stack key={i} direction="row" spacing={1} alignItems="center" mb={1}>
//             <TextField
//               fullWidth
//               value={ing}
//               onChange={(e) => {
//                 const updated = [...ingredients];
//                 updated[i] = e.target.value;
//                 setIngredients(updated);
//               }}
//               placeholder={`Ingredient ${i + 1}`}
//             />
//             <IconButton color="secondary" onClick={() => handleDeleteIngredient(i)}>
//               <DeleteIcon />
//             </IconButton>
//           </Stack>
//         ))}
//         <Button startIcon={<AddIcon />} color="secondary" onClick={handleAddIngredient} sx={{ mb: 3 }}>
//           Add Ingredient
//         </Button>

//         {/* Steps */}
//         <Typography variant="h6" color="secondary" mb={1}>
//           Steps
//         </Typography>
//         {steps.map((st, i) => (
//           <Paper key={i} variant="outlined" sx={{ p: 2, mb: 2, borderColor: 'secondary.light' }}>
//             <Stack direction="row" spacing={1} alignItems="center">
//               <TextField
//                 fullWidth
//                 label={`Step ${i + 1}`}
//                 value={st.description}
//                 onChange={(e) => {
//                   const updated = [...steps];
//                   updated[i].description = e.target.value;
//                   setSteps(updated);
//                 }}
//               />
//               <TextField
//                 label="Duration (min)"
//                 type="number"
//                 sx={{ width: 120 }}
//                 value={st.durationMinutes}
//                 onChange={(e) => {
//                   const updated = [...steps];
//                   updated[i].durationMinutes = +e.target.value;
//                   setSteps(updated);
//                 }}
//               />
//               <IconButton color="secondary" onClick={() => handleDeleteStep(i)}>
//                 <DeleteIcon />
//               </IconButton>
//             </Stack>
//           </Paper>
//         ))}
//         <Button startIcon={<AddIcon />} color="secondary" onClick={handleAddStep} sx={{ mb: 3 }}>
//           Add Step
//         </Button>

//         {/* Actions */}
//         <Stack direction="row" spacing={2}>
//           <Button variant="contained" color="primary" onClick={handleSubmit}>
//             Save Recipe
//           </Button>
//           <Button variant="outlined" color="secondary" onClick={() => navigate('/recipes')}>
//             Cancel
//           </Button>
//         </Stack>
//       </Paper>
//     </Box>
//   );
// }
// import { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { addRecipe } from '../slices/recipes/recipieSlice';
// import {
//   TextField,
//   Button,
//   Typography,
//   Paper,
//   Stack,
//   IconButton,
//   Box,
// } from '@mui/material';
// import {
//   Delete as DeleteIcon,
//   Add as AddIcon,
//   ArrowBack as ArrowBackIcon,
// } from '@mui/icons-material';
// import { useNavigate } from 'react-router-dom';
// import { v4 as uuidv4 } from 'uuid';
// import bgImage from '../assets/backgrounds/create-bg.avif'; // 👈 add this file

// export default function CreateRecipePage() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [title, setTitle] = useState('');
//   const [ingredients, setIngredients] = useState<string[]>(['']);
//   const [steps, setSteps] = useState<{ description: string; durationMinutes: number }[]>([
//     { description: '', durationMinutes: 1 },
//   ]);

//   const handleAddIngredient = () => setIngredients([...ingredients, '']);
//   const handleDeleteIngredient = (i: number) =>
//     setIngredients(ingredients.filter((_, idx) => idx !== i));

//   const handleAddStep = () =>
//     setSteps([...steps, { description: '', durationMinutes: 1 }]);
//   const handleDeleteStep = (i: number) =>
//     setSteps(steps.filter((_, idx) => idx !== i));

//   const handleSubmit = () => {
//     if (!title.trim()) return alert('Please enter recipe title');
//     const newRecipe = {
//       id: uuidv4(),
//       title,
//       ingredients,
//       steps,
//     };
//     dispatch(addRecipe(newRecipe));
//     navigate('/recipes');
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
//           bgcolor: 'rgba(0, 0, 0, 0.5)', // soft overlay for readability
//         },
//       }}
//     >
//       <Box sx={{ position: 'relative', zIndex: 1, py: 5, px: 2 }}>
//         <Paper
//           sx={{
//             p: 4,
//             maxWidth: 700,
//             mx: 'auto',
//             borderRadius: 3,
//             boxShadow: 6,
//             bgcolor: 'rgba(255, 255, 255, 0.95)',
//           }}
//         >
//           {/* Back Button */}
//           <Stack direction="row" alignItems="center" spacing={1} mb={3}>
//             <IconButton onClick={() => navigate('/recipes')}>
//               <ArrowBackIcon sx={{ color: '#f57c00' }} />
//             </IconButton>
//             <Typography variant="h5" sx={{ color: '#f57c00', fontWeight: 600 }}>
//               Create New Recipe
//             </Typography>
//           </Stack>

//           {/* Title */}
//           <TextField
//             label="Recipe Title"
//             fullWidth
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             sx={{ mb: 3 }}
//           />

//           {/* Ingredients */}
//           <Typography variant="h6" sx={{ color: '#2e7d32' }} mb={1}>
//             Ingredients
//           </Typography>
//           {ingredients.map((ing, i) => (
//             <Stack key={i} direction="row" spacing={1} alignItems="center" mb={1}>
//               <TextField
//                 fullWidth
//                 value={ing}
//                 onChange={(e) => {
//                   const updated = [...ingredients];
//                   updated[i] = e.target.value;
//                   setIngredients(updated);
//                 }}
//                 placeholder={`Ingredient ${i + 1}`}
//               />
//               <IconButton color="error" onClick={() => handleDeleteIngredient(i)}>
//                 <DeleteIcon />
//               </IconButton>
//             </Stack>
//           ))}
//           <Button
//             startIcon={<AddIcon />}
//             onClick={handleAddIngredient}
//             sx={{
//               mb: 3,
//               bgcolor: '#81c784',
//               color: 'white',
//               '&:hover': { bgcolor: '#66bb6a' },
//             }}
//           >
//             Add Ingredient
//           </Button>

//           {/* Steps */}
//           <Typography variant="h6" sx={{ color: '#2e7d32' }} mb={1}>
//             Steps
//           </Typography>
//           {steps.map((st, i) => (
//             <Paper
//               key={i}
//               variant="outlined"
//               sx={{
//                 p: 2,
//                 mb: 2,
//                 borderColor: '#a5d6a7',
//                 bgcolor: 'rgba(255,255,255,0.9)',
//               }}
//             >
//               <Stack direction="row" spacing={1} alignItems="center">
//                 <TextField
//                   fullWidth
//                   label={`Step ${i + 1}`}
//                   value={st.description}
//                   onChange={(e) => {
//                     const updated = [...steps];
//                     updated[i].description = e.target.value;
//                     setSteps(updated);
//                   }}
//                 />
//                 <TextField
//                   label="Duration (min)"
//                   type="number"
//                   sx={{ width: 120 }}
//                   value={st.durationMinutes}
//                   onChange={(e) => {
//                     const updated = [...steps];
//                     updated[i].durationMinutes = +e.target.value;
//                     setSteps(updated);
//                   }}
//                 />
//                 <IconButton color="error" onClick={() => handleDeleteStep(i)}>
//                   <DeleteIcon />
//                 </IconButton>
//               </Stack>
//             </Paper>
//           ))}
//           <Button
//             startIcon={<AddIcon />}
//             onClick={handleAddStep}
//             sx={{
//               mb: 3,
//               bgcolor: '#81c784',
//               color: 'white',
//               '&:hover': { bgcolor: '#66bb6a' },
//             }}
//           >
//             Add Step
//           </Button>

//           {/* Actions */}
//           <Stack direction="row" spacing={2}>
//             <Button
//               variant="contained"
//               sx={{
//                 bgcolor: '#f57c00',
//                 '&:hover': { bgcolor: '#ef6c00' },
//               }}
//               onClick={handleSubmit}
//             >
//               Save Recipe
//             </Button>
//             <Button variant="outlined" color="secondary" onClick={() => navigate('/recipes')}>
//               Cancel
//             </Button>
//           </Stack>
//         </Paper>
//       </Box>
//     </Box>
//   );
// }
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addRecipe } from '../slices/recipes/recipieSlice';
import {
  TextField,
  Button,
  Typography,
  Paper,
  Stack,
  IconButton,
  Box,
  MenuItem,
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import type { Difficulty, Recipe, ingredient, RecipeStep } from '../slices/recipes/types'; // adjust import path

export default function CreateRecipePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');
  const [ingredients, setIngredients] = useState<ingredient[]>([
    { id: uuidv4(), name: '', quantity: 1, unit: '' },
  ]);
  const [steps, setSteps] = useState<RecipeStep[]>([
    { id: uuidv4(), description: '', type: 'instruction', durationMinutes: 1 },
  ]);

  const handleAddIngredient = () =>
    setIngredients([...ingredients, { id: uuidv4(), name: '', quantity: 1, unit: '' }]);
  const handleDeleteIngredient = (id: string) =>
    setIngredients(ingredients.filter((ing) => ing.id !== id));

  const handleAddStep = () =>
    setSteps([...steps, { id: uuidv4(), description: '', type: 'instruction', durationMinutes: 1 }]);
  const handleDeleteStep = (id: string) =>
    setSteps(steps.filter((st) => st.id !== id));

  const handleSubmit = () => {
    if (!title.trim()) return alert('Please enter recipe title');

    const newRecipe: Recipe = {
      id: uuidv4(),
      title,
      difficulty,
      ingredients,
      steps,
      isFavorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    dispatch(addRecipe(newRecipe));
    navigate('/recipes');
  };

  return (
    <Box sx={{ backgroundColor: '#fff8f0', minHeight: '100vh', py: 4 }}>
      <Paper
        sx={{
          p: 4,
          maxWidth: 700,
          mx: 'auto',
          borderRadius: 3,
          boxShadow: 3,
          background: 'linear-gradient(135deg, #ffffff, #fff3e0)',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1} mb={3}>
          <IconButton onClick={() => navigate('/recipes')}>
            <ArrowBackIcon color="primary" />
          </IconButton>
          <Typography variant="h5" color="primary" fontWeight={600}>
            Create New Recipe
          </Typography>
        </Stack>

        <TextField
          label="Recipe Title"
          fullWidth
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          sx={{ mb: 3 }}
        />

        <TextField
          select
          label="Difficulty"
          fullWidth
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          sx={{ mb: 3 }}
        >
          <MenuItem value="Easy">Easy</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="Hard">Hard</MenuItem>
        </TextField>

        {/* Ingredients */}
        <Typography variant="h6" color="secondary" mb={1}>
          Ingredients
        </Typography>
        {ingredients.map((ing) => (
          <Stack key={ing.id} direction="row" spacing={1} alignItems="center" mb={1}>
            <TextField
              label="Name"
              value={ing.name}
              onChange={(e) =>
                setIngredients(
                  ingredients.map((i) =>
                    i.id === ing.id ? { ...i, name: e.target.value } : i
                  )
                )
              }
              fullWidth
            />
            <TextField
              label="Qty"
              type="number"
              sx={{ width: 90 }}
              value={ing.quantity}
              onChange={(e) =>
                setIngredients(
                  ingredients.map((i) =>
                    i.id === ing.id ? { ...i, quantity: +e.target.value } : i
                  )
                )
              }
            />
            <TextField
              label="Unit"
              sx={{ width: 90 }}
              value={ing.unit}
              onChange={(e) =>
                setIngredients(
                  ingredients.map((i) =>
                    i.id === ing.id ? { ...i, unit: e.target.value } : i
                  )
                )
              }
            />
            <IconButton color="secondary" onClick={() => handleDeleteIngredient(ing.id)}>
              <DeleteIcon />
            </IconButton>
          </Stack>
        ))}
        <Button startIcon={<AddIcon />} color="secondary" onClick={handleAddIngredient} sx={{ mb: 3 }}>
          Add Ingredient
        </Button>

        {/* Steps */}
        <Typography variant="h6" color="secondary" mb={1}>
          Steps
        </Typography>
        {steps.map((st) => (
          <Paper key={st.id} variant="outlined" sx={{ p: 2, mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField
                fullWidth
                label="Description"
                value={st.description}
                onChange={(e) =>
                  setSteps(
                    steps.map((s) =>
                      s.id === st.id ? { ...s, description: e.target.value } : s
                    )
                  )
                }
              />
              <TextField
                label="Duration (min)"
                type="number"
                sx={{ width: 120 }}
                value={st.durationMinutes}
                onChange={(e) =>
                  setSteps(
                    steps.map((s) =>
                      s.id === st.id ? { ...s, durationMinutes: +e.target.value } : s
                    )
                  )
                }
              />
              <IconButton color="secondary" onClick={() => handleDeleteStep(st.id)}>
                <DeleteIcon />
              </IconButton>
            </Stack>
          </Paper>
        ))}
        <Button startIcon={<AddIcon />} color="secondary" onClick={handleAddStep} sx={{ mb: 3 }}>
          Add Step
        </Button>

        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Save Recipe
          </Button>
          <Button variant="outlined" color="secondary" onClick={() => navigate('/recipes')}>
            Cancel
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
