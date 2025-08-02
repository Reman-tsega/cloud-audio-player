import axios from 'axios';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import { CloudSpeakerRequest, CloudSpeakerResponse } from '../interfaces/cloudSpeaker.interface';
import dotenv from 'dotenv';
import { url } from 'inspector';
dotenv.config();
export class CloudSpeakerService {
  private readonly apiUrl: string;
  private readonly accessCode: string;

  constructor() {
    this.apiUrl = process.env.CLOUD_SPEAKER_API_URL || '';
    this.accessCode = process.env.CLOUD_SPEAKER_ACCESS_CODE || 'Mndp@2025';
    if (!this.apiUrl) {
      throw new Error('CLOUD_SPEAKER_API_URL is not defined in .env');
    }
  }

  private generateChecksum(params: {
    deviceCode: string;
    requestId: string;
    content: string;
    timestamp: number;
  }): string {
    const { deviceCode, requestId, content, timestamp } = params;
    const concatenatedString = this.accessCode + deviceCode + requestId + content + timestamp.toString();
    return crypto.createHash('sha256').update(concatenatedString).digest('hex');
  }

  async broadcastVoice(deviceCode: string, content: string): Promise<CloudSpeakerResponse> {
    try {
      const requestId = uuidv4();
      const timestamp = Date.now();
      const checksum = this.generateChecksum({ deviceCode, requestId, content, timestamp });
console.log(`Broadcasting voice to device: ${deviceCode} with content: ${content}`);

      const payload: CloudSpeakerRequest = {
        deviceCode,
        requestId,
        content,
        timestamp,
        checksum,
      };

      console.log(`Payload for broadcasting voice: ${JSON.stringify(payload)}`);
      console.log(`Access code: ${this.accessCode}`, this.apiUrl);
      
      const response = await axios.post<CloudSpeakerResponse>(this.apiUrl, payload, {
        headers: {
          'Content-Type': 'application/json; charset=UTF-8',
        },
      });
      console.log(`Response from cloud speaker API: ${JSON.stringify(response.data)}`);
      

      return response.data;
    } catch (error: any) {
      throw new Error(`Failed to broadcast voice: ${error.message}`);
    }
  }
}