import React from 'react';
import { useNavigate } from 'react-router-dom';

const AuthGateway = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-48 -left-48 w-96 h-96 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-48 -right-48 w-96 h-96 bg-yellow-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-48 left-48 w-96 h-96 bg-pink-500/30 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content container */}
      <div className="relative w-full max-w-lg mx-auto">
        <div className="relative bg-white/10 backdrop-filter backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          {/* Back button */}
          <button
            onClick={() => navigate('/')}
            className="group absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 hover:cursor-pointer"
          >
            <svg
              className="w-4 h-4 text-white transition-transform group-hover:-translate-x-1"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="text-white text-sm font-medium">Back</span>
          </button>

          {/* Grid overlay */}
          <div 
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px'
            }}
          ></div>

          {/* Content */}
          <div className="relative z-10 pt-8">
            <h2 className="text-4xl font-bold text-white text-center mb-4 tracking-tight">
              Welcome to ChatRoom
            </h2>
            <p className="text-white/80 text-center mb-12 text-lg">
              Connect, chat, and collaborate in real-time with end-to-end encryption.
            </p>

            <div className="space-y-4">
              <button
                onClick={() => navigate('/login')}
                className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center space-x-2 font-medium text-lg shadow-md  hover:cursor-pointer"
              >
                Login
              </button>

              <button
                onClick={() => navigate('/register')}
                className="w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center space-x-2 font-medium text-lg shadow-md hover:cursor-pointer"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default AuthGateway;
