import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import { universityAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ManageUniversities = () => {
    const [universities, setUniversities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({
        name: '', country: '', city: '', description: '', courses: '',
        feesMin: '', feesMax: '', feesCurrency: 'USD', ranking: '',
        scholarshipsAvailable: false, scholarshipsDetails: '', website: '',
        intake: '', requirements: '', featured: false
    });

    const fetchUniversities = async () => {
        try {
            const { data } = await universityAPI.getAll({ limit: 100 });
            setUniversities(data.universities);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    useEffect(() => { fetchUniversities(); }, []);

    const resetForm = () => {
        setForm({
            name: '', country: '', city: '', description: '', courses: '',
            feesMin: '', feesMax: '', feesCurrency: 'USD', ranking: '',
            scholarshipsAvailable: false, scholarshipsDetails: '', website: '',
            intake: '', requirements: '', featured: false
        });
        setEditing(null);
    };

    const openCreate = () => { resetForm(); setShowModal(true); };

    const openEdit = (uni) => {
        setEditing(uni._id);
        setForm({
            name: uni.name, country: uni.country, city: uni.city || '', description: uni.description,
            courses: uni.courses?.join(', ') || '', feesMin: uni.fees?.min || '', feesMax: uni.fees?.max || '',
            feesCurrency: uni.fees?.currency || 'USD', ranking: uni.ranking || '',
            scholarshipsAvailable: uni.scholarships?.available || false,
            scholarshipsDetails: uni.scholarships?.details || '', website: uni.website || '',
            intake: uni.intake?.join(', ') || '', requirements: uni.requirements || '', featured: uni.featured || false
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {
            name: form.name, country: form.country, city: form.city, description: form.description,
            courses: form.courses.split(',').map(c => c.trim()).filter(Boolean),
            fees: { min: Number(form.feesMin), max: Number(form.feesMax), currency: form.feesCurrency },
            ranking: form.ranking ? Number(form.ranking) : null,
            scholarships: { available: form.scholarshipsAvailable, details: form.scholarshipsDetails },
            website: form.website,
            intake: form.intake.split(',').map(i => i.trim()).filter(Boolean),
            requirements: form.requirements, featured: form.featured
        };
        try {
            if (editing) {
                await universityAPI.update(editing, payload);
                toast.success('University updated!');
            } else {
                await universityAPI.create(payload);
                toast.success('University created!');
            }
            setShowModal(false);
            resetForm();
            fetchUniversities();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this university?')) return;
        try {
            await universityAPI.delete(id);
            toast.success('University deleted');
            fetchUniversities();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="spinner" /></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">Universities</h2>
                    <p className="text-gray-500 text-sm">{universities.length} total universities</p>
                </div>
                <button onClick={openCreate} className="btn btn-primary btn-sm">
                    <HiOutlinePlus /> Add University
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Name</th>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Country</th>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Ranking</th>
                                <th className="px-4 py-3 text-left text-gray-500 font-medium">Featured</th>
                                <th className="px-4 py-3 text-right text-gray-500 font-medium">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {universities.map((uni) => (
                                <tr key={uni._id} className="border-t border-gray-50 hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{uni.name}</td>
                                    <td className="px-4 py-3 text-gray-500">{uni.country}</td>
                                    <td className="px-4 py-3 text-gray-500">{uni.ranking ? `#${uni.ranking}` : '—'}</td>
                                    <td className="px-4 py-3">
                                        <span className={`text-xs px-2 py-1 rounded-full ${uni.featured ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                            {uni.featured ? 'Yes' : 'No'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                        <button onClick={() => openEdit(uni)} className="text-blue-500 hover:text-blue-700 mr-3"><HiOutlinePencil size={18} /></button>
                                        <button onClick={() => handleDelete(uni._id)} className="text-red-500 hover:text-red-700"><HiOutlineTrash size={18} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center overflow-y-auto py-10 px-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">{editing ? 'Edit University' : 'Add University'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><HiOutlineX size={22} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="form-group"><label className="form-label">Name *</label>
                                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="form-input" required /></div>
                                <div className="form-group"><label className="form-label">Country *</label>
                                    <input value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} className="form-input" required /></div>
                                <div className="form-group"><label className="form-label">City</label>
                                    <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="form-input" /></div>
                                <div className="form-group"><label className="form-label">Ranking</label>
                                    <input type="number" value={form.ranking} onChange={e => setForm({ ...form, ranking: e.target.value })} className="form-input" /></div>
                            </div>
                            <div className="form-group"><label className="form-label">Description *</label>
                                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="form-input" rows={3} required /></div>
                            <div className="form-group"><label className="form-label">Courses (comma separated)</label>
                                <input value={form.courses} onChange={e => setForm({ ...form, courses: e.target.value })} className="form-input" placeholder="Computer Science, Business, Engineering" /></div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="form-group"><label className="form-label">Min Fees</label>
                                    <input type="number" value={form.feesMin} onChange={e => setForm({ ...form, feesMin: e.target.value })} className="form-input" /></div>
                                <div className="form-group"><label className="form-label">Max Fees</label>
                                    <input type="number" value={form.feesMax} onChange={e => setForm({ ...form, feesMax: e.target.value })} className="form-input" /></div>
                                <div className="form-group"><label className="form-label">Currency</label>
                                    <select value={form.feesCurrency} onChange={e => setForm({ ...form, feesCurrency: e.target.value })} className="form-input">
                                        {['USD', 'GBP', 'EUR', 'CAD', 'AUD', 'NZD', 'SGD', 'CHF'].map(c => <option key={c}>{c}</option>)}
                                    </select></div>
                            </div>
                            <div className="form-group"><label className="form-label">Website</label>
                                <input value={form.website} onChange={e => setForm({ ...form, website: e.target.value })} className="form-input" /></div>
                            <div className="form-group"><label className="form-label">Intake (comma separated)</label>
                                <input value={form.intake} onChange={e => setForm({ ...form, intake: e.target.value })} className="form-input" placeholder="September, January" /></div>
                            <div className="form-group"><label className="form-label">Requirements</label>
                                <textarea value={form.requirements} onChange={e => setForm({ ...form, requirements: e.target.value })} className="form-input" rows={2} /></div>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input type="checkbox" checked={form.scholarshipsAvailable} onChange={e => setForm({ ...form, scholarshipsAvailable: e.target.checked })}
                                        className="w-4 h-4 accent-[var(--color-primary)]" /> Scholarships Available
                                </label>
                                <label className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })}
                                        className="w-4 h-4 accent-[var(--color-primary)]" /> Featured
                                </label>
                            </div>
                            {form.scholarshipsAvailable && (
                                <div className="form-group"><label className="form-label">Scholarship Details</label>
                                    <textarea value={form.scholarshipsDetails} onChange={e => setForm({ ...form, scholarshipsDetails: e.target.value })} className="form-input" rows={2} /></div>
                            )}
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'} University</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">Cancel</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ManageUniversities;
