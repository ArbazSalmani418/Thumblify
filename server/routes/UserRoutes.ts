import express from 'express';
import { getThumbailbyId, getUsersThumdnails } from '../controllers/UserController.js';
import protect from '../middlewares/auth.js';

const UserRouter = express.Router();

UserRouter.get('/thumbnails', protect, getUsersThumdnails)
UserRouter.get('/thumbnails/:id', protect, getThumbailbyId)

export default UserRouter;

