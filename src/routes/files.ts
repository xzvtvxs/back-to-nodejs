import { Router } from 'express';
import { ctrlWrapper } from '../utils/ctrlWrapper.js';
import { getUploadURL } from '../controllers/filesControllers.js';

const router = Router();

router.post('/files/upload-url', ctrlWrapper(getUploadURL));

export default router;
