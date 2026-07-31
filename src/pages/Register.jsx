import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
  const [status, setStatus] = useState({ type: '', message: '' });

  // 1. Update state when the user types
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Handle the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'info', message: 'Registering...' });

    try {
      // 3. Send the new user data to Spring Boot
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.text();

      if (response.ok) {
        // 4. Success! Show green banner and send to Login page after 2 seconds
        setStatus({ type: 'success', message: 'Registration successful! Redirecting to login...' });
        setTimeout(() => navigate('/login'), 2000); 
      } else {
        // 5. Show error (e.g., "Email is already taken!")
        setStatus({ type: 'error', message: data }); 
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Failed to connect to the server. Is Spring Boot running?' });
    }
  };

  // 6. The UI Layout
  return (
    <div className="max-w-md mx-auto py-12">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">Create Account</h2>
        
        {/* Shows Success (Green) or Error (Red) messages */}
        {status.message && (
          <div className={`mb-4 p-3 rounded text-sm text-center ${
            status.type === 'error' ? 'bg-red-100 text-red-700' : 
            status.type === 'success' ? 'bg-green-100 text-green-700' : 
            'bg-blue-100 text-blue-700'
          }`}>
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" 
              name="fullName" 
              value={formData.fullName} 
              onChange={handleChange} 
              required 
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-600 outline-none transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-600 outline-none transition-all" 
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              required 
              className="w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-600 outline-none transition-all" 
            />
          </div>
          
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors mt-2 shadow-sm">
            Register
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}