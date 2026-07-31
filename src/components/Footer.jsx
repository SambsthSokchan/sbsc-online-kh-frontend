export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 border-t border-gray-800 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Brand / Description Area */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <span className="text-xl font-bold text-white tracking-wider">SBSC KH</span>
          <p className="text-sm mt-1 text-gray-400">
            Delivering excellence in online services.
          </p>
        </div>
        
        {/* Copyright Area */}
        <div className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} SBSC Online KH. All rights reserved.
        </div>
        
      </div>
    </footer>
  );
}