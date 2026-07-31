import { Link } from 'react-router-dom';
import { 
  MonitorSmartphone, 
  Cloud, 
  Headset, 
  Code, 
  ShieldCheck, 
  LineChart,
  CheckCircle2 
} from 'lucide-react';

export default function Services() {
  // Detailed service data with features
  const detailedServices = [
    {
      title: "IT Consulting",
      description: "We align your technology with your business goals, offering strategic planning and digital transformation roadmaps.",
      icon: <MonitorSmartphone className="w-8 h-8 text-blue-600" />,
      features: ["Infrastructure Assessment", "Digital Transformation", "Cost Optimization"]
    },
    {
      title: "Cloud Solutions",
      description: "Seamless migration and management of your data in the cloud, ensuring 99.9% uptime and global accessibility.",
      icon: <Cloud className="w-8 h-8 text-blue-600" />,
      features: ["AWS & Azure Migration", "Cloud Security", "Automated Backups"]
    },
    {
      title: "24/7 Technical Support",
      description: "Our dedicated helpdesk is always available to resolve your technical issues instantly, keeping your team productive.",
      icon: <Headset className="w-8 h-8 text-blue-600" />,
      features: ["Remote Troubleshooting", "Hardware Support", "Network Monitoring"]
    },
    {
      title: "Custom Software",
      description: "Tailor-made web and mobile applications designed specifically for your unique business workflows.",
      icon: <Code className="w-8 h-8 text-blue-600" />,
      features: ["Web Applications", "Mobile App Development", "API Integrations"]
    },
    {
      title: "Cybersecurity",
      description: "Protect your sensitive data from modern threats with enterprise-grade security protocols and continuous monitoring.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      features: ["Penetration Testing", "Threat Detection", "Compliance Audits"]
    },
    {
      title: "Data Analytics",
      description: "Turn your raw business data into actionable insights with custom dashboards and reporting tools.",
      icon: <LineChart className="w-8 h-8 text-blue-600" />,
      features: ["Business Intelligence", "Custom Dashboards", "Predictive Modeling"]
    }
  ];

  return (
    <div className="py-8">
      
      {/* PAGE HEADER */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Our Services</h1>
        <p className="text-lg text-gray-600">
          Comprehensive digital solutions to help your business scale, secure its data, and streamline everyday operations.
        </p>
      </div>

      {/* SERVICES GRID (2 Columns on Desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {detailedServices.map((service, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{service.title}</h2>
            </div>
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              {service.description}
            </p>

            {/* Feature List inside the card */}
            <ul className="space-y-3">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* CALL TO ACTION BANNER */}
      <div className="bg-blue-600 rounded-3xl p-10 text-center text-white shadow-lg relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-blue-500 opacity-50 blur-2xl"></div>
        
        <div className="relative z-10">
          <h3 className="text-3xl font-bold mb-4">Need a custom solution?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Every business is unique. Reach out to our team today to get a personalized quote tailored to your specific requirements.
          </p>
          <Link 
            to="/contact" 
            className="inline-block bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-50 transition-colors shadow-md"
          >
            Get a Free Consultation
          </Link>
        </div>
      </div>

    </div>
  );
}