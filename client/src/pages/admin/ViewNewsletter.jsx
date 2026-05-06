import { useState, useEffect } from 'react';
import { newsletterAPI } from '../../services/api';

const ViewNewsletter = () => {
    const [subscribers, setSubscribers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try { const { data } = await newsletterAPI.getAll(); setSubscribers(data.subscribers); } catch (err) { console.error(err); }
            setLoading(false);
        };
        fetch();
    }, []);

    if (loading) return <div className="flex justify-center py-20"><div className="spinner" /></div>;

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Newsletter Subscribers</h2>
                <p className="text-gray-500 text-sm">{subscribers.length} subscribers</p>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">#</th>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Email</th>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Subscribed On</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subscribers.map((s, i) => (
                                <tr key={s._id} className="border-t border-gray-50">
                                    <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                                    <td className="px-4 py-3 font-medium">{s.email}</td>
                                    <td className="px-4 py-3 text-gray-400">{new Date(s.createdAt).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ViewNewsletter;
