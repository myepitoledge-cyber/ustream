import React, { useState } from 'react';
import {
    Layout,
    MessageSquare,
    BarChart3,
    Bell,
    Settings,
    LogOut,
    Users,
    Zap,
    Activity,
    DollarSign
} from 'lucide-react';
import UnifiedChat from './components/UnifiedChat';
import AlertOverlay from './components/AlertOverlay';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState('dashboard');

    const navigation = [
        { id: 'dashboard', name: 'Dashboard', icon: Layout },
        { id: 'chat', name: 'Unified Chat', icon: MessageSquare },
        { id: 'analytics', name: 'Analytics', icon: BarChart3 },
        { id: 'alerts', name: 'Alerts', icon: Bell },
    ];

    const secondaryNav = [
        { id: 'settings', name: 'Settings', icon: Settings },
        { id: 'logout', name: 'Logout', icon: LogOut },
    ];

    return (
        <div className="app-container" style={{ display: 'flex', height: '100vh', width: '100vw' }}>
            <AlertOverlay />
            {/* Sidebar */}
            <aside className="glass-panel" style={{
                width: 'var(--sidebar-width)',
                height: '100%',
                margin: '0',
                borderRadius: '0',
                borderLeft: 'none',
                display: 'flex',
                flexDirection: 'column',
                padding: '1.5rem',
                zIndex: 10
            }}>
                <div className="logo" style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <Zap size={24} color="white" fill="white" />
                    </div>
                    <h1 style={{ fontSize: '1.5rem', margin: 0 }} className="gradient-text">U stream</h1>
                </div>

                <nav style={{ flex: 1 }}>
                    <ul style={{ listStyle: 'none' }}>
                        {navigation.map((item) => (
                            <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                                <button
                                    onClick={() => setActiveTab(item.id)}
                                    style={{
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '8px',
                                        border: 'none',
                                        background: activeTab === item.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                                        color: activeTab === item.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        textAlign: 'left'
                                    }}
                                    className={activeTab === item.id ? '' : 'nav-item-hover'}
                                >
                                    <item.icon size={20} />
                                    <span style={{ fontWeight: activeTab === item.id ? 600 : 400 }}>{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>
                    <ul style={{ listStyle: 'none' }}>
                        {secondaryNav.map((item) => (
                            <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                                <button
                                    style={{
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: '8px',
                                        border: 'none',
                                        background: 'transparent',
                                        color: 'var(--text-secondary)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    <item.icon size={20} />
                                    <span>{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem', overflowY: 'auto', position: 'relative' }}>
                <header style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '2.5rem'
                }}>
                    <div>
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>
                            {navigation.find(n => n.id === activeTab)?.name || 'Dashboard'}
                        </h2>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome back to your streaming command center.</p>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-success)' }}></div>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>OBS Connected</span>
                        </div>
                        <button className="gradient-btn">Go Live</button>
                    </div>
                </header>

                {/* Dashboard Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '2rem'
                }}>
                    <StatsCard title="Live Viewers" value="1,280" change="+12%" icon={Users} />
                    <StatsCard title="Chat Activity" value="42 m/s" change="+5%" icon={MessageSquare} />
                    <StatsCard title="Est. Revenue" value="$450.20" change="+18%" icon={DollarSign} />
                    <StatsCard title="Stream Health" value="Excellent" status="ok" icon={Activity} />
                </div>

                {activeTab === 'dashboard' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '1.5rem' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', minHeight: '400px' }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>Viewer Growth</h3>
                            <div style={{ height: '300px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px' }}>
                                {[40, 60, 45, 90, 65, 80, 75, 85, 95, 100].map((h, i) => (
                                    <div key={i} style={{
                                        flex: 1,
                                        height: `${h}%`,
                                        background: 'linear-gradient(to top, var(--accent-primary), var(--accent-secondary))',
                                        borderRadius: '4px 4px 0 0',
                                        opacity: 0.7 + (h / 100) * 0.3
                                    }}></div>
                                ))}
                            </div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem' }}>
                            <h3 style={{ marginBottom: '1.5rem' }}>Recent Alerts</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <AlertItem user="Ninja" type="Subscribed" platform="twitch" />
                                <AlertItem user="MrBeast" type="Donated $50" platform="youtube" />
                                <AlertItem user="Pokimane" type="Raid (420)" platform="twitch" />
                                <AlertItem user="Ludwig" type="SuperChat $20" platform="youtube" />
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'chat' && (
                    <div style={{ height: 'calc(100vh - 180px)' }}>
                        <UnifiedChat />
                    </div>
                )}
            </main>
        </div>
    );
};

const StatsCard = ({ title, value, change, icon: Icon, status }: any) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between' }}>
        <div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
            <h3 style={{ fontSize: '1.8rem', margin: 0 }}>{value}</h3>
            {change && (
                <span style={{ color: 'var(--accent-success)', fontSize: '0.8rem', fontWeight: 600 }}>{change} this stream</span>
            )}
        </div>
        <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: status === 'ok' ? 'var(--accent-success)' : 'var(--accent-primary)'
        }}>
            <Icon size={24} />
        </div>
    </div>
);

const AlertItem = ({ user, type, platform }: any) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px' }}>
        <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            background: platform === 'twitch' ? '#9146FF' : '#FF0000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.7rem',
            fontWeight: 'bold'
        }}>
            {platform === 'twitch' ? 'T' : 'Y'}
        </div>
        <div style={{ flex: 1 }}>
            <p style={{ margin: 0, fontSize: '0.95rem' }}><strong>{user}</strong> {type}</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>2 minutes ago</p>
        </div>
    </div>
);

export default App;
