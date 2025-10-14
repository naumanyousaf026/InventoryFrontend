import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 lg:p-8">
      <div className="flex flex-col lg:flex-row max-w-5xl w-full bg-white rounded-xl shadow-xl overflow-hidden" style={{ maxHeight: '95vh' }}>
        
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-8 bg-white">
          <div className="w-full max-w-sm">
<div className="mt-4 mb-4 lg:mt-10 lg:mb-6">
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 bg-teal-700 rounded-full flex items-center justify-center">
      <span className="text-white font-bold text-base">C</span>
    </div>
    <span className="text-xl font-semibold">DAILY</span>
  </div>
</div>


            <div>
              <h1 className="text-2xl font-semibold mb-5">Create an account</h1>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5">Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-3 py-2 text-sm bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  placeholder="Enter your mail"
                  className="w-full px-3 py-2 text-sm bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 text-sm bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div className="mb-4 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-4 h-4 accent-teal-700 cursor-pointer"
                />
                <label htmlFor="terms" className="text-xs cursor-pointer">
                  I agree to all the Terms & Conditions
                </label>
              </div>

              <button className="w-full py-2 text-sm bg-teal-800 text-white rounded-lg font-medium hover:bg-teal-900 transition mb-4">
                Sign up
              </button>

              <div className="relative mb-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Or</span>
                </div>
              </div>

              <div className="flex gap-3 mb-5">
                <button className="flex-1 py-2 text-sm border border-gray-200 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="font-medium text-sm">Google</span>
                </button>
                <button className="flex-1 py-2 text-sm border border-gray-200 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-medium text-sm">Facebook</span>
                </button>
              </div>

              <div className="text-center text-xs">
                <span className="text-gray-600">Already have an account? </span>
                <a href="#" className="text-teal-700 font-medium hover:underline">Log in</a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Analytics Cards */}
        <div className="hidden lg:flex flex-1 bg-teal-900 p-6 flex-col items-center justify-center relative overflow-hidden">
          {/* Decorative Shapes */}
          <div className="absolute top-12 right-12 w-10 h-10 bg-teal-800 opacity-30 rounded"></div>
          <div className="absolute top-20 right-20 w-6 h-6 bg-teal-800 opacity-20 rounded"></div>
          <div className="absolute top-16 right-32 w-5 h-5 bg-teal-800 opacity-25 rounded"></div>
          <div className="absolute bottom-20 left-12 w-12 h-12 bg-teal-800 opacity-20 rounded"></div>
          <div className="absolute bottom-24 left-24 w-8 h-8 bg-teal-800 opacity-25 rounded"></div>
          <div className="absolute bottom-28 left-36 w-5 h-5 bg-teal-800 opacity-30 rounded"></div>

          {/* Analytics Chart Card */}
          <div className="bg-white rounded-xl p-4 shadow-xl max-w-sm w-full mb-4 relative z-10">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold">Analytics</h2>
              <div className="flex gap-1">
                <button className="px-2 py-0.5 text-xs bg-gray-100 rounded-full">Weekly</button>
                <button className="px-2 py-0.5 text-xs text-gray-600 rounded-full">Monthly</button>
                <button className="px-2 py-0.5 text-xs text-gray-600 rounded-full">Yearly</button>
              </div>
            </div>

            <div className="mb-2 relative h-24">
              <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M 0 60 Q 30 50 60 55 T 120 45 T 180 50 T 240 40 T 300 35" stroke="#94a3b8" strokeWidth="2" fill="url(#gradient1)" />
                <path d="M 0 70 Q 30 65 60 60 T 120 55 T 180 65 T 240 55 T 300 50" stroke="#cbd5e1" strokeWidth="2" fill="none" />
              </svg>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
              </div>
            </div>
          </div>

          {/* Circular Progress Card */}
          <div className="bg-white rounded-xl p-4 shadow-xl max-w-sm w-full mb-4 relative z-10">
            <div className="flex items-center justify-center h-32">
              <div className="relative w-28 h-28">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="10" />
                  <circle 
                    cx="60" cy="60" r="50" 
                    fill="none" 
                    stroke="#0f766e" 
                    strokeWidth="10"
                    strokeDasharray="314"
                    strokeDashoffset="182"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-xs text-gray-600">Total</div>
                  <div className="text-xl font-bold">42%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-center text-white mt-4 relative z-10 px-4">
            <h2 className="text-lg font-semibold mb-1.5">Very simple way you can engage</h2>
            <p className="text-teal-100 text-xs max-w-xs">
              Welcome to (DAILY) Inventory Management System! Efficiently track and manage your inventory with ease.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}