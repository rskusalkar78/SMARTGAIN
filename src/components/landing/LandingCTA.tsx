import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LandingCTAProps {
  onGetStarted: () => void;
}

export function LandingCTA({ onGetStarted }: LandingCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="relative py-24 md:py-32 overflow-hidden" ref={ref}>
      <div className="absolute inset-0 landing-mesh opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="container relative z-10 px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="relative max-w-4xl mx-auto text-center rounded-3xl border border-primary/20 bg-card/60 backdrop-blur-xl p-6 sm:p-10 md:p-16 shadow-elevated overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Start your transformation
            </div>

            <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight mb-4 leading-tight">
              Ready to build your{' '}
              <span className="gradient-text">Smart Gain Plan</span>?
            </h2>

            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
              Get personalized calories, macros, and workouts in under a minute — free, no signup required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" onClick={onGetStarted} className="group w-full sm:w-auto">
                Calculate My Plan
                <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto border-border/60"
              >
                See how it works
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              Trusted by beginners and athletes alike · Science-backed · Safety-first
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
