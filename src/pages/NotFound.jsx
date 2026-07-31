import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      
      {/* Big Icon */}
      <div className="bg-blue-50 p-6 rounded-full mb-8 inline-block">
        <FileQuestion className="w-20 h-20 text-blue-600" />
      </div>
      
      <h1 className="text-6xl font-extrabold text-gray-900 mb-4">404</h1>
      <h2 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h2>
      
      <p className="text-lg text-gray-600 max-w-md mx-auto mb-8">
        Oops! The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
      </p>
      
      {/* Back to Home Button */}
      <Link 
        to="/" 
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-colors shadow-md inline-block"
      >
        Return to Home
      </Link>
      
    </div>
  );
}