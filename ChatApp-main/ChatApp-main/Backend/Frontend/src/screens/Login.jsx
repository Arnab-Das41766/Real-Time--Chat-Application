import React, { useState,useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../config/axios';
import { UserContext } from '../context/user.context';

const Login = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);

  const { setUser } = useContext(UserContext)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    axios.post('/users/login',{
      email: formData.email,
      password: formData.password
    })
    .then((res)=>{
      // console.log(res)
      localStorage.setItem('accessToken', res.data.data.accessToken); 
      
      // console.log(localStorage.getItem('accessToken'));

      // Updated key to 'accessToken'
      setUser(res.data.data.user)
      // console.log(res.data.data.user)
      navigate('/chathome');
    })
    .catch((err)=>{
      console.error(err.response.data)
      alert("Invalid credentials")
    })
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 to-pink-300 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-48 -left-48 w-96 h-96 bg-yellow-200/40 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-48 -right-48 w-96 h-96 bg-pink-200/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-48 left-48 w-96 h-96 bg-teal-200/40 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Main content container */}
      <div className="relative w-full max-w-md mx-auto">
        <div className="relative bg-gradient-to-r from-yellow-200/80 via-pink-400/80 to-teal-400/80 backdrop-blur-lg rounded-2xl p-8 shadow-2xl">
          {/* Back button */}
          <button
            onClick={() => navigate('/auth')}
            className="group absolute top-4 left-4 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all duration-300"
          >
            <svg
              className="w-4 h-4 text-gray-800 transition-transform group-hover:-translate-x-1 hover:cursor-pointer"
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
            <span className="text-gray-800 text-sm font-medium">Back</span>
          </button>

          <div className="mt-8">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">Login</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-gray-800 font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/30 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/50 transition-all duration-300"
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-800 font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/30 text-gray-800 placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/50 transition-all duration-300 pr-12"
                    required
                    placeholder="Enter your password"
                  />
                  <button 
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-800 transition-colors hover:cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 bg-gradient-to-r from-pink-500 to-teal-500 hover:from-pink-600 hover:to-teal-600 text-white rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg font-medium text-lg shadow-md hover:cursor-pointer"
              >
                Login
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-700">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-blue-950 hover:text-blue-800 font-medium transition-colors duration-300 hover:cursor-pointer"
                >
                  Register here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default Login;
