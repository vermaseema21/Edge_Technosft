import React from "react";

export default function AboutSection() {
    return (
        <section className="bg-[#FEF1DB] relative pt-8">
            <div className="max-w-[320px] md:max-w-[1000px] lg:max-w-[1100px] 2xl:max-w-[1250px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Text Section */}
                <div className="max-w-xl mb-10">
                    <h2 className="text-3xl text-[#EF7F1A] font-extrabold uppercase">About Us</h2>
                    <h3 className="text-gray-900 text-[15px] md:text-3xl font-medium mb-5">
                        EdgeTechnosoft Private Limited
                    </h3>
                    <p className="text-gray-700 text-sm md:text-[13px] text-start leading-5">
                        EdgeTechnosoft Private Limited is a leading digital solutions partner for businesses aiming to dominate their market. We deliver high-ROI digital marketing services and powerful automation platforms that work in unison to drive growth, maximize revenue, and streamline operations. Our integrated approach combines laser-targeted Google Ads, SEO, and social media campaigns with smart CRM and corporate LMS solutions. This ensures every marketing dollar is optimized and every lead is efficiently managed, from first click to final sale.
                    </p>
                    <div className="mt-5">
                        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-10 py-3 rounded-full shadow-md transition duration-200 cursor-pointer">
                            Know more about us
                        </button>
                    </div>
                </div>

                {/* Image Section */}
                <div className="relative max-w-md w-full flex items-end justify-center">
                    {/* Yellow Background Blob */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[300px] h-[300px] bg-yellow-300 rounded-full blur-2xl opacity-70 z-0"></div>

                    {/* Foreground Team Image */}
                    <img
                        src="about_us.webp" // Make sure this path is correct
                        alt="Team"
                        className="relative z-10 width={500} height={500} object-contain"
                    />
                </div>
            </div>
        </section>
    );
}
