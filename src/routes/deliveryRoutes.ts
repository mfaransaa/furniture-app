import { Router } from 'express';
import { getDeliveries, loginUser } from '../controllers/deliveryController';

const router = Router();

// Get the 26 items
router.get('/', getDeliveries);

// Handle the login process
router.post('/login', loginUser);

export default router;
