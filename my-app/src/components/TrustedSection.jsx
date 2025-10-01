import React from "react";

export default function TrustedSection() {
    return (
        <section className="py-15 bg-white text-center max-w-[320px] md:max-w-[1000px] lg:max-w-[1000px] xl:max-w-[1000px] 2xl:max-w-[1250px] mx-auto">
            {/* Heading */}
            <h2 className="text-[18px] md:text-3xl font-bold text-gray-900">
                #Trusted by 250+ Businesses to <br/> Drive Growth & Efficiency
            </h2>

            {/* Paragraph */}
            <p className=" mt-3 text-gray-600 text-sm md:text-[13px] max-w-3xl mx-auto leading-5 text-center">
                At EdgeTechnosoft, our true strength lies in delivering measurable results and transparent partnerships. The confidence of over 500 businesses across India stands as the foundation of our authenticity. Our integrated digital solutions, from high-ROI Google ad campaigns to smart CRM and corporate LMS platforms, are designed to streamline your operations and accelerate revenue, all from a single, trusted partner.
            </p>

            {/* Button */}
            <div className="mt-8">
                <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-10 py-3 rounded-full shadow-md transition duration-200 cursor-pointer">
                    FREE DEMO
                </button>
            </div>
        </section>
    );
}
