import React, { useEffect, useState } from 'react';
import {
    Table, TableHead, TableRow, TableCell, TableBody,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, Box
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';
import axios from '../api/axios';
import { getToken } from '../utils/auth';

function FoodDashboard() {
    const [foods, setFoods] = useState([]);
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState(initialForm());
    const [isEditing, setIsEditing] = useState(false);

    function initialForm() {
        return { id: null, foodName: '', price: '', category: '', quantity: '', description: '' };
    }

    const fetchFoods = async () => {
        const res = await axios.get('/api/v1/foods');
        setFoods(res.data);
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    const handleOpen = (food = null) => {
        if (food) {
            setForm(food);
            setIsEditing(true);
        } else {
            setForm(initialForm());
            setIsEditing(false);
        }
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setForm(initialForm());
    };

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${getToken()}` } };

            if (isEditing) {
                await axios.put(`/api/v1/foods/${form.id}`, form, config);
                alert('Food updated');
            } else {
                await axios.post('/api/v1/foods', form, config);
                alert('Food added');
            }

            fetchFoods();
            handleClose();
            // eslint-disable-next-line no-unused-vars
        } catch (err) {
            alert('Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this food?')) return;
        await axios.delete(`/api/v1/foods/${id}`, {
            headers: { Authorization: `Bearer ${getToken()}` }
        });
        fetchFoods();
    };


    return (
        <>
            <Box sx={{ my: 2 }}>
                <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>Add Food</Button>
            </Box>

            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>ID</TableCell>
                        <TableCell>Food Name</TableCell>
                        <TableCell>Price</TableCell>
                        <TableCell>Category</TableCell>
                        <TableCell>Quantity</TableCell>
                        <TableCell>Description</TableCell>
                        <TableCell>Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {foods.map(food => (
                        <TableRow key={food.id}>
                            <TableCell>{food.id}</TableCell>
                            <TableCell>{food.foodName}</TableCell>
                            <TableCell>{food.price}</TableCell>
                            <TableCell>{food.category}</TableCell>
                            <TableCell>{food.quantity}</TableCell>
                            <TableCell>{food.description}</TableCell>
                            <TableCell>
                                <Button size="small" startIcon={<Edit />} onClick={() => handleOpen(food)}>Edit</Button>
                                <Button size="small" color="error" startIcon={<Delete />} onClick={() => handleDelete(food.id)}>Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{isEditing ? 'Edit Food' : 'Add Food'}</DialogTitle>
                <DialogContent>
                    <TextField margin="dense" label="Food Name" name="foodName" fullWidth value={form.foodName} onChange={handleChange}/>
                    <TextField margin="dense" label="Price" name="price" fullWidth value={form.price} onChange={handleChange}/>
                    <TextField margin="dense" label="Category" name="category" fullWidth value={form.category} onChange={handleChange}/>
                    <TextField margin="dense" label="Quantity" name="quantity" fullWidth value={form.quantity} onChange={handleChange}/>
                    <TextField margin="dense" label="Description" name="description" fullWidth value={form.description} onChange={handleChange}/>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button variant="contained" onClick={handleSubmit}>{isEditing ? 'Update' : 'Add'}</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default FoodDashboard;
