'use client';
import React, { useState } from 'react';
import { UploadCloud, CheckCircle } from 'lucide-react';
import TribalBorder from '@/components/TribalBorder/TribalBorder';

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

    if (isSubmitted) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-lg mx-auto border-t-4 border-secondary">
                <div className="flex justify-center mb-4">
                    <CheckCircle className="text-accent w-16 h-16" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-text-main mb-2">Request Received!</h3>
                <p className="text-text-main/80 mb-6 font-sans">
                    Thank you, {formData.name}. We have received your custom art commission request. Our artisans will review your requirements and get back to you within 24-48 hours with a quote.
                </p>
                <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-secondary text-white px-6 py-2 rounded-full font-medium hover:bg-secondary/90 transition"
                >
                    Submit Another Request
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto">
            <div className="bg-secondary/10 p-6 text-center">
                <h2 className="text-2xl font-serif font-bold text-text-main">Commission a Masterpiece</h2>
                <p className="text-text-main/70 text-sm mt-1">Bring your vision to life with authentic tribal artistry</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 font-sans">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Your Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            required
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Art Category</label>
                        <select
                            name="category"
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50"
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
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Desired Dimensions</label>
                        <input
                            type="text"
                            name="dimensions"
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                            placeholder="e.g., 24x36 inches"
                            value={formData.dimensions}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Budget Range ({process.env.NEXT_PUBLIC_CURRENCY_SYMBOL})</label>
                        <input
                            type="text"
                            name="budget"
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                            placeholder="e.g., 5000-10000"
                            value={formData.budget}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-main mb-1">Timeline</label>
                        <input
                            type="text"
                            name="timeline"
                            className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                            placeholder="e.g., By end of month"
                            value={formData.timeline}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Description & Requirements</label>
                    <textarea
                        name="description"
                        rows="4"
                        required
                        className="w-full px-4 py-2 border border-secondary/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-text-main/30"
                        placeholder="Describe the theme, colors, subject matter, or any specific details you want in your artwork..."
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-text-main mb-1">Reference Image (Optional)</label>
                    <div className="border-2 border-dashed border-secondary/30 rounded-lg p-6 flex flex-col items-center justify-center text-text-main/50 hover:bg-secondary/5 transition cursor-pointer">
                        <UploadCloud size={32} className="mb-2" />
                        <span className="text-sm">Click to upload or drag and drop</span>
                        <span className="text-xs text-text-main/30 mt-1">(JPG, PNG max 5MB)</span>
                        {/* Placeholder for actual file input functionality */}
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        className="w-full bg-secondary text-white py-3 rounded-full font-bold text-lg hover:bg-secondary/90 transition shadow-md hover:shadow-lg"
                    >
                        Submit Request
                    </button>
                </div>
            </form>
            <TribalBorder position="top" className="opacity-30" />
        </div>
    );
};

export default CustomOrderForm;
