import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ClipboardList, Calculator, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: ClipboardList,
    step: '01',
    title: 'Enter Your Details',
    description: 'Share your body stats, lifestyle & health goals',
  },
  {
    icon: Calculator,
    step: '02',
    title: 'Get Your AI Plan',
    description: 'Receive a personalized calorie + workout plan powered by smart algorithms',
  },
  {
    icon: TrendingUp,
    step: '03',
    title: 'Track & Evolve',
    description: 'Monitor progress with smart adaptations weekly',
  },
];

export function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-secondary/20 border-y border-border/40" ref={ref}>
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
          className="text-center mb-14 md:mb-16 max-w-2xl mx-auto"
        >
          <p className="section-label mx-auto w-fit">Simple process</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display tracking-tight mb-5 leading-tight">
            How <span className="gradient-text">SmartGain</span> Works
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Three simple steps to your personalized weight gain journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.25, delay: index * 0.15 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-px bg-gradient-to-r from-primary/40 via-primary/20 to-transparent z-0" />
              )}

              <div className="feature-card relative z-10 p-7 md:p-8 text-center h-full">
                <div className="flex items-center justify-center mb-5">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-xs font-bold tracking-wide">
                      {step.step}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold font-display mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
