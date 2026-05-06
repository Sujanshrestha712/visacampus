import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Login successful!');
            navigate('/admin');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--gradient-secondary)' }}>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center font-bold text-white text-2xl"
                        style={{ background: 'var(--gradient-primary)' }}>VC</div>
                    <h1 className="text-2xl font-bold text-white" style={{ color: 'white' }}>Admin Panel</h1>
                    <p className="text-gray-400 text-sm mt-1">Sign in to manage your website</p>
                </div>
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                                className="form-input" placeholder="admin@visacampus.com" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                                className="form-input" placeholder="••••••••" />
                        </div>
                        <button type="submit" disabled={loading} className="btn btn-primary w-full btn-lg mt-2">
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    <p className="text-center text-xs text-gray-400 mt-6">
                        Default: admin@visacampus.com / admin123
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default AdminLogin;
