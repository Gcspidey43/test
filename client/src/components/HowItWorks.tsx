import { motion } from "framer-motion";
import { UserPlus, PlayCircle, BarChart } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: "Sign up & Get Free Pass",
      description: "Create your account and enjoy 3 days of unlimited access to all features.",
      delay: 0,
    },
    {
      icon: PlayCircle,
      title: "Join Live & Recorded Classes",
      description: "Attend interactive live sessions or catch up with recorded classes at your own pace.",
      delay: 0.5,
    },
    {
      icon: BarChart,
      title: "Track Progress with Reports",
      description: "Monitor your learning journey with detailed progress reports and performance analytics.",
      delay: 1,
    },
  ];

  return (
    <section id="how-it-works" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-montserrat font-bold text-4xl md:text-5xl mb-4 text-gradient">
            How It Works
          </h2>
          <p className="text-xl text-gray-600">
            Get started in just 3 simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection Line */}
          <motion.div
            className="hidden md:block absolute top-24 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-emerald-500/30 via-emerald-500 to-emerald-500/30"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 1 }}
          />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center space-y-4 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: step.delay }}
              data-testid={`step-${index + 1}`}
            >
              <motion.div
                className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto relative z-10"
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(34, 197, 94, 0.3)",
                    "0 0 30px rgba(34, 197, 94, 0.6)",
                    "0 0 20px rgba(34, 197, 94, 0.3)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: step.delay,
                }}
              >
                <step.icon className="text-white text-2xl" size={32} />
              </motion.div>
              <h3 className="font-montserrat font-bold text-2xl">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
