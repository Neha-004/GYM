'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Flame, Zap, Dumbbell, Target } from 'lucide-react';

const programs = [
  {
    icon: Flame,
    title: 'Weight Loss',
    description: 'Burn fat and achieve your ideal body composition with customized cardio and nutrition plans.',
    gradient: 'from-orange-500 to-red-600',
    glowColor: 'orange-500',
  },
  {
    icon: Zap,
    title: 'Muscle Gain',
    description: 'Build lean muscle mass with progressive overload training and protein-optimized meal plans.',
    gradient: 'from-blue-500 to-cyan-600',
    glowColor: 'blue-500',
  },
  {
    icon: Dumbbell,
    title: 'Strength & Conditioning',
    description: 'Increase your power, endurance, and athletic performance with targeted strength programs.',
    gradient: 'from-green-500 to-emerald-600',
    glowColor: 'green-500',
  },
  {
    icon: Target,
    title: 'Personal Training',
    description: 'One-on-one coaching tailored to your specific goals, fitness level, and lifestyle needs.',
    gradient: 'from-pink-500 to-rose-600',
    glowColor: 'pink-500',
  },
];

const ProgramCard = ({ program, index }: { program: typeof programs[0]; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl"
        style={{
          background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
        }}
      />

      <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300">
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${program.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-${program.glowColor}/50 transition-all duration-300`}>
          <program.icon className="w-8 h-8 text-white" />
        </div>

        <h3 className="text-2xl font-bold text-white mb-4">{program.title}</h3>
        <p className="text-gray-400 leading-relaxed mb-6">{program.description}</p>

        <motion.button
          whileHover={{ x: 5 }}
          className="flex items-center gap-2 text-white font-semibold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-red-500 group-hover:to-pink-500 group-hover:bg-clip-text transition-all"
        >
          Learn More
          <span className="text-lg">→</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

const Programs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="programs" className="relative py-32 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 via-black to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-full mb-4"
          >
            <span className="text-red-400 font-semibold text-sm">Our Programs</span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 bg-clip-text text-transparent">
              Fitness Journey
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Discover the perfect program tailored to your goals and transform your body with expert guidance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <ProgramCard key={program.title} program={program} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
