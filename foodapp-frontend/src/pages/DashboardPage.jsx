import React from 'react';
import { Container, Typography, Button } from '@mui/material';
import FoodDashboard from '../components/FoodDashboard';
import { removeToken } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

function DashboardPage() {
    const navigate = useNavigate();

    const logout = () => {
        removeToken();
        navigate('/');
    };

    return (
        <Container>
            <Typography variant="h4" sx={{ my: 2 }}>Food Dashboard</Typography>
            <Button variant="outlined" color="error" onClick={logout} sx={{ mb: 2 }}>Logout</Button>
            <FoodDashboard />
        </Container>
    );
}

export default DashboardPage;
