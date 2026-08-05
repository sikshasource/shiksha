const express = require('express');
const router = express.Router();
const customProjectController = require('../controllers/customProjectController');
import { createCustomRequest } from "../controllers/customProjectsController.js";

router.get('/', customProjectController.get);
router.delete('/:id', customProjectController.delete);
router.post("/", createCustomRequest);
module.exports = router;
