import { useState, useEffect } from 'react';
import { HiOutlineTrash, HiOutlineEye } from 'react-icons/hi';
import { contactAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ViewInquiries = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    const fetchContacts = async () => {
        try { const { data } = await contactAPI.getAll(); setContacts(data.contacts); } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchContacts(); }, []);

    const updateStatus = async (id, status) => {
        try { await contactAPI.update(id, { status }); toast.success('Status updated'); fetchContacts(); }
        catch (err) { toast.error('Failed to update'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this inquiry?')) return;
        try { await contactAPI.delete(id); toast.success('Deleted'); fetchContacts(); setSelected(null); }
        catch (err) { toast.error('Failed'); }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="spinner" /></div>;

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Contact Inquiries</h2>
                <p className="text-gray-500 text-sm">{contacts.length} total inquiries</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* List */}
                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-gray-500 font-medium">Name</th>
                                    <th className="px-4 py-3 text-left text-gray-500 font-medium">Email</th>
                                    <th className="px-4 py-3 text-left text-gray-500 font-medium">Status</th>
                                    <th className="px-4 py-3 text-left text-gray-500 font-medium">Date</th>
                                    <th className="px-4 py-3 text-right text-gray-500 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {contacts.map((c) => (
                                    <tr key={c._id} className={`border-t border-gray-50 hover:bg-gray-50 cursor-pointer ${selected?._id === c._id ? 'bg-orange-50' : ''}`}
                                        onClick={() => setSelected(c)}>
                                        <td className="px-4 py-3 font-medium">{c.name}</td>
                                        <td className="px-4 py-3 text-gray-500">{c.email}</td>
                                        <td className="px-4 py-3">
                                            <select value={c.status} onChange={(e) => { e.stopPropagation(); updateStatus(c._id, e.target.value); }}
                                                className="text-xs border rounded px-2 py-1"
                                                onClick={(e) => e.stopPropagation()}>
                                                {['new', 'read', 'replied', 'closed'].map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                        </td>
                                        <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                                        <td className="px-4 py-3 text-right">
                                            <button onClick={(e) => { e.stopPropagation(); handleDelete(c._id); }} className="text-red-500 hover:text-red-700"><HiOutlineTrash size={16} /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Detail Panel */}
                {selected && (
                    <div className="lg:w-80 bg-white rounded-xl shadow-sm border border-gray-100 p-5 h-fit sticky top-24">
                        <h3 className="font-semibold text-gray-800 mb-4">Inquiry Details</h3>
                        <div className="space-y-3 text-sm">
                            <div><p className="text-gray-400 text-xs">Name</p><p className="font-medium">{selected.name}</p></div>
                            <div><p className="text-gray-400 text-xs">Email</p><p>{selected.email}</p></div>
                            {selected.phone && <div><p className="text-gray-400 text-xs">Phone</p><p>{selected.phone}</p></div>}
                            {selected.subject && <div><p className="text-gray-400 text-xs">Subject</p><p>{selected.subject}</p></div>}
                            {selected.country && <div><p className="text-gray-400 text-xs">Interested Country</p><p>{selected.country}</p></div>}
                            <div><p className="text-gray-400 text-xs">Message</p><p className="text-gray-600 leading-relaxed">{selected.message}</p></div>
                            <div><p className="text-gray-400 text-xs">Received</p><p>{new Date(selected.createdAt).toLocaleString()}</p></div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewInquiries;
