import React, { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Hash, Youtube, Twitch as TwitchIcon, MessageSquare } from 'lucide-react';

interface ChatMessage {
    id: string;
    platform: 'twitch' | 'youtube';
    user: string;
    text: string;
    color: string;
    timestamp: string;
}

const UnifiedChat: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        socketRef.current = io('http://localhost:4000', {
            withCredentials: true,
        });

        socketRef.current.on('chat-message', (message: ChatMessage) => {
            setMessages((prev) => [...prev.slice(-100), message]);
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // In a real app, this would send to the backend which broadcasts to platforms
        const mockMessage: ChatMessage = {
            id: Math.random().toString(),
            platform: 'twitch',
            user: 'You',
            text: inputValue,
            color: '#6366f1',
            timestamp: new Date().toISOString(),
        };

        setMessages(prev => [...prev, mockMessage]);
        setInputValue('');
    };

    return (
        <div className="glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflow: 'hidden'
        }}>
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid var(--glass-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(255, 255, 255, 0.02)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Hash size={20} className="gradient-text" />
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Unified Chat</h3>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <div style={{ padding: '4px', borderRadius: '4px', background: '#9146FF33', color: '#9146FF' }}><TwitchIcon size={16} /></div>
                    <div style={{ padding: '4px', borderRadius: '4px', background: '#FF000033', color: '#FF0000' }}><Youtube size={16} /></div>
                </div>
            </div>

            <div
                ref={scrollRef}
                style={{
                    flex: 1,
                    overflowY: 'auto',
                    padding: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem'
                }}
            >
                <AnimatePresence>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}
                        >
                            <span style={{
                                fontWeight: 700,
                                color: msg.color,
                                whiteSpace: 'nowrap',
                                fontSize: '0.95rem'
                            }}>
                                {msg.user}:
                            </span>
                            <span style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: '1.4' }}>
                                {msg.text}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
                {messages.length === 0 && (
                    <div style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--text-muted)'
                    }}>
                        <MessageSquare size={48} style={{ marginBottom: '1rem', opacity: 0.2 }} />
                        <p>Waiting for messages...</p>
                    </div>
                )}
            </div>

            <form
                onSubmit={handleSendMessage}
                style={{
                    padding: '1rem',
                    background: 'rgba(0, 0, 0, 0.2)',
                    borderTop: '1px solid var(--glass-border)'
                }}
            >
                <div style={{ position: 'relative' }}>
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Type a message..."
                        style={{
                            width: '100%',
                            padding: '0.75rem 3rem 0.75rem 1rem',
                            borderRadius: '8px',
                            border: '1px solid var(--glass-border)',
                            background: 'var(--bg-tertiary)',
                            color: 'var(--text-primary)',
                            outline: 'none',
                            fontSize: '0.95rem'
                        }}
                    />
                    <button
                        type="submit"
                        style={{
                            position: 'absolute',
                            right: '0.5rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--accent-primary)',
                            cursor: 'pointer',
                            padding: '0.25rem'
                        }}
                    >
                        <Send size={20} />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default UnifiedChat;
