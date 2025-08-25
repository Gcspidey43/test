import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do live classes work?",
      answer: "Our live classes are conducted via video conferencing with real-time interaction between teachers and students. You can ask questions, participate in discussions, and get immediate feedback during the session.",
    },
    {
      question: "What if my child misses a class?",
      answer: "No worries! All live classes are automatically recorded and available in your student dashboard within 30 minutes. Your child can watch the recording anytime and catch up on missed content.",
    },
    {
      question: "Can parents track performance?",
      answer: "Yes! Parents receive weekly progress reports via WhatsApp and email, including test scores, attendance, and areas for improvement. You can also access the parent dashboard for real-time updates.",
    },
    {
      question: "What's included in the Free 3-Day Pass?",
      answer: "The free pass gives you complete access to live classes, recorded videos, practice tests, doubt clearing sessions, and progress tracking for 3 full days. No credit card required!",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-gradient">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about StudyWise
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="glass-card rounded-2xl overflow-hidden hover-glow transition-all duration-300 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.01 }}
              data-testid={`faq-item-${index}`}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-50/10 via-transparent to-emerald-100/5 rounded-2xl"></div>
              <motion.button
                className="relative z-10 w-full p-6 text-left flex justify-between items-center font-semibold text-lg"
                onClick={() => toggleFAQ(index)}
                whileHover={{ backgroundColor: "rgba(34, 197, 94, 0.05)" }}
                transition={{ duration: 0.15 }}
                data-testid={`faq-toggle-${index}`}
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.2, ease: "easeInOut" }}
                >
                  <motion.div
                    initial={false}
                    animate={{ 
                      rotate: openIndex === index ? 45 : 0,
                      scale: openIndex === index ? 1.1 : 1 
                    }}
                    transition={{ duration: 0.15, ease: "easeInOut" }}
                  >
                    <Plus className="text-emerald-500" size={20} />
                  </motion.div>
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, y: -10 }}
                    animate={{ height: "auto", opacity: 1, y: 0 }}
                    exit={{ height: 0, opacity: 0, y: -10 }}
                    transition={{ 
                      duration: 0.25, 
                      ease: [0.4, 0, 0.2, 1],
                      opacity: { duration: 0.2 }
                    }}
                    className="overflow-hidden relative z-10"
                  >
                    <motion.div 
                      className="px-6 pb-6 text-gray-600 leading-relaxed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.15, delay: 0.05 }}
                    >
                      <p className="text-lg">{faq.answer}</p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;