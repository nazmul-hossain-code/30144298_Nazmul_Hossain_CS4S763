import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

function RegisterPage() {
    const [form, setForm] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async () => {
        await axios.post('/auth/register', form);
        alert('Registration successful!');
        navigate('/');
    };

    return (
        <Container maxWidth="xs">
            <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Register</Typography>
            <TextField fullWidth label="Username" name="username" value={form.username} onChange={handleChange} margin="normal"/>
            <TextField fullWidth type="password" label="Password" name="password" value={form.password} onChange={handleChange} margin="normal"/>
            <Button fullWidth variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>Register</Button>
            <Button fullWidth onClick={() => navigate('/')} sx={{ mt: 1 }}>Back to Login</Button>
        </Container>
    );
}

export default RegisterPage;
