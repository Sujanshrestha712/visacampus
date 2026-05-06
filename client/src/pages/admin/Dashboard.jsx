import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineMail, HiOutlineChatAlt2, HiOutlineNewspaper } from 'react-icons/hi';
import { dashboardAPI } from '../../services/api';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentContacts, setRecentContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await dashboardAPI.getStats();
                setStats(data.stats);
                setRecentContacts(data.recentContacts);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchStats();
    }, []);

    if (loading) {
        return <div className="flex justify-center py-20"><div className="spinner" /></div>;
    }

    const statCards = [
        { icon: HiOutlineAcademicCap, label: 'Universities', value: stats?.universities || 0, color: '#F97316', bg: '#FFF7ED' },
        { icon: HiOutlineMail, label: 'Inquiries', value: stats?.contacts || 0, color: '#3B82F6', bg: '#EFF6FF' },
        { icon: HiOutlineChatAlt2, label: 'Testimonials', value: stats?.testimonials || 0, color: '#10B981', bg: '#ECFDF5' },
        { icon: HiOutlineNewspaper, label: 'Subscribers', value: stats?.subscribers || 0, color: '#8B5CF6', bg: '#F5F3FF' },
    ];

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                <p className="text-gray-500 text-sm">Welcome back! Here's what's happening.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {statCards.map((card, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: card.bg }}>
                                <card.icon size={24} style={{ color: card.color }} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                                <p className="text-xs text-gray-400">{card.label}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Recent Inquiries */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-4">Recent Inquiries</h3>
                {recentContacts.length === 0 ? (
                    <p className="text-gray-400 text-sm">No inquiries yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="text-left border-b border-gray-100">
                                    <th className="pb-3 text-gray-500 font-medium">Name</th>
                                    <th className="pb-3 text-gray-500 font-medium">Email</th>
                                    <th className="pb-3 text-gray-500 font-medium">Subject</th>
                                    <th className="pb-3 text-gray-500 font-medium">Status</th>
                                    <th className="pb-3 text-gray-500 font-medium">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentContacts.map((c) => (
                                    <tr key={c._id} className="border-b border-gray-50">
                                        <td className="py-3 font-medium">{c.name}</td>
                                        <td className="py-3 text-gray-500">{c.email}</td>
                                        <td className="py-3 text-gray-500">{c.subject || 'General'}</td>
                                        <td className="py-3">
                                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${c.status === 'new' ? 'bg-blue-50 text-blue-600' :
                                                    c.status === 'read' ? 'bg-yellow-50 text-yellow-600' :
                                                        c.status === 'replied' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                                                }`}>{c.status}</span>
                                        </td>
                                        <td className="py-3 text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
