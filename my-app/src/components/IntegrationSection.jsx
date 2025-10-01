import React from "react";

export default function IntegrationSection() {
    return (
        <section className="py-16 bg-white">
            {/* Top Part */}
            <div className="max-w-[320px] md:max-w-[1000px] lg:max-w-[1100px] 2xl:max-w-[1250px] mx-auto">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-10 ">
                    <div className="relative flex justify-center items-center">
                        <div className="lg:w-96 lg:h-96 rounded-full flex justify-center items-center">
                            <img
                                src="integration.webp"
                                alt="Business integrations"
                                className="object-contain"
                            />
                        </div>
                    </div>
                    {/* Text Content */}
                    <div className="max-w-lg text-center lg:text-center">
                        <h2 className="text-gray-900 text-xl md:text-3xl font-semibold md:leading-8">
                            Seamless integration with <br />
                            <span className="text-orange-600">
                                Smart leading business apps.
                            </span>
                        </h2>
                        <p className="text-gray-600 mt-4  md:text-[13px] leading-5">
                            At EdgeTechnosoft Pvt. Ltd., we revolutionize your business with seamless integration. Drive unparalleled results with Facebook for cutting-edge Meta ads, while Brevo takes your email marketing to new heights. Gallabox supercharges lead generation and WhatsApp marketing. Our all-in-one solutions save you time, boost productivity, and transform your digital experience!
                        </p>
                        <button className="mt-6 px-6 py-3 border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white rounded-full font-semibold transition duration-200">
                            Take A Tour →
                        </button>
                    </div>
                </div>
                {/* Bottom Stats */}
                <div className="mt-16 text-center">
                    <h3 className="text-xl md:text-2xl font-semibold mb-1 text-center">
                        Why Choose Edge Technosoft?
                    </h3>
                    <p className="text-gray-600 max-w-3xl mx-auto mb-10 text-center text-[13px] leading-5">
                        Edgetechnosoft is your single-source solution for integrated digital growth. We combine results-driven marketing strategies such as ROI-focused Google Ads and SEO campaigns with powerful in-house technology, including intelligent CRM and LMS platforms. This unique synergy ensures we not only attract and convert your potential customers but also streamline your operations, delivering a complete ecosystem for sustainable success and maximum value from your investment.
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 max-w-[1000px] 2xl:max-w-[1100px] mx-auto justify-items-center gap-x-14 gap-y-4">
                        {/* Card 1 */}
                        <div className="rounded-md p-10 hover:shadow-lg transition border border-gray-300 w-45 md:w-60 self-center">
                            <img
                                src="project.webp"
                                alt="Happy Students"
                                className="w-20 h-20 mx-auto mb-3"
                            />
                            <h4 className="text-4xl text-[#EF7F1A] font-extrabold">2500+</h4>
                            <p className="text-gray-600 text-sm">Completed Projects</p>
                        </div>

                        {/* Card 2 */}
                        <div className="rounded-md p-10 hover:shadow-lg transition border border-gray-300 w-45 md:w-60 self-center">
                            <img
                                src="company.webp"
                                alt="Universities"
                                className="w-20 h-20 mx-auto mb-3"
                            />
                            <h4 className="text-4xl text-[#EF7F1A] font-extrabold">550+</h4>
                            <p className="text-gray-600 text-sm">
                                Brand Served
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="rounded-md p-10 hover:shadow-lg transition border border-gray-300 w-45 md:w-60 self-center">
                            <img
                                src="rating.webp"
                                alt="Employees"
                                className="w-20 h-20 mx-auto mb-3"
                            />
                            <h4 className="text-4xl text-[#EF7F1A] font-extrabold">4.7</h4>
                            <p className="text-gray-600 text-sm">Customer Ratings</p>
                        </div>

                        {/* Card 4 */}
                        <div className="rounded-md p-10 hover:shadow-lg transition border border-gray-300 w-45 md:w-60 self-center">
                            <img
                                src="happy.webp"
                                alt="Happy Clients"
                                className="w-20 h-20 mx-auto mb-3"
                            />
                            <h4 className="text-4xl text-[#EF7F1A] font-extrabold">6k+</h4>
                            <p className="text-gray-600 text-sm">Happy Customers</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
