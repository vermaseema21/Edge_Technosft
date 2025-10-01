import React from "react";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-[#FEF1DB] pt-12">
            {/* CTA Box */}
            <div className="max-w-[300px] md:max-w-[1000px] lg:max-w-[1000px] xl:max-w-[1000px] 2xl:max-w-[1250px] mx-auto bg-[#FF9900] rounded-md flex flex-col md:flex-row items-center justify-between p-10 gap-6 text-white">
                <span>
                    <h3 className="text-lg md:text-xl font-semibold text-center md:text-center">
                        Ready for Real Growth?
                    </h3>
                    <p className="text-center">Book a FREE consultation with us today, and let's make your business the next big thing!</p>
                </span>
                <button className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-full font-semibold transition duration-200">
                    Contact Us →
                </button>
            </div>

            {/* Footer Content */}
            <div className="max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-7xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-gray-800 px-6">
                {/* Logo & Contact */}
                <div>
                    <img src="edge-logo.webp" alt="Edge Technosoft" className="w-36 mb-4" />
                    <p className="flex items-center gap-2 mb-2">
                        <FaEnvelope className="text-orange-600" />
                        support@edgetechnosoft.com
                    </p>
                    <p className="flex items-center gap-2">
                        <FaPhoneAlt className="text-orange-600" />
                        +91 - 8964 893164
                    </p>
                </div>

                {/* Company Links */}
                <div>
                    <h4 className="font-bold mb-3">COMPANY</h4>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-orange-600">Home</a></li>
                        <li><a href="#" className="hover:text-orange-600">About Us</a></li>
                        <li><a href="#" className="hover:text-orange-600">Contact Us</a></li>
                    </ul>
                </div>

                {/* Products */}
                <div>
                    <h4 className="font-bold mb-2">PRODUCTS</h4>
                    <ul className="text-sm flex items-center justify-start space-x-8 space-y-3 lg:justify-between">
                        <span>
                            <li>LMS</li>
                            <li>CRM</li>
                            <li>SEO</li>
                            <li>SMO</li>
                        </span>
                        <span>
                            <li>Google Ads</li>
                            <li>Email Marketing</li>
                            <li>Whatsapp Marketing</li>
                            <li>All-in-One Package</li>
                        </span>

                    </ul>
                </div>
            </div>

            {/* Copyright */}
            <div className="mt-8 py-4">
                <div className="max-w-[1100px] md:max-w-[1100px] lg:max-w-[1100px] xl:max-w-[1100px] 2xl:max-w-[1200px] mx-auto px-4 border-t border-gray-300">
                    <p className="text-center text-gray-700 text-sm py-3">
                        © 2025 Edgetechnosoft Pvt. Ltd | All Rights Reserved
                    </p>
                </div>
            </div>

        </footer>
    );
}
