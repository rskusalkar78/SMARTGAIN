import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Dumbbell,
  Shield,
  ShieldCheck,
  Users,
  Flame,
  Target,
  TrendingUp,
  Activity,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

interface HeroProps {
  onGetStarted: () => void;
}

const cyclingTexts = [
  "2026's Most Advanced Calorie Intelligence",
  'AI-Powered Workout Planning',
  'Evidence-Based Weight Gain Science',
];

const sciencePrinciples = [
  {
    title: 'Energy Surplus Rule',
    value: '7700',
    unit: 'kcal/kg',
    explanation: 'The energy needed to gain 1kg of body weight',
    icon: Flame,
  },
  {
    title: 'Protein Synthesis',
    value: '1.8g',
    unit: '/kg',
    explanation: 'Optimal protein intake per kg of body weight',
    icon: Target,
  },
  {
    title: 'Safe Gain Rate',
    value: '0.5kg',
    unit: '/week',
    explanation: 'Maximum healthy weight gain per week',
    icon: TrendingUp,
  },
];

const previewStats = [
  { label: 'Daily Calories', value: '2,840', unit: 'kcal', color: 'text-primary' },
  { label: 'Protein Target', value: '142', unit: 'g', color: 'text-accent' },
  { label: 'Weekly Gain', value: '0.4', unit: 'kg', color: 'text-warning' },
];

export function Hero({ onGetStarted }: HeroProps) {
  const { isPro } = useAuth();
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % cyclingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToScience = () => {
    const scienceSection = document.getElementById('science-principles');
    scienceSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Background layers */}
      <div className="absolute inset-0 landing-mesh" />
      <div className="absolute inset-0 landing-grid opacity-40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-radial from-primary/10 via-transparent to-transparent blur-2xl pointer-events-none" />

      {/* Navbar */}
      <header className="relative z-20 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="container flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/15 border border-primary/25">
              <Dumbbell className="w-4 h-4 text-primary" />
            </div>
            <span className="text-lg font-bold font-display tracking-tight text-foreground">SmartGain</span>
          </div>
          <div className="flex items-center gap-3">
            {!isPro && (
              <Link to="/pricing">
                <Button variant="ghost" size="sm" className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Upgrade
                </Button>
              </Link>
            )}
            <ThemeToggle />
            <Button variant="hero" size="sm" onClick={onGetStarted} className="hidden sm:inline-flex">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container relative z-10 px-4 pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left: Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-secondary/80 border border-border/60 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-secondary-foreground">
                Latest 2026 nutrition science & research
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-display tracking-tight mb-5 leading-[1.08] text-foreground"
            >
              Gain Weight{' '}
              <span className="gradient-text">Intelligently</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.15 }}
              className="h-7 sm:h-8 mb-5 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTextIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-base sm:text-lg lg:text-xl text-primary font-semibold"
                >
                  {cyclingTexts[currentTextIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-3 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Calculate your personalized daily calories, macros, and workout plans using
              advanced nutrition algorithms — not outdated formulas.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="text-sm text-muted-foreground/80 mb-8 font-medium"
            >
              Your body data. Your lifestyle. A smarter gain plan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 mb-4"
            >
              <Button variant="hero" size="xl" onClick={onGetStarted} className="group w-full sm:w-auto">
                Calculate My Smart Gain Plan
                <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={handleScrollToScience}
                className="w-full sm:w-auto"
              >
                Learn the science
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.32 }}
              className="text-sm text-muted-foreground mb-8"
            >
              Takes less than 60 seconds · No signup required
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 px-5 py-4 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm max-w-xl mx-auto lg:mx-0"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4 text-primary shrink-0" />
                <span>Designed for beginners</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-primary shrink-0" />
                <span>No supplements required</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                <span>Safety-first calculations</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Preview card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative max-w-md mx-auto lg:max-w-none w-full"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-transparent to-accent/10 rounded-3xl blur-2xl opacity-60" />

            <div className="relative rounded-3xl border border-border/60 bg-card/80 backdrop-blur-xl p-5 sm:p-8 shadow-elevated">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                    Your Smart Plan
                  </p>
                  <p className="text-lg font-bold font-display text-foreground">Weekly Overview</p>
                </div>
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-accent/15">
                  <Activity className="w-5 h-5 text-accent" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
                {previewStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-secondary/50 border border-border/40 p-2 sm:p-3 text-center"
                  >
                    <p className={`text-xl sm:text-2xl font-bold font-display ${stat.color}`}>
                      {stat.value}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wide mt-0.5">
                      {stat.unit}
                    </p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground/70 mt-1 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Plan Quality Score</span>
                  <span className="font-semibold text-accent">94 / 100</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-primary to-accent" />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-card"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">12,000+</span> plans generated
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Science principles */}
        <motion.div
          id="science-principles"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mt-20 md:mt-28 max-w-5xl mx-auto"
        >
          <div className="text-center mb-10">
            <p className="section-label mx-auto w-fit">Evidence-based</p>
            <h2 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-foreground">
              Built on proven nutrition science
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {sciencePrinciples.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.45 + index * 0.1 }}
                className="feature-card group p-6 md:p-7"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary/10 group-hover:bg-primary/15 transition-colors">
                    <principle.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-medium">
                  {principle.title}
                </p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl md:text-4xl font-bold font-display gradient-text">
                    {principle.value}
                  </span>
                  <span className="text-base text-muted-foreground font-medium">
                    {principle.unit}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle.explanation}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
