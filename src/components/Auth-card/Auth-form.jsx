import React, { useState } from 'react';
import Login from './Login';
import Signup from './Signup';



export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div
      className="min-h-screen flex items-center justify-center font-quicksand bg-cover bg-center"
      // style={{
      //   backgroundImage: `url('https://images.unsplash.com/photo-1557682250-33bd709cbe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')`,
      // }}
    >
      <div className="relative w-[900px] h-[550px] bg-white/90 backdrop-blur-md shadow-2xl rounded-md flex overflow-hidden">

        {/* Left Side Panel with modern teal-blue gradient */}
        <div className="w-1/2 bg-gradient-to-br from-cyan-500 to-teal-500 text-white flex flex-col justify-center items-center p-10 transition-all duration-700 ease-in-out">
          {isSignUp ? (
            <>
              <h2 className="text-3xl font-bold mb-2 drop-shadow">Welcome Back!</h2>
              <p className="mb-6 text-sm text-center drop-shadow">
                To keep connected with us please<br />
                login with your personal info
              </p>
              <button
                className="px-6 py-2 bg-white text-teal-600 font-semibold rounded-full hover:bg-teal-100 transition shadow"
                onClick={() => setIsSignUp(false)}
              >
                Login
              </button>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-bold mb-2 drop-shadow">New Here?</h2>
              <p className="mb-6 text-sm text-center drop-shadow">
                Enter your personal details<br />
                to create your account
              </p>
              <button
                className="px-6 py-2 bg-white text-teal-600 font-semibold rounded-full hover:bg-teal-100 transition shadow"
                onClick={() => setIsSignUp(true)}
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Right Form Panel */}
        <div className="w-1/2 bg-white flex justify-center items-center px-10 transition-all duration-700 ease-in-out animate-fadeIn">
          <div className="w-full">
            {isSignUp ? <Signup /> : <Login />}
          </div>
        </div>
      </div>
    </div>
  );
}
