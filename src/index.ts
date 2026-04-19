import express, { Application } from 'express';
import deliveryRoutes from './routes/deliveryRoutes';

const app: Application = express();
const PORT = process.env.PORT // 3000;


// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/deliveries', deliveryRoutes);

// Start
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
