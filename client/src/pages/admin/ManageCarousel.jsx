import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiOutlineX } from 'react-icons/hi';
import { carouselAPI } from '../../services/api';
import toast from 'react-hot-toast';

const ManageCarousel = () => {
    const [carousels, setCarousels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ title: '', subtitle: '', ctaText: 'Learn More', ctaLink: '/contact', order: 0, isActive: true });

    const fetchCarousels = async () => {
        try { const { data } = await carouselAPI.getAllAdmin(); setCarousels(data.carousels); } catch (err) { console.error(err); }
        setLoading(false);
    };

    useEffect(() => { fetchCarousels(); }, []);

    const resetForm = () => { setForm({ title: '', subtitle: '', ctaText: 'Learn More', ctaLink: '/contact', order: 0, isActive: true }); setEditing(null); };
    const openCreate = () => { resetForm(); setShowModal(true); };
    const openEdit = (c) => {
        setEditing(c._id);
        setForm({ title: c.title, subtitle: c.subtitle || '', ctaText: c.ctaText || '', ctaLink: c.ctaLink || '', order: c.order || 0, isActive: c.isActive });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editing) { await carouselAPI.update(editing, form); toast.success('Updated!'); }
            else { await carouselAPI.create(form); toast.success('Created!'); }
            setShowModal(false); resetForm(); fetchCarousels();
        } catch (err) { toast.error('Operation failed'); }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this carousel item?')) return;
        try { await carouselAPI.delete(id); toast.success('Deleted'); fetchCarousels(); }
        catch (err) { toast.error('Failed'); }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="spinner" /></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <div><h2 className="text-2xl font-bold text-gray-800">Carousel Slides</h2>
                    <p className="text-gray-500 text-sm">{carousels.length} slides</p></div>
                <button onClick={openCreate} className="btn btn-primary btn-sm"><HiOutlinePlus /> Add Slide</button>
            </div>
            <div className="space-y-4">
                {carousels.map((c, i) => (
                    <div key={c._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="w-10 h-10 rounded-lg bg-[var(--color-secondary)] flex items-center justify-center text-white font-bold text-sm">{c.order}</div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-medium text-sm truncate">{c.title}</h3>
                                <p className="text-xs text-gray-400 truncate">{c.subtitle}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                            <span className={`text-xs px-2 py-1 rounded-full ${c.isActive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                                {c.isActive ? 'Active' : 'Hidden'}
                            </span>
                            <button onClick={() => openEdit(c)} className="text-blue-500 hover:text-blue-700"><HiOutlinePencil size={16} /></button>
                            <button onClick={() => handleDelete(c._id)} className="text-red-500 hover:text-red-700"><HiOutlineTrash size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
            {showModal && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold">{editing ? 'Edit' : 'Add'} Slide</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400"><HiOutlineX size={22} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="form-group"><label className="form-label">Title *</label>
                                <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="form-input" required /></div>
                            <div className="form-group"><label className="form-label">Subtitle</label>
                                <textarea value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} className="form-input" rows={3} /></div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group"><label className="form-label">CTA Text</label>
                                    <input value={form.ctaText} onChange={e => setForm({ ...form, ctaText: e.target.value })} className="form-input" /></div>
                                <div className="form-group"><label className="form-label">CTA Link</label>
                                    <input value={form.ctaLink} onChange={e => setForm({ ...form, ctaLink: e.target.value })} className="form-input" /></div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="form-group"><label className="form-label">Order</label>
                                    <input type="number" value={form.order} onChange={e => setForm({ ...form, order: Number(e.target.value) })} className="form-input" /></div>
                                <div className="form-group flex items-end pb-1"><label className="flex items-center gap-2 text-sm">
                                    <input type="checkbox" checked={form.isActive} onChange={e => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 accent-[var(--color-primary)]" /> Active
                                </label></div>
                            </div>
                            <div className="flex gap-3"><button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Create'}</button>
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">Cancel</button></div>
                        </form>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default ManageCarousel;
