import tmi from 'tmi.js';
import { io } from '../index';

export class ChatService {
    private static twitchClient: tmi.Client | null = null;

    static async connectTwitch(channels: string[]) {
        if (this.twitchClient) {
            this.twitchClient.disconnect();
        }

        this.twitchClient = new tmi.Client({
            options: { debug: true },
            connection: {
                reconnect: true,
                secure: true,
            },
            channels: channels,
        });

        this.twitchClient.on('message', (channel: string, tags: tmi.ChatUserstate, message: string, self: boolean) => {
            if (self) return;

            const chatMessage = {
                id: tags.id,
                platform: 'twitch',
                user: tags['display-name'] || tags.username,
                text: message,
                color: tags.color || '#6366f1',
                badges: tags.badges,
                timestamp: new Date().toISOString(),
            };

            io.emit('chat-message', chatMessage);
        });

        await this.twitchClient.connect().catch(console.error);
    }

    static disconnect() {
        if (this.twitchClient) {
            this.twitchClient.disconnect();
        }
    }
}
