import axios from 'axios';

export class YouTubeService {
    private static clientId = process.env.YOUTUBE_CLIENT_ID;
    private static clientSecret = process.env.YOUTUBE_CLIENT_SECRET;

    static async getAccessToken(code: string, redirectUri: string) {
        const response = await axios.post('https://oauth2.googleapis.com/token', {
            client_id: this.clientId,
            client_secret: this.clientSecret,
            code,
            grant_type: 'authorization_code',
            redirect_uri: redirectUri,
        });
        return response.data;
    }

    static async getChannelData(accessToken: string) {
        const response = await axios.get('https://www.googleapis.com/youtube/v3/channels', {
            params: {
                part: 'snippet,statistics',
                mine: true,
            },
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            },
        });
        return response.data.items[0];
    }
}
