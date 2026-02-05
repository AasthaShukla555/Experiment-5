import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Stack
} from '@mui/material';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    date: '',
    rememberMe: false
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitted Data:', formData);
  };

  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="85vh" // Centers the card vertically in the viewport
    >
      <Paper 
        elevation={4} 
        sx={{ 
          p: 4, 
          width: '100%', 
          maxWidth: 400, // Keeps the form narrow and centered like the image
          borderRadius: 2 
        }}
      >
        <Typography 
          variant="h4" 
          align="center" 
          gutterBottom 
          sx={{ mb: 4, fontWeight: 'bold', color: '#1976d2' }}
        >
          User Registration
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}> {/* This ensures vertical spacing between elements */}
            
            {/* Name Field */}
            <TextField
              fullWidth
              label="Name"
              name="name"
              placeholder="Enter Your Name"
              variant="outlined"
              value={formData.name}
              onChange={handleChange}
              required
            />

            {/* Age Field */}
            <TextField
              fullWidth
              label="Age"
              name="age"
              type="number"
              placeholder="Enter Your Age"
              variant="outlined"
              value={formData.age}
              onChange={handleChange}
              required
            />

            {/* Gender Dropdown */}
            <TextField
              select
              fullWidth
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              helperText="Please select your gender"
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>

            {/* Date Picker */}
            <TextField
              fullWidth
              label="Date of Birth"
              name="date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={formData.date}
              onChange={handleChange}
              required
            />

            {/* Remember Me Checkbox */}
            <Box sx={{ border: '1px solid #ccc', borderRadius: 1, p: 1, pl: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                }
                label="Remember Me"
              />
            </Box>

            {/* Submit Button */}
            <Button 
              type="submit" 
              variant="contained" 
              size="large"
              sx={{ 
                py: 1.5, 
                fontSize: '1.1rem',
                backgroundColor: '#1976d2',
                '&:hover': { backgroundColor: '#1565c0' }
              }}
              fullWidth
            >
              SUBMIT
            </Button>

          </Stack>
        </form>
      </Paper>
    </Box>
  );
};

export default Home;