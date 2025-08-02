import { Request, Response } from 'express';
import { CloudSpeakerService } from '../services/cloudSpeakerService';

export class CloudSpeakerController {
  private cloudSpeakerService: CloudSpeakerService;

  constructor() {
    this.cloudSpeakerService = new CloudSpeakerService();
  }

  async broadcast(req: Request, res: Response): Promise<void> {
    try {
      const { deviceCode, content } = req.body;

      // Validate input
      if (!deviceCode || !content) {
        res.status(400).json({ error: 'deviceCode and content are required' });
        return;
      }
      console.log(`Broadcasting voice to device: ${deviceCode} with content: ${content}`);
      

      const response = await this.cloudSpeakerService.broadcastVoice(deviceCode, content);
      console.log(response, 'Response from cloud speaker service');
      

      if (response.code === 0 && response.ok) {
        res.status(200).json({ message: 'Voice broadcast successful', data: response });
      } else {
        res.status(500).json({ error: 'Voice broadcast failed', details: response.msg });
      }
    } catch (error: any) {
      res.status(500).json({ error: 'Internal server error', details: error.message });
    }
  }
}