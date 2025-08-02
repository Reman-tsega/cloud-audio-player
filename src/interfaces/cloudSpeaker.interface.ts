export interface CloudSpeakerRequest {
    deviceCode: string;
    requestId: string;
    content: string;
    timestamp: number;
    checksum: string;
  }
  
  export interface CloudSpeakerResponse {
    code: number;
    msg: string | null;
    data: Record<string, any>;
    ok: boolean;
  }