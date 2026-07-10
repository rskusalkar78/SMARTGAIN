import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gauge, RefreshCw, AlertTriangle, Moon } from 'lucide-react';

const features = [
  {
    icon: Gauge,
    title: '2026 SmartGain Score',
    description: 'AI-powered plan quality rating in real time',
    accent: 'from-primary/20 to-warning/10',
  },
  {
    icon: RefreshCw,
    title: 'Adaptive AI Engine',
    description: 'Machine learning adjusts weekly based on your progress',
    accent: 'from-accent/20 to-primary/10',
  },
  {
    icon: AlertTriangle,
    title: 'Advanced Safety Alerts',
    description: 'Prevents unhealthy over-gaining with 2026 health protocols',
    accent: 'from-warning/20 to-destructive/10',
  },
  {
    icon: Moon,
    title: 'Lifestyle Intelligence',
    description: 'Sleep, stress, water & recovery optimization',
    accent: 'from-primary/15 to-accent/15',
  },
];

export function WhyDifferent() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden" ref={ref}>
      <div className="absolute inset-0 landing-grid opacity-20 pointer-events-none" />

      <div className="container relative px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
          className="text-center mb-14 md:mb-16 max-w-2xl mx-auto"
        >
          <p className="section-label mx-auto w-fit">Why choose us</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display tracking-tight mb-5 leading-tight">
            Why <span className="gradient-text">SmartGain</span> Is Different
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Built with advanced nutrition science — not outdated calorie counting methods.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.25, delay: index * 0.1 }}
              className="feature-card group p-6 md:p-7 text-left"
            >
              <div
                className={`w-12 h-12 mb-5 rounded-xl bg-gradient-to-br ${feature.accent} flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold font-display mb-2 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
