"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const deliveryController_1 = require("../controllers/deliveryController");
const router = (0, express_1.Router)();
// Get the 26 items
router.get('/', deliveryController_1.getDeliveries);
// Handle the login process
router.post('/login', deliveryController_1.loginUser);
exports.default = router;
