import { useState } from 'react';

export default function Contact() {
  // 1. Set up state to hold the form data
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // 2. Set up state to show a success message after sending
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 3. This function runs every time the user types a single letter
  const handleChange = (e) => {
    setFormData({
      ...formData,                // Keep all the existing data
      [e.target.name]: e.target.value // Update only the field that changed
    });
  };

  // 4. This function runs when the user clicks "Send Message"
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from refreshing the page
    
    // In a real app, you would send this to a database or email server
    console.log("Form Submitted to server:", formData);
    
    setIsSubmitted(true); // Show our success banner
    setFormData({ name: '', email: '', message: '' }); // Clear the form
    
    // Hide the success banner after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">
          Have a question or want to work together? Send us a message!
        </p>
      </div>

      {/* Success Banner */}
      {isSubmitted && (
        <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg text-center font-medium border border-green-200">
          Thank you! Your message has been sent successfully.
        </div>
      )}

      {/* The Form */}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
        
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name" // This MUST match the state property name
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            placeholder="John Doe"
          />
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            placeholder="john@example.com"
          />
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            placeholder="How can we help you?"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-sm"
        >
          Send Message
        </button>

      </form>
    </div>
  );
}