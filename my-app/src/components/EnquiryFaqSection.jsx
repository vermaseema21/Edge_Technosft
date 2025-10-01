import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function EnquiryFaqSection() {
    const [openIndex, setOpenIndex] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess(false);

        try {
            const response = await fetch("https://api.brevo.com/v3/smtp/email", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "api-key": import.meta.API_KEY
                },
                body: JSON.stringify({
                    sender: {
                        name: "Website Enquiry",
                        email: "support@distanceeducationschool.com"
                    },
                    to: [
                        {
                            email: "abhishek@edgetechnosoft.com",
                            name: "Abhishek Jadon"
                        }
                    ],
                    subject: "New Enquiry from Website",
                    htmlContent: `
  <html>
    <body style="margin: 0; padding: 0; background-color: #f9f9f9; font-family: Arial, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05); padding: 40px;">
              <tr>
                <td align="center">
                  <h2 style="color: #2c3e50; margin-bottom: 20px;">📩 New Website Enquiry</h2>
                </td>
              </tr>
              <tr>
                <td style="color: #34495e; font-size: 16px;">
                  <p><strong>👤 Name:</strong> ${formData.name}</p>
                  <p><strong>📞 Mobile:</strong> ${formData.mobile}</p>
                  <p><strong>📧 Email:</strong> ${formData.email}</p>
                  <p><strong>📝 Message:</strong><br/> ${formData.message}</p>
                </td>
              </tr>
              <tr>
                <td style="padding-top: 30px; font-size: 15px; color: #7f8c8d;">
                  <p>Our counselor will get in touch with the student shortly.</p>
                  <p style="margin-top: 20px;">
                    Regards,<br/>
                    <strong style="color: #2980b9;">DES - Distance Education School</strong>
                  </p>
                </td>
              </tr>
              <tr>
                <td style="padding-top: 40px; font-size: 12px; color: #95a5a6; border-top: 1px solid #ecf0f1;">
                  <p style="margin-top: 20px;">
                    Unit No. 1, 3rd Floor Vardhman Trade Centre,<br/>
                    Nehru Place, New Delhi, India - 110019<br/>
                    <a href="mailto:support@distanceeducationschool.com" style="color: #2980b9;">support@distanceeducationschool.com</a>
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`

                })
            });


            if (response.ok) {
                setSuccess(true);
                setFormData({
                    name: "",
                    mobile: "",
                    email: "",
                    message: "",
                });
            } else {
                console.error("Failed to send email", await response.json());
            }
        } catch (error) {
            console.error("Error sending email", error);
        } finally {
            setLoading(false);
        }
    };

    const faqs = [
        {
            question: "What is EdgeTechnosoft?",
            answer: "EdgeTechnosoft is a digital solutions provider that offers high-ROI marketing services and automation platforms. We combine Google Ads, SEO, social media, and CRM solutions to drive business growth and optimize lead management.",
        },
        {
            question: "What Services Does EdgeTechnosoft Offer?",
            answer: "EdgeTechnosoft offers digital marketing services, including PPC, SEO, and social media campaigns. We also provide CRM solutions, corporate LMS platforms, and automation tools to help businesses optimize operations, drive growth, and maximize revenue.",
        },
        {
            question: "Does EdgeTechnosoft Solutions Support Integration with Other Platforms?",
            answer: "Yes, EdgeTechnosoft solutions seamlessly integrate with platforms like Facebook, Brevo, and Gallabox to enhance your digital marketing and lead generation efforts.",
        },
        {
            question: "How is EdgeTechnosoft Different from Others?",
            answer: "EdgeTechnosoft differentiates itself by offering advanced, proprietary CRM and LMS software, alongside seamless integration with digital marketing platforms. Our tailored solutions drive growth, optimize operations, and maximize ROI efficiently.",
        },
        {
            question: "How Can We Get Started with EdgeTechnosoft?",
            answer: "Getting started with EdgeTechnosoft is easy. Simply contact us through our website or reach out to our team for a consultation. We'll understand your business needs and provide tailored solutions to help you achieve your goals.",
        },
    ];

    return (
        <section className="mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 md:max-w-[1000px] lg:max-w-[1000px] xl:max-w-[1000px] 2xl:max-w-[1250px] mx-10 md:mx-20 items-center">
                {/* Enquiry Form */}
                <div className="bg-white rounded-lg shadow-xl p-6 border border-gray-200 w-full md:w-[340px] mx-auto">
                    <h2 className="text-2xl font-bold text-blue-900 text-center">
                        Enquire Now
                    </h2>
                    <p className="text-gray-600 text-center mb-6">
                        Academic Experts will assist you!
                    </p>
                    <hr className="mb-6" />
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            name="mobile"
                            placeholder="Enter Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <textarea
                            name="message"
                            placeholder="Enter Message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        ></textarea>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-500 text-white font-semibold py-2 rounded-md hover:bg-blue-600 transition"
                        >
                            {loading ? "Sending..." : "Submit"}
                        </button>
                        {success && <p className="text-green-600 text-sm mt-2">Enquiry sent successfully!</p>}
                    </form>
                </div>

                {/* FAQ Section */}
                <div>
                    <h2 className="text-2xl md:text-2xl font-bold mb-8">
                        Frequently Asked Questions (FAQ)
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border-b border-orange-300 pb-4 cursor-pointer"
                                onClick={() => toggleFAQ(index)}
                            >
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-gray-800">
                                        {faq.question}
                                    </h3>
                                    <span className="text-green-600 text-lg">
                                        {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                                    </span>
                                </div>
                                {openIndex === index && (
                                    <p className="text-gray-600 text-sm mt-3">{faq.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
