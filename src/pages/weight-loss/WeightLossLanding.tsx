// SmartGain Frontend - Weight Loss Landing Page
// Premium landing page dedicated to fat loss and calorie deficit transformation

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Flame, Activity, ArrowRight, ShieldCheck, Zap, Award, Sparkles, CheckCircle2,
  TrendingDown, HeartPulse, Utensils, Dumbbell, Clock, ChevronDown, ChevronUp,
  LineChart, Star, Users, Target, HelpCircle, Coffee
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import Footer from '@/components/landing/Footer';

export const WeightLossLanding: React.FC = () => {
  // BMI Quick Preview Calculator state
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(85);
  const [targetWeight, setTargetWeight] = useState<number>(72);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  const heightM = height / 100;
  const bmi = heightM > 0 ? (weight / (heightM * heightM)).toFixed(1) : '0';
  const weightToLose = Math.max(0, weight - targetWeight);
  const estWeeks = Math.ceil(weightToLose / 0.6); // ~0.6kg/week safe loss

  const getBmiCategory = (bmiVal: number) => {
    if (bmiVal < 18.5) return { label: 'Underweight', color: 'text-amber-400' };
    if (bmiVal < 25) return { label: 'Normal Weight', color: 'text-emerald-400' };
    if (bmiVal < 30) return { label: 'Overweight', color: 'text-teal-400' };
    return { label: 'Obese Zone', color: 'text-rose-400' };
  };

  const bmiInfo = getBmiCategory(parseFloat(bmi));

  const stats = [
    { value: '45,000+', label: 'Kg Total Weight Lost', icon: TrendingDown },
    { value: '98.4%', label: 'Calorie Accuracy', icon: Target },
    { value: '12,500+', label: 'Active Transformers', icon: Users },
    { value: '4.9 / 5', label: 'User Rating', icon: Star },
  ];

  const benefits = [
    {
      title: 'Scientific Calorie Deficit',
      description: 'Smart adaptive algorithm that calculates your exact BMR and TDEE to create a safe, sustainable 300-750 kcal daily deficit without starvation.',
      icon: Activity,
      gradient: 'from-teal-500/20 to-cyan-500/20 text-teal-400',
    },
    {
      title: 'HIIT & Fat-Burn Workouts',
      description: 'Customized workout routines tailored for Home or Gym, designed specifically to preserve lean muscle while accelerating fat oxidation.',
      icon: Dumbbell,
      gradient: 'from-cyan-500/20 to-blue-500/20 text-cyan-400',
    },
    {
      title: 'Macro & Fiber Balancer',
      description: 'High-protein, high-fiber meal plans optimized to maximize satiety, stabilize blood sugar, and keep hunger away all day long.',
      icon: Utensils,
      gradient: 'from-emerald-500/20 to-teal-500/20 text-emerald-400',
    },
    {
      title: 'Real-time Hydration & Sleep',
      description: 'Integrated 6-in-1 trackers monitor water intake, sleep quality, stress levels, daily steps, and calorie expenditure in real time.',
      icon: HeartPulse,
      gradient: 'from-sky-500/20 to-teal-500/20 text-sky-400',
    },
  ];

  const testimonials = [
    {
      name: 'Rohan Sharma',
      lost: 'Dropped 14 kg in 4 Months',
      quote: 'SmartGain Weight Loss module completely changed how I look at food. The custom meal swapper and fat-burn routines kept me full while the weight melted away.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Priya Verma',
      lost: 'Dropped 9 kg in 10 Weeks',
      quote: 'The AI Fitness Coach answered all my doubts about protein intake and water retention. The interactive progress chart predicted my goal date almost to the exact week!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    },
    {
      name: 'Amit Patel',
      lost: 'Dropped 22 kg in 6 Months',
      quote: 'I love that I can switch between Weight Gain and Weight Loss in the same app without losing my profile history. Highly recommended!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    },
  ];

  const faqs = [
    {
      q: 'How does SmartGain calculate my weight loss target calories?',
      a: 'We use the Mifflin-St Jeor equation adjusted for your age, gender, height, current weight, and activity level. We then apply a safe daily deficit (usually 300 to 750 kcal) ensuring you lose fat, not muscle mass.',
    },
    {
      q: 'Can I switch between Weight Gain and Weight Loss anytime?',
      a: 'Yes! Both Weight Gain and Weight Loss modules coexist in SmartGain. You can switch between modules with one click in the header navigation while sharing the same account.',
    },
    {
      q: 'Are home workouts supported without equipment?',
      a: 'Absolutely. Our Workout Planner offers bodyweight HIIT, cardio, yoga, and stretching plans designed for home execution with zero equipment.',
    },
    {
      q: 'What is included in the Pro & Premium Plans?',
      a: 'Pro includes AI Meal Planner, AI Workout Generator, unlimited log retention, advanced analytics, and PDF reports. Premium adds AI Fitness Coach Chatbot, 3D Transformation Simulator, Grocery Planner, Recovery Scores, and Video Library.',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-teal-500/30">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white font-bold shadow-lg shadow-teal-500/20">
              ⚡
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                SmartGain
              </span>
              <span className="text-[10px] font-bold text-teal-400 tracking-widest uppercase">
                Weight Loss Edition
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/weight-loss/calculators" className="hidden sm:inline-block text-sm font-medium hover:text-teal-400 transition-colors">
              Calculators
            </Link>
            <Link to="/weight-loss/pricing" className="hidden sm:inline-block text-sm font-medium hover:text-teal-400 transition-colors">
              Pricing
            </Link>
            <ThemeToggle />
            <Link to="/weight-loss/onboarding">
              <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white hover:opacity-90 shadow-md shadow-teal-500/20">
                Start Journey
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 bg-gradient-to-b from-teal-950/20 via-background to-background">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-teal-500/15 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-xs font-semibold tracking-wide">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Next-Gen Weight Loss & Calorie Deficit Engine</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Shed Fat Faster With <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  Intelligent Science, Not Starvation
                </span>
              </h1>

              <p className="text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                SmartGain Weight Loss combines personalized calorie deficit targets, fat-burning workout routines, macro-balanced recipes, and 6-in-1 real-time trackers into one seamless platform.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link to="/weight-loss/onboarding" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto text-base px-8 h-12 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold shadow-lg shadow-teal-500/25 hover:scale-[1.02] transition-transform">
                    Start Your Weight Loss Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/weight-loss/calculators" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-base h-12 border-teal-500/30 text-teal-400 hover:bg-teal-500/10">
                    Explore 8 Calculators
                  </Button>
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-xs text-muted-foreground pt-4">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-teal-400" /> Safe Deficit Algorithms
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-400" /> No Strict Diets
                </span>
                <span className="flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-teal-400" /> 100% Free Calculators
                </span>
              </div>
            </div>

            {/* BMI Preview Calculator Widget */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Activity className="h-32 w-32 text-teal-400" />
                  </div>
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl font-bold flex items-center gap-2">
                        <Activity className="h-5 w-5 text-teal-400" /> Instant Weight Loss Preview
                      </CardTitle>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-400 font-semibold border border-teal-500/20">
                        Interactive
                      </span>
                    </div>
                    <CardDescription>
                      Calculate your current BMI and target timeframe in seconds.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label className="text-xs text-muted-foreground">Height (cm)</Label>
                        <Input
                          type="number"
                          value={height}
                          onChange={(e) => setHeight(Number(e.target.value))}
                          className="mt-1 bg-background/60 border-teal-500/20 focus:border-teal-500"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Current Weight (kg)</Label>
                        <Input
                          type="number"
                          value={weight}
                          onChange={(e) => setWeight(Number(e.target.value))}
                          className="mt-1 bg-background/60 border-teal-500/20 focus:border-teal-500"
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs text-muted-foreground">Target Weight (kg)</Label>
                      <Input
                        type="number"
                        value={targetWeight}
                        onChange={(e) => setTargetWeight(Number(e.target.value))}
                        className="mt-1 bg-background/60 border-teal-500/20 focus:border-teal-500"
                      />
                    </div>

                    {/* Result Banner */}
                    <div className="p-4 rounded-xl bg-gradient-to-r from-teal-950/40 to-cyan-950/40 border border-teal-500/30 space-y-3">
                      <div className="flex items-center justify-between border-b border-teal-500/20 pb-2">
                        <div>
                          <div className="text-xs text-muted-foreground">Current BMI</div>
                          <div className="text-2xl font-bold">{bmi}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs text-muted-foreground">Category</div>
                          <div className={`text-sm font-bold ${bmiInfo.color}`}>{bmiInfo.label}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="p-2 rounded-lg bg-background/40">
                          <span className="text-muted-foreground block">Weight to Shed</span>
                          <span className="text-base font-bold text-teal-400">{weightToLose} kg</span>
                        </div>
                        <div className="p-2 rounded-lg bg-background/40">
                          <span className="text-muted-foreground block">Est. Timeframe</span>
                          <span className="text-base font-bold text-cyan-400">~{estWeeks} Weeks</span>
                        </div>
                      </div>
                    </div>

                    <Link to="/weight-loss/onboarding" className="block w-full">
                      <Button className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold py-5">
                        Build Complete Plan Now
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Fitness Banner ticker */}
      <section className="py-4 bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 text-white font-medium text-sm shadow-inner overflow-hidden">
        <div className="container mx-auto px-4 flex items-center justify-around gap-6 animate-pulse">
          <span className="flex items-center gap-2">🔥 Safe Daily Calorie Deficit Engine</span>
          <span className="hidden md:flex items-center gap-2">⚡ 8 Precision Weight Loss Calculators</span>
          <span className="hidden sm:flex items-center gap-2">🥗 Fiber & Protein Satiety Meal Planner</span>
          <span className="flex items-center gap-2">🏆 Razorpay 7-Day Free Trial Available</span>
        </div>
      </section>

      {/* Success Statistics Grid */}
      <section className="py-16 bg-muted/20 border-y border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-card/40 border border-teal-500/10 space-y-2">
                  <div className="flex justify-center">
                    <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="text-3xl font-extrabold text-foreground">{item.value}</div>
                  <div className="text-xs text-muted-foreground font-medium">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why SmartGain Weight Loss Works
            </h2>
            <p className="text-muted-foreground">
              Designed around behavioral psychology, macronutrient balance, and metabolic health.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Card key={i} className="border-border/60 bg-card/40 hover:border-teal-500/40 transition-all hover:shadow-xl hover:shadow-teal-500/5 group">
                  <CardHeader className="space-y-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${b.gradient} group-hover:scale-110 transition-transform`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg font-bold">{b.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {b.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/20 border-t border-border/40">
        <div className="container mx-auto px-4 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Real Transformations & Results
            </h2>
            <p className="text-muted-foreground">
              Thousands of users shed fat while maintaining lean muscle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <Card key={idx} className="border-teal-500/20 bg-card/60 relative">
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-teal-500/40" />
                  <div>
                    <CardTitle className="text-base font-bold">{t.name}</CardTitle>
                    <div className="text-xs font-semibold text-teal-400">{t.lost}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground italic leading-relaxed">
                    "{t.quote}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-3xl space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Everything you need to know about the Weight Loss Module.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border/60 rounded-xl overflow-hidden bg-card/40">
                <button
                  onClick={() => setFaqOpen(faqOpen === index ? null : index)}
                  className="w-full p-4 text-left font-semibold flex items-center justify-between hover:bg-muted/30 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-teal-400" />
                    {faq.q}
                  </span>
                  {faqOpen === index ? <ChevronUp className="h-4 w-4 text-teal-400" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {faqOpen === index && (
                  <div className="p-4 pt-0 text-sm text-muted-foreground border-t border-border/30 bg-muted/10 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 bg-gradient-to-r from-teal-950 via-cyan-950 to-emerald-950 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready To Start Your Weight Loss Journey?
          </h2>
          <p className="text-teal-200/80 max-w-2xl mx-auto text-base sm:text-lg">
            Join thousands of users transforming their physique safely with SmartGain. Try Pro & Premium free for 7 days.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link to="/weight-loss/onboarding">
              <Button size="lg" className="w-full sm:w-auto px-8 h-12 bg-white text-teal-950 font-bold hover:bg-teal-50">
                Get Started Now
              </Button>
            </Link>
            <Link to="/weight-loss/pricing">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-12 border-white/30 text-white hover:bg-white/10">
                View Pricing Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
};

export default WeightLossLanding;
