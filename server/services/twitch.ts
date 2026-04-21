import axios from 'axios';

export interface TwitchUser {
    id: string;
    login: string;
    display_name: string;
    profile_image_url: string;
}

export class TwitchService {
    private static clientId = process.env.TWITCH_CLIENT_ID;
    private static clientSecret = process.env.TWITCH_CLIENT_SECRET;

    static async getAccessToken(code: string, redirectUri: string) {
        const response = await axios.post('https://id.twitch.tv/oauth2/token', null, {
            params: {
                client_id: this.clientId,
                client_secret: this.clientSecret,
                code,
                grant_type: 'authorization_code',
                redirect_uri: redirectUri,
            },
        });
        return response.data;
    }

    static async getUserData(accessToken: string): Promise<TwitchUser> {
        const response = await axios.get('https://api.twitch.tv/helix/users', {
            headers: {
                'Client-ID': this.clientId,
                'Authorization': `Bearer ${accessToken}`,
            },
        });
        return response.data.data[0];
    }

    static async validateToken(accessToken: string) {
        const response = await axios.get('https://id.twitch.tv/oauth2/validate', {
            headers: {
                'Authorization': `OAuth ${accessToken}`,
            },
        });
        return response.data;
    }
}
