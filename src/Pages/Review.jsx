
import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Star, Utensils, Heart, Send, CheckCircle } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const Review = () => {
    const [searchParams] = useSearchParams();
    const tableNumber = searchParams.get("table") || "";

    const [formData, setFormData] = useState({
        customer_name: "",
        email: "",
        table_number: tableNumber,
        food_rating: 0,
        service_rating: 0,
        overall_rating: 0,
        comment: ""
    });

    const [hoverRating, setHoverRating] = useState({
        food_rating: 0,
        service_rating: 0,
        overall_rating: 0
    });

    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleRating = (field, rating) => {
        setFormData(prev => ({
            ...prev,
            [field]: rating
        }));
    };

    const renderStars = (field, label) => {
        return (
            <div className="mb-6">
                <p className="text-[#1D1708] font-semibold mb-3">
                    {label}
                </p>

                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                        <button
                            type="button"
                            key={star}
                            onClick={() => handleRating(field, star)}
                            onMouseEnter={() =>
                                setHoverRating(prev => ({
                                    ...prev,
                                    [field]: star
                                }))
                            }
                            onMouseLeave={() =>
                                setHoverRating(prev => ({
                                    ...prev,
                                    [field]: 0
                                }))
                            }
                            aria-label={`${star} stars`}
                        >
                            <Star
                                size={30}
                                className={
                                    star <= (
                                        hoverRating[field] ||
                                        formData[field]
                                    )
                                        ? "fill-[#F36B08] text-[#F36B08]"
                                        : "text-[#C7BBAA]"
                                }
                            />
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (
            !formData.customer_name.trim() ||
            !formData.food_rating ||
            !formData.service_rating ||
            !formData.overall_rating
        ) {
            setError("Please complete your name and all ratings.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(`${API_URL}/reviews`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Something went wrong.");
            }

            setSubmitted(true);

        } catch (err) {
            setError(err.message || "Unable to submit your review.");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div className="min-h-screen bg-[#ECE4DA] flex items-center justify-center px-4">
                <div className="bg-white rounded-3xl p-10 text-center max-w-md shadow-xl">
                    <CheckCircle
                        size={65}
                        className="text-[#F36B08] mx-auto mb-5"
                    />

                    <h1 className="text-3xl font-bold text-[#1D1708]">
                        Thank You!
                    </h1>

                    <p className="text-gray-600 mt-3">
                        Your feedback means a lot to EAT & DINE.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#ECE4DA] py-12 px-4">
            <div className="max-w-2xl mx-auto">

                <div className="text-center mb-10">
                    <p className="text-[#F36B08] font-bold tracking-widest">
                        EAT & DINE
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold text-[#1D1708] mt-4">
                        Share Your Experience
                    </h1>

                    <p className="text-gray-600 mt-3">
                        We'd love to hear about your dining experience.
                    </p>

                    {tableNumber && (
                        <p className="mt-4 text-sm font-semibold text-[#F36B08]">
                            Table: {tableNumber}
                        </p>
                    )}
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-3xl p-6 md:p-10 shadow-xl"
                >
                    {renderStars("overall_rating", "Overall Experience")}
                    {renderStars("food_rating", "Food Quality")}
                    {renderStars("service_rating", "Service Quality")}

                    <div className="border-t border-gray-200 pt-6 space-y-5">

                        <div>
                            <label className="block mb-2 font-semibold">
                                Your Name *
                            </label>

                            <input
                                type="text"
                                name="customer_name"
                                value={formData.customer_name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#F36B08]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-semibold">
                                Email (Optional)
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#F36B08]"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-semibold">
                                Your Feedback
                            </label>

                            <textarea
                                name="comment"
                                value={formData.comment}
                                onChange={handleChange}
                                rows="4"
                                placeholder="Tell us about your experience..."
                                className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#F36B08] resize-none"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm mt-5">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full mt-7 bg-[#F36B08] hover:bg-[#d95800] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-60"
                    >
                        {loading ? "Submitting..." : "Submit Review"}
                        {!loading && <Send size={18} />}
                    </button>

                </form>

                <p className="text-center text-gray-500 text-sm mt-6">
                    Thank you for dining with EAT & DINE.
                </p>

            </div>
        </div>
    );
};

export default Review;
