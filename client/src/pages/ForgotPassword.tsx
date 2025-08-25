import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowLeft, Mail } from "lucide-react";
import logoImage from "@assets/20250821_061735_0000_1755739062040.png";

const ForgotPassword = () => {
  const [formData, setFormData] = useState({
    email: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Forgot password form submitted:", formData);
    // Simulate API call
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 gradient-mesh"></div>
      
      {/* Floating Elements */}
      <motion.div
        className="absolute top-32 right-24 w-28 h-28 floating-orb"
        animate={{
          y: [0, -35, 0],
          x: [0, -20, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
        }}
      />
      
      <motion.div
        className="absolute bottom-24 left-32 w-20 h-20 floating-orb"
        animate={{
          y: [0, -20, 0],
          x: [0, 25, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          delay: 1,
        }}
      />

      <div className="w-full max-w-md px-6">
        {/* Back Button */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/signin">
            <motion.button
              className="flex items-center space-x-2 text-gray-600 hover:text-emerald-500 transition-colors"
              whileHover={{ x: -5 }}
              data-testid="button-back-signin"
            >
              <ArrowLeft size={20} />
              <span>Back to Sign In</span>
            </motion.button>
          </Link>
        </motion.div>

        {/* Forgot Password Form */}
        <motion.div
          className="glass-card rounded-3xl p-8 relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 via-transparent to-emerald-100/10 rounded-3xl"></div>
          
          {/* Animated Background Elements */}
          <motion.div
            className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-400/15 to-transparent rounded-full blur-xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          />
          
          {/* Header */}
          <div className="relative z-10 text-center mb-8">
            <motion.div
              className="flex items-center justify-center space-x-3 mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                <img 
                  src={logoImage} 
                  alt="StudyWise Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-montserrat font-bold text-3xl text-gradient">StudyWise</span>
            </motion.div>
            
            <motion.h1
              className="font-montserrat font-bold text-3xl text-gray-800 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {isSubmitted ? "Check Your Email" : "Forgot Password?"}
            </motion.h1>
            
            <motion.p
              className="text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {isSubmitted 
                ? "We've sent password reset instructions to your email." 
                : "Enter your email address and we'll send you a link to reset your password."}
            </motion.p>
          </div>

          {/* Form */}
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-white/50 backdrop-blur-sm border border-white/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    required
                    data-testid="input-email"
                  />
                </div>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-montserrat font-bold text-lg hover-glow transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-testid="button-reset-password"
              >
                Send Reset Link
              </motion.button>

              {/* Sign In Link */}
              <motion.div
                className="text-center pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <p className="text-gray-600">
                  Remember your password?{" "}
                  <Link href="/signin">
                    <span className="text-emerald-500 hover:text-emerald-600 font-medium cursor-pointer transition-colors" data-testid="link-sign-in">
                      Sign In
                    </span>
                  </Link>
                </p>
              </motion.div>
            </form>
          ) : (
            /* Success Message */
            <motion.div
              className="relative z-10 text-center space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              
              <p className="text-gray-600">
                Didn't receive the email?{" "}
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-emerald-500 hover:text-emerald-600 font-medium cursor-pointer transition-colors"
                  data-testid="button-resend-email"
                >
                  Resend Email
                </button>
              </p>
              
              <Link href="/signin">
                <motion.button
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white py-4 rounded-xl font-montserrat font-bold text-lg hover-glow transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-testid="button-back-to-signin"
                >
                  Back to Sign In
                </motion.button>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ForgotPassword;