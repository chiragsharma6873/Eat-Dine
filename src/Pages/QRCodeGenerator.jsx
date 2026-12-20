
import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode, Star, Heart } from "lucide-react";

const QRCodeGenerator = () => {
    const [qrCode, setQrCode] = useState("");
    const [loading, setLoading] = useState(true);

    const reviewURL = `${window.location.origin}/review`;

    useEffect(() => {
        const generateCode = async () => {
            try {
                const image = await QRCode.toDataURL(reviewURL, {
                    width: 500,
                    margin: 3,
                    errorCorrectionLevel: "H",
                    color: {
                        dark: "#1D1708",
                        light: "#FFFFFF"
                    }
                });

                setQrCode(image);
            } catch (error) {
                console.error("QR Generation Error:", error);
            } finally {
                setLoading(false);
            }
        };

        generateCode();
    }, [reviewURL]);

    const downloadQR = () => {
        const link = document.createElement("a");
        link.href = qrCode;
        link.download = "EAT-DINE-REVIEW-QR.png";
        link.click();
    };

    return (
        <div className="min-h-screen bg-[#ECE4DA] py-16 px-5">

            <div className="max-w-3xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-12">

                    <QrCode
                        size={48}
                        className="mx-auto text-[#F36B08]"
                    />

                    <h1 className="text-4xl md:text-5xl font-bold text-[#1D1708] mt-5">
                        EAT & DINE
                    </h1>

                    <p className="text-[#F36B08] font-semibold tracking-widest mt-2">
                        CUSTOMER FEEDBACK
                    </p>

                    <p className="text-gray-600 mt-4">
                        One QR code for all your customer reviews.
                    </p>

                </div>

                {/* QR Card */}
                <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 text-center max-w-lg mx-auto">

                    <Heart
                        size={35}
                        className="mx-auto text-[#F36B08] mb-3"
                    />

                    <h2 className="text-3xl font-bold text-[#1D1708]">
                        LOVE OUR FOOD?
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Share your dining experience with us!
                    </p>

                    {/* QR Code */}
                    <div className="my-8 flex justify-center">

                        {loading ? (
                            <p className="text-gray-500">
                                Generating QR code...
                            </p>
                        ) : qrCode ? (
                            <img
                                src={qrCode}
                                alt="EAT & DINE customer review QR code"
                                className="w-64 h-64 object-contain"
                            />
                        ) : (
                            <p className="text-red-500">
                                Unable to generate QR code.
                            </p>
                        )}

                    </div>

                    <div className="flex justify-center gap-1 text-[#F36B08] mb-4">
                        {[1, 2, 3, 4, 5].map(star => (
                            <Star
                                key={star}
                                size={22}
                                fill="currentColor"
                            />
                        ))}
                    </div>

                    <h3 className="text-xl font-bold text-[#1D1708]">
                        SCAN & SHARE YOUR EXPERIENCE
                    </h3>

                    <p className="text-gray-500 text-sm mt-3">
                        Rate our food, service and website.
                        Your feedback helps us improve.
                    </p>

                    {/* Download Button */}
                    <button
                        onClick={downloadQR}
                        disabled={!qrCode}
                        className="mt-8 bg-[#F36B08] hover:bg-[#d95800] disabled:opacity-50 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 mx-auto transition-all duration-300"
                    >
                        <Download size={20} />
                        Download QR Code
                    </button>

                </div>

                {/* URL */}
                <div className="mt-8 text-center">

                    <p className="text-sm text-gray-500 mb-2">
                        Review Page URL
                    </p>

                    <p className="text-sm text-[#F36B08] break-all">
                        {reviewURL}
                    </p>

                </div>

            </div>

        </div>
    );
};

export default QRCodeGenerator;
