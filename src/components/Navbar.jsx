import { Link, useNavigate } from 'react-router-dom';
import { Home, Info, Briefcase, Mail } from 'lucide-react';

export default function Navbar() {
    const navigate = useNavigate();

    // Check if a user is currently logged in by looking in the browser's memory
    const loggedInUser = localStorage.getItem('userEmail');

    // Handle the logout process
    const handleLogout = () => {
        localStorage.removeItem('userEmail'); // Delete the saved user
        navigate('/login'); // Send them back to the login page
    };

    return (
        <nav className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">

                {/* Brand / Logo Area */}
                <h1 className="text-2xl font-bold tracking-wider">
                    <Link to="/">SBSC KH</Link>
                </h1>

                {/* Navigation Links */}
                <ul className="flex space-x-6 font-medium">
                    <li>
                        <Link to="/" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                            <Home className="w-4 h-4" /> Home
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                            <Info className="w-4 h-4" /> About
                        </Link>
                    </li>
                    <li>
                        <Link to="/services" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                            <Briefcase className="w-4 h-4" /> Services
                        </Link>
                    </li>
                    <li>
                        <Link to="/contact" className="flex items-center gap-2 hover:text-blue-200 transition-colors">
                            <Mail className="w-4 h-4" /> Contact
                        </Link>
                    </li>
                </ul>

                {/* Dynamic Auth Buttons */}
                <div className="flex items-center gap-4">
                    {loggedInUser ? (
                        // IF LOGGED IN: Show their email and a Logout button
                        <>
                            <span className="text-sm font-medium text-blue-200 hidden md:block">
                                {loggedInUser}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-1 px-4 rounded-lg transition-colors shadow-sm"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        // IF NOT LOGGED IN: Show Log In and Sign Up links
                        <>
                            <Link to="/login" className="text-white hover:text-blue-200 font-medium px-2 py-1">
                                Log In
                            </Link>
                            <Link to="/register" className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-1 px-4 rounded-lg transition-colors shadow-sm">
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
}