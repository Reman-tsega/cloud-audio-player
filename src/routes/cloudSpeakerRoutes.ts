import { Router } from 'express';
import { CloudSpeakerController } from '../controllers/cloudSpeakerController';

const router = Router();
const cloudSpeakerController = new CloudSpeakerController();

router.post('/broadcast', cloudSpeakerController.broadcast.bind(cloudSpeakerController));

export default router;