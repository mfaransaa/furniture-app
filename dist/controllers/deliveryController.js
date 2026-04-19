"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.getDeliveries = void 0;
const getDeliveries = (req, res) => {
    const inventory = [
        // 1. SEATS
        { id: 1, cat: 'Seats', item: '2 Seater Velvet Sofa', price: 5000, stock: 5, img: 'https://unsplash.com' },
        { id: 2, cat: 'Seats', item: '3 Seater Modern Sofa', price: 9000, stock: 3, img: 'https://unsplash.com' },
        { id: 3, cat: 'Seats', item: '5 Seater Luxury Sofa', price: 25000, stock: 2, img: 'https://unsplash.com' },
        { id: 4, cat: 'Seats', item: '7 Seater Grand Sofaset', price: 38000, stock: 1, img: 'https://unsplash.com' },
        { id: 5, cat: 'Seats', item: 'L-Shaped Sectional', price: 24000, stock: 2, img: 'https://unsplash.com' },
        { id: 6, cat: 'Seats', item: 'Butterfly Accent Chair', price: 23000, stock: 4, img: 'https://unsplash.com' },
        // 2. BEDS
        { id: 7, cat: 'Beds', item: 'Normal Hardwood Bed', price: 8500, stock: 8, img: 'https://unsplash.com' },
        { id: 8, cat: 'Beds', item: 'Mocket Executive Bed', price: 10500, stock: 5, img: 'https://unsplash.com' },
        { id: 9, cat: 'Beds', item: 'Mahogany King Size', price: 20000, stock: 3, img: 'https://unsplash.com' },
        { id: 10, cat: 'Beds', item: 'Modern Bubble Bed', price: 12000, stock: 2, img: 'https://unsplash.com' },
        // 3. MATTRESS
        { id: 11, cat: 'Mattress', item: '3.5x8 High Density Mattress', price: 4000, stock: 15, img: 'https://unsplash.com' },
        { id: 12, cat: 'Mattress', item: '4x6 8-inch High Density', price: 5000, stock: 10, img: 'https://unsplash.com' },
        // 4. CARPET
        { id: 15, cat: 'Carpet', item: '5x8 Premium Carpet', price: 4000, stock: 20, img: 'https://unsplash.com' },
        { id: 18, cat: 'Carpet', item: '8x11 Executive Carpet', price: 10000, stock: 5, img: 'https://unsplash.com' },
        // 5. OTHERS
        { id: 19, cat: 'Mirror', item: 'Executive Dressing Mirror', price: 10500, stock: 4, img: 'https://unsplash.com' },
        { id: 21, cat: 'Dining', item: 'Modern Dining Set', price: 10000, stock: 2, img: 'https://unsplash.com' },
        { id: 22, cat: 'Dining', item: 'Luxury Marble Dining', price: 45000, stock: 1, img: 'https://unsplash.com' },
        { id: 24, cat: 'TV', item: 'Premium TV Console', price: 15000, stock: 3, img: 'https://unsplash.com' },
        { id: 26, cat: 'Wall Unit', item: 'Executive Wall Unit', price: 15000, stock: 1, img: 'https://unsplash.com' }
    ];
    res.json(inventory);
};
exports.getDeliveries = getDeliveries;
const loginUser = (req, res) => {
    res.json({ success: true });
};
exports.loginUser = loginUser;
