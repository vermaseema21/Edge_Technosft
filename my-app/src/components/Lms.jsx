import React, { useEffect, useState } from "react";

const Lms = () => {
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [bgImage, setBgImage] = useState("/front.webp");

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 768) {
                setBgImage("/mobile.webp");
            } else {
                setBgImage("/front.webp");
            }
        };

        handleResize(); // set initial value
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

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

    return (
        <section
            className="relative bg-cover bg-center bg-no-repeat py-6"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            <div className="relative max-w-[350px] md:max-w-[1100px] lg:max-w-[1100px] xl:max-w-[1100px] 2xl:max-w-[1100px] mx-auto flex flex-col md:flex-row justify-between items-center mt-4">
                {/* Left Content */}
                <div className="max-w-md text-center md:text-left">
                    <p className="text-[#EF7F1A] mb-2 uppercase tracking-wide text-[12px] md:text-[14px]">
                        India’s Leading Digital Marketing Agency!
                    </p>
                    <h1 className="text-[27px] xl:text-4xl text-gray-800 leading-8 md:leading-10">
                        <span className="text-[#FF6B00] font-extrabold">We Nurture Every Lead </span><br/>
                        <span className="font-extrabold">from Click to Customer</span>
                    </h1>
                    <p className="text-balance font-normal mt-2 text-center md:text-left text-sm md:text-[14px] px-2.5 lg:px-0 leading-5">
                        EdgeTechnosoft is a premier digital marketing agency. We master Google Ads, SEO, and social media marketing to deliver measurable ROI, ensuring you only pay for strategies that drive real business growth.
                    </p>
                    {/* Features */}
                    <div className="space-x-2.5 mt-4 md:px-2 lg:px-0 text-start max-w-110">
                        <div className="grid grid-cols-2 gap-2">
                            <div className="border border-[#FF6B00] w-full rounded-lg text-start text-[12px] font-medium text-gray-700 shadow-md flex items-center justify-start space-x-1 p-1 md:p-2">
                                <span>
                                    <img src="icon_01.webp" alt="Increased" height={50} width={50} />
                                </span>
                                <span className="text-[11px] md:text-md"> <b>Increased ROAS by  </b>200% for 100+ Brand</span>
                            </div>
                            <div className="border border-[#FF6B00] w-full rounded-lg text-[12px] font-medium text-gray-700 shadow-md flex items-center justify-start space-x-1 px-1 py-2 md:px-2 py-2">
                                <span>
                                    <img src="icon_2.webp" alt="Increased" height={50} width={50} />
                                </span>
                                <span className="text-[11px] md:text-md"><b>10+ Years Expertise </b> in Digital Solutions</span>
                            </div>
                        </div>
                        <button className="bg-[#009846] hover:bg-green-800 text-white text-start flex items-center justify-start rounded-full mt-7 shadow-md transition duration-200 cursor-pointer px-4 py-3 max-w-full lg:px-10 text-[15px]">
                            Get FREE Audit Today!
                        </button>
                    </div>
                </div>
                {/* Right Form */}
                <div className="w-full md:w-[340px] bg-white shadow-lg rounded-2xl p-6 mt-60 md:mt-0">
                    <h2 className="text-2xl font-bold text-blue-900 text-center">
                        Enquire Now
                    </h2>
                    <p className="text-gray-600 text-center mb-3">
                        Our Experts will assist you!
                    </p>
                    <hr className="mb-3" />
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            name="mobile"
                            placeholder="Enter Mobile Number"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                           <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                           <input
                            type="email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {/* <textarea
                            name="message"
                            placeholder="Enter Message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full border border-gray-300 rounded-md px-4 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        ></textarea> */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-500 text-white font-semibold py-1 rounded-md hover:bg-blue-600 transition"
                        >
                            {loading ? "Sending..." : "Submit"}
                        </button>
                        {success && <p className="text-green-600 text-sm mt-2 text-center">Enquiry sent successfully!</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Lms;
