import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box } from '@mui/material';
import axios from '../api/axios';
import { saveToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
    const [form, setForm] = useState({ username: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async () => {
        const res = await axios.post('/auth/login', form);
        saveToken(res.data.token);
        navigate('/dashboard');
    };

    return (
        <Container maxWidth="xs">
            <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Login</Typography>
            <TextField fullWidth label="Username" name="username" value={form.username} onChange={handleChange} margin="normal"/>
            <TextField fullWidth type="password" label="Password" name="password" value={form.password} onChange={handleChange} margin="normal"/>
            <Button fullWidth variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>Login</Button>
            <Button fullWidth onClick={() => navigate('/register')} sx={{ mt: 1 }}>Register</Button>
        </Container>
    );
}

export default LoginPage;
