'use client';
import React, { useState } from 'react';
import { UploadCloud, CheckCircle, Send } from 'lucide-react';
import TribalBorder from '@/components/TribalBorder/TribalBorder';
import { motion } from 'framer-motion';

const CustomOrderForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        category: 'Painting',
        dimensions: '',
        budget: '',
        timeline: '',
        description: '',
        referenceImage: null
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // TODO: Implement actual API submission logic here
        console.log('Submitting Order:', formData);
        setIsSubmitted(true);
    };

    const inputVariants = {
        focus: { scale: 1.02, transition: { duration: 0.2 } },
        blur: { scale: 1, transition: { duration: 0.2 } }
    };

    if (isSubmitted) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl text-center max-w-lg mx-auto border-t-4 border-secondary"
            >
                <div className="flex justify-center mb-4">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                    >
                        <CheckCircle className="text-[#05DF72] w-20 h-20" />
                    </motion.div>
                </div>
                <h3 className="text-3xl font-serif font-bold text-text-main mb-2">Request Received!</h3>
                <p className="text-text-main/80 mb-8 font-sans leading-relaxed">
                    Thank you, <span className="font-bold text-secondary">{formData.name}</span>. We have received your commission request. Our artisans will review your vision and get back to you within 24-48 hours.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsSubmitted(false)}
                    className="bg-secondary text-white px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
                >
                    Submit Another Request
                </motion.button>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden max-w-2xl mx-auto border border-white/50"
        >
            <div className="bg-gradient-to-r from-secondary/5 to-secondary/10 p-8 text-center border-b border-secondary/10">
                <h2 className="text-3xl font-serif font-bold text-text-main mb-2">Commission a Masterpiece</h2>
                <p className="text-text-main/70 text-base">Bring your unique vision to life with authentic tribal artistry</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Your Name</label>
                        <motion.input
                            variants={inputVariants}
                            whileFocus="focus"
                            type="text"
                            name="name"
                            required
                            className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Email Address</label>
                        <motion.input
                            variants={inputVariants}
                            whileFocus="focus"
                            type="email"
                            name="email"
                            required
                            className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Art Category</label>
                        <motion.div variants={inputVariants} whileFocus="focus">
                            <select
                                name="category"
                                className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all appearance-none cursor-pointer"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                <option value="Painting">Pattachitra Painting</option>
                                <option value="Saura Art">Saura Tribal Art</option>
                                <option value="Palm Leaf">Talapatra (Palm Leaf)</option>
                                <option value="Dhokra">Dhokra Metal Casting</option>
                                <option value="Terracotta">Terracotta</option>
                                <option value="Stone Carving">Stone Carving</option>
                                <option value="Other">Other</option>
                            </select>
                        </motion.div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Dimensions</label>
                        <motion.input
                            variants={inputVariants}
                            whileFocus="focus"
                            type="text"
                            name="dimensions"
                            className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30"
                            placeholder="e.g., 24x36 inches"
                            value={formData.dimensions}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">
                            Budget ({process.env.NEXT_PUBLIC_CURRENCY_SYMBOL})
                        </label>
                        <motion.input
                            variants={inputVariants}
                            whileFocus="focus"
                            type="text"
                            name="budget"
                            className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30"
                            placeholder="e.g., 5000-10000"
                            value={formData.budget}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Timeline</label>
                        <motion.input
                            variants={inputVariants}
                            whileFocus="focus"
                            type="text"
                            name="timeline"
                            className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30"
                            placeholder="e.g., By end of month"
                            value={formData.timeline}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Description & Requirements</label>
                    <motion.textarea
                        variants={inputVariants}
                        whileFocus="focus"
                        name="description"
                        rows="4"
                        required
                        className="w-full px-4 py-3 bg-white border border-secondary/20 rounded-xl focus:outline-none focus:border-secondary focus:ring-4 focus:ring-secondary/10 transition-all placeholder-secondary/30 resize-none"
                        placeholder="Describe the theme, colors, subject matter, or any specific details you want in your artwork..."
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-text-main/80 uppercase tracking-wide">Reference Image (Optional)</label>
                    <motion.div
                        whileHover={{ scale: 1.01, borderColor: '#C2A875', backgroundColor: 'rgba(194, 168, 117, 0.05)' }}
                        className="border-2 border-dashed border-secondary/30 rounded-xl p-8 flex flex-col items-center justify-center text-secondary/60 transition-all cursor-pointer group"
                    >
                        <div className="bg-secondary/10 p-4 rounded-full mb-3 group-hover:bg-secondary/20 transition-colors">
                            <UploadCloud size={32} className="text-secondary" />
                        </div>
                        <span className="text-sm font-medium text-text-main">Click to upload or drag and drop</span>
                        <span className="text-xs text-text-main/40 mt-1">JPG, PNG, PDF (Max 10MB)</span>
                    </motion.div>
                </div>

                <div className="pt-4">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-secondary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary/90 transition-colors shadow-lg shadow-secondary/25 flex items-center justify-center gap-2"
                    >
                        <Send size={20} />
                        Submit Commission Request
                    </motion.button>
                </div>
            </form>
            <TribalBorder position="bottom" className="opacity-20" />
        </motion.div>
    );
};

export default CustomOrderForm;
