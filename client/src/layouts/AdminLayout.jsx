import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    HiOutlineAcademicCap, HiOutlineChatAlt2, HiOutlinePhotograph,
    HiOutlineMail, HiOutlineHome, HiOutlineLogout, HiOutlineMenu, HiOutlineX,
    HiOutlineNewspaper
} from 'react-icons/hi';

const sidebarLinks = [
    { name: 'Dashboard', path: '/admin', icon: HiOutlineHome },
    { name: 'Universities', path: '/admin/universities', icon: HiOutlineAcademicCap },
    { name: 'Testimonials', path: '/admin/testimonials', icon: HiOutlineChatAlt2 },
    { name: 'Carousel', path: '/admin/carousel', icon: HiOutlinePhotograph },
    { name: 'Inquiries', path: '/admin/inquiries', icon: HiOutlineMail },
    { name: 'Newsletter', path: '/admin/newsletter', icon: HiOutlineNewspaper },
];

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[var(--color-secondary-dark)] text-white transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0 transition-transform duration-300`}>
                <div className="p-5 flex items-center justify-between border-b border-white/10">
                    <Link to="/admin" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-sm"
                            style={{ background: 'var(--gradient-primary)' }}>VC</div>
                        <span className="text-lg font-bold">Admin Panel</span>
                    </Link>
                    <button className="lg:hidden text-xl" onClick={() => setSidebarOpen(false)}>
                        <HiOutlineX />
                    </button>
                </div>

                <nav className="p-4 space-y-1">
                    {sidebarLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${location.pathname === link.path
                                    ? 'bg-[var(--color-primary)] text-white'
                                    : 'text-gray-300 hover:bg-white/10'
                                }`}
                        >
                            <link.icon size={20} />
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
                    <div className="flex items-center gap-3 mb-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-sm font-bold">
                            {user?.name?.[0] || 'A'}
                        </div>
                        <div className="text-sm">
                            <p className="font-medium">{user?.name || 'Admin'}</p>
                            <p className="text-xs text-gray-400">{user?.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-white/10 transition-colors"
                    >
                        <HiOutlineLogout size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 lg:px-8">
                    <button className="lg:hidden text-2xl text-gray-600" onClick={() => setSidebarOpen(true)}>
                        <HiOutlineMenu />
                    </button>
                    <h1 className="text-lg font-semibold text-gray-800">
                        {sidebarLinks.find((l) => l.path === location.pathname)?.name || 'Admin'}
                    </h1>
                    <Link to="/" className="text-sm text-[var(--color-primary)] hover:underline">
                        ← Back to site
                    </Link>
                </header>
                <main className="p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
