import { Router } from 'express';
import { TwitchService } from '../services/twitch';
import jwt from 'jsonwebtoken';

const router = Router();

router.get('/twitch/login', (req, res) => {
    const scope = 'chat:read chat:edit user:read:email';
    const redirectUri = process.env.TWITCH_REDIRECT_URI!;
    const url = `https://id.twitch.tv/oauth2/authorize?client_id=${process.env.TWITCH_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=code&scope=${scope}`;
    res.redirect(url);
});

router.get('/twitch/callback', async (req, res) => {
    const { code } = req.query;
    if (!code) return res.status(400).json({ error: 'No code provided' });

    try {
        const tokens = await TwitchService.getAccessToken(code as string, process.env.TWITCH_REDIRECT_URI!);
        const userData = await TwitchService.getUserData(tokens.access_token);

        // In a real app, we would upsert the user in Prisma here.
        // user = await prisma.user.upsert(...)

        const sessionToken = jwt.sign(
            { userId: userData.id, provider: 'twitch', accessToken: tokens.access_token },
            process.env.JWT_SECRET!,
            { expiresIn: '7d' }
        );

        res.cookie('session', sessionToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.redirect(`${process.env.CLIENT_URL}/dashboard`);
    } catch (error) {
        console.error('Twitch Auth Error:', error);
        res.status(500).json({ error: 'Authentication failed' });
    }
});

export default router;
