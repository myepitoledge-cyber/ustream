import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Star, Heart, DollarSign } from 'lucide-react';

interface StreamAlert {
    id: string;
    type: 'sub' | 'follow' | 'tip' | 'raid';
    user: string;
    message?: string;
    amount?: string;
}

const AlertOverlay: React.FC = () => {
    const [alert, setAlert] = useState<StreamAlert | null>(null);

    // Simulation for demo
    useEffect(() => {
        const timer = setInterval(() => {
            const types: StreamAlert['type'][] = ['sub', 'follow', 'tip', 'raid'];
            const randomType = types[Math.floor(Math.random() * types.length)];
            const newAlert: StreamAlert = {
                id: Math.random().toString(),
                type: randomType,
                user: `User_${Math.floor(Math.random() * 1000)}`,
                message: randomType === 'sub' ? 'Let\'s goooo!' : undefined,
                amount: randomType === 'tip' ? '$10.00' : undefined,
            };

            setAlert(newAlert);
            setTimeout(() => setAlert(null), 5000);
        }, 15000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            pointerEvents: 'none'
        }}>
            <AnimatePresence>
                {alert && (
                    <motion.div
                        initial={{ opacity: 0, y: -50, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5, y: -20 }}
                        className="glass-panel"
                        style={{
                            padding: '1.5rem 3rem',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1rem',
                            minWidth: '350px',
                            border: '2px solid var(--accent-primary)',
                            background: 'rgba(10, 10, 12, 0.9)'
                        }}
                    >
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 20px var(--accent-primary)'
                        }}>
                            {alert.type === 'sub' && <Star size={32} color="white" fill="white" />}
                            {alert.type === 'follow' && <Heart size={32} color="white" fill="white" />}
                            {alert.type === 'tip' && <DollarSign size={32} color="white" />}
                            {alert.type === 'raid' && <Zap size={32} color="white" fill="white" />}
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }} className="gradient-text">
                                {alert.user.toUpperCase()}
                            </h2>
                            <p style={{ fontSize: '1.2rem', fontWeight: 600, margin: 0 }}>
                                {alert.type === 'sub' && 'JUST SUBSCRIBED!'}
                                {alert.type === 'follow' && 'IS NOW FOLLOWING!'}
                                {alert.type === 'tip' && `TIPPED ${alert.amount}!`}
                                {alert.type === 'raid' && 'IS RAIDING!'}
                            </p>
                            {alert.message && (
                                <p style={{ marginTop: '1rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                                    "{alert.message}"
                                </p>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AlertOverlay;
