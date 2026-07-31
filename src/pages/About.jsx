import { Target, Users, Award, TrendingUp, Shield, Zap } from 'lucide-react';

export default function About() {
  // Company statistics data
  const stats = [
    { label: "Years of Experience", value: "10+", icon: <Award className="w-6 h-6 text-blue-600" /> },
    { label: "Active Clients", value: "500+", icon: <Users className="w-6 h-6 text-blue-600" /> },
    { label: "Projects Delivered", value: "1,200+", icon: <TrendingUp className="w-6 h-6 text-blue-600" /> },
  ];

  // Core values data
  const values = [
    {
      title: "Client-Centric",
      description: "We measure our success entirely by the success and growth of our clients.",
      icon: <Target className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Uncompromising Security",
      description: "In a digital world, data protection is our highest priority in every project we build.",
      icon: <Shield className="w-8 h-8 text-blue-600" />
    },
    {
      title: "Agile & Fast",
      description: "We adapt quickly to changing technologies to deliver rapid, future-proof solutions.",
      icon: <Zap className="w-8 h-8 text-blue-600" />
    }
  ];

  return (
    <div className="py-8">
      
      {/* 1. PAGE HEADER & MISSION */}
      <div className="text-center mb-16 max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About SBSC KH</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          We are a dedicated team of technologists, strategists, and problem-solvers on a mission to empower businesses through innovative digital solutions.
        </p>
      </div>

      {/* 2. STATS SECTION (2 Columns: Text + Stat Boxes) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
        
        {/* Left Side: Story */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            Founded with a vision to bridge the gap between complex technology and everyday business needs, SBSC KH has grown into a trusted partner for enterprises nationwide.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Whether you need a complete cloud migration, a custom web portal, or round-the-clock IT support, our team brings the expertise required to take your operations to the next level.
          </p>
        </div>

        {/* Right Side: Stats Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
          {stats.map((stat, index) => (
            <div key={index} className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col items-center text-center">
              <div className="bg-white p-3 rounded-full shadow-sm mb-3">
                {stat.icon}
              </div>
              <span className="text-3xl font-extrabold text-gray-900 mb-1">{stat.value}</span>
              <span className="text-sm font-semibold text-gray-600">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. CORE VALUES SECTION */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Core Values</h2>
        <p className="text-gray-600">The principles that guide everything we do.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {values.map((value, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center hover:-translate-y-1 transition-transform duration-300">
            <div className="inline-block bg-blue-50 p-4 rounded-full mb-6">
              {value.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
            <p className="text-gray-600 leading-relaxed">
              {value.description}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}