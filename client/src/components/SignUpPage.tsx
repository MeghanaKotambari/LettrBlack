import React from "react";
import { motion } from "framer-motion";
import Logo from "../assets/logo.jpeg"; // <-- replace with your logo path

const SignupPage: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-purple-300/40 relative overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200/20 via-transparent to-purple-300/20 blur-2xl"></div>

        {/* Logo */}
        <div className="flex justify-center mb-6 relative z-10">
          <img
            src={Logo}
            alt="Company Logo"
            className="w-20 h-20 object-contain drop-shadow-[0_0_10px_rgba(168,85,247,0.7)]"
          />
        </div>

        <h2 className="text-3xl font-bold text-center text-purple-600 mb-6 relative z-10">
          Create Your Account
        </h2>

        {/* Form */}
        <form className="space-y-5 relative z-10">
          <div>
            <label className="block text-sm mb-1 text-purple-700">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl bg-purple-50 text-black border border-purple-200 focus:border-purple-500 focus:ring focus:ring-purple-400/40 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-purple-700">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-purple-50 text-black border border-purple-200 focus:border-purple-500 focus:ring focus:ring-purple-400/40 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-purple-700">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl bg-purple-50 text-black border border-purple-200 focus:border-purple-500 focus:ring focus:ring-purple-400/40 outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-purple-400 text-white shadow-lg hover:shadow-purple-400/50 transition"
          >
            Register
          </motion.button>
        </form>

        <p className="mt-6 text-sm text-center text-gray-600 relative z-10">
          Already have an account?{" "}
          <a href="/login" className="text-purple-600 font-medium hover:underline">
            Login
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default SignupPage;
