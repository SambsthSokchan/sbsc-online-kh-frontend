import { Link } from 'react-router-dom';
import { MonitorSmartphone, Cloud, Headset } from 'lucide-react';

export default function Home() {
  // We added the 'icon' property directly into this array
  const services = [
    {
      title: "IT Consulting",
      description: "Expert guidance to elevate your technology infrastructure and business strategy.",
      icon: <MonitorSmartphone className="w-10 h-10 text-blue-600" />
    },
    {
      title: "Cloud Solutions",
      description: "Secure and scalable cloud hosting to keep your business running smoothly 24/7.",
      icon: <Cloud className="w-10 h-10 text-indigo-600" />
    },
    {
      title: "Technical Support",
      description: "Round-the-clock technical assistance to ensure you never face unexpected downtime.",
      icon: <Headset className="w-10 h-10 text-sky-500" />
    }
  ];

  return (
    <div className="flex flex-col gap-16 pb-12">
      
      {/* 1. HERO SECTION */}
      <section className="text-center py-16 md:py-24 px-4 bg-white rounded-2xl shadow-sm border border-gray-200 mt-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
          Welcome to <span className="text-blue-600">SBSC KH</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
          Your trusted partner for online services and digital solutions. We build scalable tools to help your business grow faster and smarter.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/services" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors shadow-md">
            Explore Services
          </Link>
          <Link to="/contact" className="bg-white hover:bg-gray-50 text-blue-600 border border-gray-200 font-semibold py-3 px-8 rounded-lg transition-colors shadow-sm">
            Contact Us
          </Link>
        </div>
      </section>

      {/* 2. SERVICE CARDS SECTION */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">What We Offer</h2>
          <p className="text-gray-600 mt-2 text-lg">Tailored solutions for your digital needs.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              
              {/* We replaced the colored line with the icon wrapped in a soft gray box */}
              <div className="mb-6 bg-gray-50 inline-block p-4 rounded-xl border border-gray-100">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
          
        </div>
      </section>
      
    </div>
  );
}