import { motion } from "framer-motion";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmad Khan",
      role: "Class 9 Student",
      avatar: "AK",
      text: "My grades improved from C to A+ in just 3 months. The live classes are amazing and teachers are very supportive.",
      rating: 5,
    },
    {
      name: "Sarah Fatima",
      role: "Parent",
      avatar: "SF",
      text: "As a parent, I love getting regular updates about my child's progress. The platform is very user-friendly.",
      rating: 5,
    },
    {
      name: "Muneeb Ali",
      role: "Class 10 Student",
      avatar: "MA",
      text: "The doubt clearing sessions are incredibly helpful. I can ask questions anytime and get quick responses.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-gradient">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-600">
            Real stories from real students and parents
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-3xl p-8 space-y-6 hover-glow relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.05,
                rotateY: 3,
              }}
              data-testid={`testimonial-${index}`}
            >
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/20 via-transparent to-emerald-100/10 rounded-3xl"></div>
              
              <motion.div
                className="absolute -top-2 -right-2 w-16 h-16 bg-gradient-to-br from-emerald-400/10 to-emerald-600/5 rounded-full blur-xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              />

              <div className="relative z-10 space-y-6">
                {/* Rating Stars */}
                <div className="flex text-emerald-500 space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.1 }}
                    >
                      <Star size={18} fill="currentColor" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <div className="relative">
                  <div className="absolute -top-2 -left-2 text-6xl text-emerald-200 opacity-50 font-serif leading-none">"</div>
                  <p className="text-gray-700 leading-relaxed text-lg italic relative z-10 pl-6">
                    {testimonial.text}
                  </p>
                </div>

                {/* User Info */}
                <div className="flex items-center space-x-4 pt-4">
                  <motion.div 
                    className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg"
                    whileHover={{
                      boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)",
                      scale: 1.1,
                    }}
                  >
                    <span className="text-white font-bold text-lg">{testimonial.avatar}</span>
                  </motion.div>
                  <div>
                    <p className="font-montserrat font-bold text-gray-800 text-lg">{testimonial.name}</p>
                    <p className="text-emerald-600 font-medium">{testimonial.role}</p>
                  </div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute bottom-4 right-4 w-2 h-2 bg-emerald-400 rounded-full opacity-60"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.3,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;