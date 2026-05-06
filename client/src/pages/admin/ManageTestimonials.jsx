import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import { testimonialAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ManageTestimonials = () => {
    const [testimonials, setTestimonials] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ name: '', university: '', country: '', message: '', rating: 5, isActive: true });

    const fetchTestimonials = async () => {
        try {
            const { data } = await testimonialAPI.getAllAdmin();
            setTestimonials(data.testimonials);
        } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchTestimonials(); }, []);

    const resetForm = () => { setForm({ name: '', university: '', country: '', message: '', rating: 5, isActive: true }); setEditing(null); };
    const openCreate = () => { resetForm(); setShowModal(true); };
    const openEdit = (t) => {
        setEditing(t._id);
        setForm({ name: t.name, university: t.university || '', country: t.country || '', message: t.message, rating: t.rating, isActive: t.isActive });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) { await testimonialAPI.update(editing, form); toast.success('Updated!'); }
            else { await testimonialAPI.create(form); toast.success('Created!'); }
            setShowModal(false); resetForm(); fetchTestimonials();
        } catch (err) { toast.error('Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this testimonial?')) return;
        try { await testimonialAPI.delete(id); toast.success('Deleted'); fetchTestimonials(); }
        catch (err) { toast.error('Failed'); }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="spinner" /></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div><h2 className="text-2xl font-bold text-gray-800">Testimonials</h2>
                    <p className="text-gray-500 text-sm">{testimonials.length} total</p></div>
                <button onClick={openCreate} className="btn btn-primary btn-sm"><HiOutlinePlus /> Add Testimonial</button>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
                {testimonials.map((t) => (
                    <div key={t._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-bold text-sm">{t.name[0]}</div>
                                <div><p className="font-medium text-sm">{t.name}</p><p className="text-xs text-gray-400">{t.university} • {t.country}</p></div>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${t.isActive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                                {t.isActive ? 'Active' : 'Hidden'}
                            </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-3">"{t.message}"</p>
                        <div className="flex items-center justify-between">
                            <div className="flex gap-1">{[...Array(5)].map((_, i) => <span key={i} className={`text-sm ${i < t.rating ? 'text-yellow-400' : 'text-gray-200'}`}>★</span>)}</div>
                            <div className="flex gap-2">
                                <button onClick={() => openEdit(t)} className="text-blue-500 hover:text-blue-700"><HiOutlinePencil size={16} /></button>
                                <button onClick={() => handleDelete(t._id)} className="text-red-500 hover:text-red-700"><HiOutlineTrash size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {showModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">{editing ? 'Edit' : 'Add'} Testimonial</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400"><HiOutlineX size={22} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group"><label className="form-label">Name *</label>
                                    <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="form-input" required /></div>
                                <div className="form-group"><label className="form-label">University</label>
                                    <input value={form.university} onChange={e => setForm({ ...form, university: e.target.value })} className="form-input" /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group"><label className="form-label">Country</label>
                                    <input value={form.country} onChange={e => setForm({ ...form, country: e.target.value })} className="form-input" /></div>
                                <div className="form-group"><label className="form-label">Rating</label>
                                    <select value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })} className="form-input">
                                        {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} Stars</option>)}
                                    </select></div>
                            </div>
                            <div className="form-group"><label className="form-label">Message *</label>
                                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="form-input" rows={4} required /></div>
                            <label className="flex items-center gap-2 text-sm">
                                <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 accent-[var(--color-primary)]" /> Active
                            </label>
                            <div className="flex gap-3">
                                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">Cancel</button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ManageTestimonials;
