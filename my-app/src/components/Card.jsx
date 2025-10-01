import React from "react";
import { FaCheck } from "react-icons/fa";

const products = [
  {
    id: 1,
    image: "/google-ads.webp",
    title: "Google Ads",
    subtitle: "Google Advertising",
    description:
      "Maximize your ad spend with laser-targeted campaigns on Google Ads. We focus on Cost-Per-Acquisition (CPA) to drive qualified leads and sales directly to your business.",
    features: [
      "Laser-targeted Google Ads",
      "Focus on Cost-Per-Acquisition (CPA)",
      "Drive qualified leads & sales",
    ],
  },
  {
    id: 2,
    image: "/smo.webp",
    title: "SMO",
    subtitle: "Social Media Marketing",
    description:
      "Create compelling Meta (Facebook & Instagram) ad campaigns that build brand awareness and generate high-quality leads.",
    features: [
      "Compelling Meta (FB/IG) campaigns",
      "Build brand awareness & generate leads",
      "Maximize Return on Ad Spend (ROAS)",
    ],
  },
  {
    id: 3,
    image: "/seo.webp",
    title: "SEO",
    subtitle: "Search Engine Optimization",
    description:
      "Full-service SEO builds your long-term visibility for high-intent keywords, driving a consistent stream of free, targeted traffic that converts.",
    features: [
      "Dominate organic search results",
      "Target high-intent keywords",
      "Drive consistent, free converting traffic with on-page and off-page strategies.",
    ],
  },
  {
    id: 4,
    image: "/email-marketing.webp",
    title: "Email Marketing",
    subtitle: "Email Marketing & Retargeting",
    description:
      "Targeted email and retargeting campaigns recover lost sales, increase lifetime value, and keep your brand top-of-mind.",
    features: [
      "Re-engage hot prospects & nurture customers",
      "Recover lost sales",
      "Increase customer lifetime value",
    ],
  },
  {
    id: 5,
    image: "/whatsapp.webp",
    title: "WhatsApp Marketing",
    subtitle: "WhatsApp Marketing",
    description:
      "Use WhatsApp for high-conversion campaigns, including personalized promotions, transactional alerts, and customer support.",
    features: [
      "High-conversion direct messaging",
      "Personalized promotions & alerts",
      "Enhance customer support & engagement",
    ],
  },
  {
    id: 6,
    image: "/crm.webp",
    title: "CRM",
    subtitle: "CRM Solutions",
    description:
      "Smart CRM solutions streamline your entire sales funnel, from real-time lead capture to automated assignment, ensuring no opportunity is missed.",
    features: [
      "Real-time lead generation & funnel management",
      "Capture leads via API & auto-assign to teams",
      "Generate real-time reports (Lead, User & Campaign)",
    ],
  },
  {
    id: 7,
    image: "/lms_1.webp",
    title: "LMS",
    subtitle: "Learning Management System",
    description:
      "Simplified LMS provides a centralized system for managing, tracking progress, distributing digital resources, and enhancing internal team capability.",
    features: [
      "Centralized access to digital resources",
      "Streamlined tracking and progress reporting",
      "Flexible, on-demand learning for your team",
    ],
  },
  {
    id: 8,
    image: "/all-in-one.webp",
    title: "All-in-One Package",
    subtitle: "Covers All Services We  Offer",
    description: "Instead of managing separate services, you get a complete powerhouse package that includes every service we offer. ",
    features: [
      "Google Ads, SMM, and SEO",
      "Email and WhatsApp Marketing",
      "In-house CRM and LMS solutions",
      "Streamlined management with one single point of contact.",
    ],
  }
];

export default function CardSection() {
  return (
    <section className="py-10 mt-6 px-5 md:px-20">
      {/* Heading */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 flex justify-center items-center gap-2">
          Our Digital Marketing Services
          <img
            src="icon-product.webp"
            alt="Our Beneficial Products"
            height={40}
            width={40} className="hidden md:block"
          />
        </h2>
        <p className="text-[14px]">We specialize in the channels that deliver direct customers and revenue. Explore our core services designed for maximum impact.</p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-[1300px] mx-auto px-4">
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 justify-items-center">
          {products.map((item) => (
            <div
              key={item.id}
              className="w-full max-w-sm bg-white rounded-md shadow-md overflow-hidden hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image */}
              <div className="w-full h-48">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 px-2">
                  {item.title}
                </h2>

                <div className="inline-block bg-green-100 text-gray-700 py-1 px-2 rounded-md text-xs font-medium">
                  {item.subtitle}
                </div>

                <p className="text-gray-600 text-[13px] mt-3 leading-4">
                  {item.description}
                </p>

                {/* Features */}
                <ul className="mt-4 space-y-2 text-gray-700 text-[13px]">
                  {item.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <FaCheck className="text-green-500 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <button className="mt-4 w-full bg-[#EF7F1A] hover:bg-orange-600 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 shadow">
                  Let’s Connect →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
