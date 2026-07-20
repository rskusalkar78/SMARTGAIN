// SmartGain Frontend - Weight Loss Dashboard
// Comprehensive dashboard tracking daily calorie deficit, water, workout burn, progress, tasks, and motivation

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Flame, Activity, Droplets, Target, TrendingDown, Award, Sparkles, CheckCircle2,
  Calendar, Clock, Utensils, Dumbbell, Quote, Plus, ChevronRight, Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/components/layout/AppLayout';
import { useAuth } from '@/hooks/useAuth';

export const WeightLossDashboard: React.FC = () => {
  const { user, isPro } = useAuth();

  // Mock interactive daily stats state
  const [waterGlasses, setWaterGlasses] = useState<number>(5);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Log Breakfast & Lunch Calories', done: true },
    { id: 2, text: 'Complete 30-min HIIT Fat-Burn Workout', done: true },
    { id: 3, text: 'Reach 3.0L Water Hydration Goal', done: false },
    { id: 4, text: 'Maintain 500 kcal Daily Deficit Target', done: false },
  ]);

  const targetCal = 1750;
  const consumedCal = 1120;
  const burnedCal = 340;
  const remainingCal = Math.max(0, targetCal - (consumedCal - burnedCal));

  const startWeight = 85.0;
  const currentWeight = 78.4;
  const targetWeight = 72.0;
  const weightLost = (startWeight - currentWeight).toFixed(1);
  const totalGoalWeight = startWeight - targetWeight;
  const progressPercent = Math.min(100, Math.round((parseFloat(weightLost) / totalGoalWeight) * 100));

  const quotes = [
    "“Fat loss is a marathon, not a sprint. Consistency in your calorie deficit creates compounding results.”",
    "“Your body achieves what your mind believes. Stay focused on your target weight today.”",
    "“Discipline is choosing between what you want now and what you want most.”",
  ];
  const [quoteIdx, setQuoteIdx] = useState(0);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-7xl mx-auto pb-10">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-extrabold tracking-tight">
                Welcome back, {user?.name || 'Transformer'} 👋
              </h1>
              <Badge className="bg-teal-500/20 text-teal-400 border-teal-500/30">
                Weight Loss Mode
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm mt-1">
              You are currently <strong className="text-teal-400">{weightLost} kg</strong> down towards your target of {targetWeight} kg. Keep the momentum!
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/app/weight-loss/nutrition/log">
              <Button size="sm" className="bg-teal-500 hover:bg-teal-600 text-white">
                <Plus className="h-4 w-4 mr-1" /> Log Meal
              </Button>
            </Link>
            <Link to="/app/weight-loss/workout/log">
              <Button size="sm" variant="outline" className="border-teal-500/30 text-teal-400 hover:bg-teal-500/10">
                <Dumbbell className="h-4 w-4 mr-1" /> Log Workout
              </Button>
            </Link>
          </div>
        </div>

        {/* Core KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 1. Calorie Deficit Remaining */}
          <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl relative overflow-hidden">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase">Calories Remaining</CardTitle>
              <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
                <Flame className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-teal-400">{remainingCal} <span className="text-sm font-normal text-foreground">kcal</span></div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>Eaten: {consumedCal}</span>
                <span>Burned: -{burnedCal}</span>
              </div>
              <Progress value={(consumedCal / targetCal) * 100} className="h-1.5 mt-3 bg-muted" />
            </CardContent>
          </Card>

          {/* 2. Calories Burned */}
          <Card className="border-cyan-500/30 bg-card/60 backdrop-blur-xl relative overflow-hidden">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase">Active Burned</CardTitle>
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                <Activity className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-cyan-400">{burnedCal} <span className="text-sm font-normal text-foreground">kcal</span></div>
              <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" /> 35-min HIIT Completed
              </p>
            </CardContent>
          </Card>

          {/* 3. Weight Lost & Goal */}
          <Card className="border-emerald-500/30 bg-card/60 backdrop-blur-xl relative overflow-hidden">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase">Total Weight Lost</CardTitle>
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <TrendingDown className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-extrabold text-emerald-400">{weightLost} <span className="text-sm font-normal text-foreground">kg</span></div>
              <div className="mt-2 text-xs text-muted-foreground">
                {currentWeight} kg → Target: {targetWeight} kg
              </div>
              <Progress value={progressPercent} className="h-1.5 mt-3 bg-muted" />
            </CardContent>
          </Card>

          {/* 4. Daily Hydration */}
          <Card className="border-sky-500/30 bg-card/60 backdrop-blur-xl relative overflow-hidden">
            <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground uppercase">Water Intake</CardTitle>
              <div className="p-2 rounded-lg bg-sky-500/10 text-sky-400">
                <Droplets className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-extrabold text-sky-400">{(waterGlasses * 0.25).toFixed(1)} <span className="text-sm font-normal text-foreground">L / 3.0L</span></div>
                <Button
                  size="xs"
                  onClick={() => setWaterGlasses(prev => prev + 1)}
                  className="bg-sky-500/20 hover:bg-sky-500/30 text-sky-400 text-xs px-2.5 py-1"
                >
                  +250ml
                </Button>
              </div>
              <div className="mt-3 flex gap-1">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-2 flex-1 rounded-full ${i < waterGlasses ? 'bg-sky-400' : 'bg-muted'}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Section: Meal & Workout Summary */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Today's Meals Summary */}
          <Card className="border-border/60 bg-card/40 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-teal-400" /> Today's Meal Summary
                </CardTitle>
                <CardDescription>Target: High Protein & Satiety Fiber</CardDescription>
              </div>
              <Link to="/app/weight-loss/nutrition/plan">
                <Button variant="ghost" size="sm" className="text-xs text-teal-400 hover:text-teal-300">
                  Full Meal Plan <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </Link>
            </CardHeader>

            <CardContent className="space-y-3">
              <div className="p-3 rounded-xl bg-muted/30 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded bg-teal-500/20 text-teal-400 font-semibold">Breakfast</span>
                  <span className="font-medium">Oatmeal with Almonds & Whey Protein</span>
                </div>
                <span className="text-xs font-bold text-teal-400">380 kcal | 28g P</span>
              </div>

              <div className="p-3 rounded-xl bg-muted/30 flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded bg-cyan-500/20 text-cyan-400 font-semibold">Lunch</span>
                  <span className="font-medium">Grilled Chicken Salad with Quinoa</span>
                </div>
                <span className="text-xs font-bold text-cyan-400">460 kcal | 42g P</span>
              </div>

              <div className="p-3 rounded-xl bg-muted/30 flex items-center justify-between text-sm opacity-60">
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded bg-amber-500/20 text-amber-400 font-semibold">Dinner</span>
                  <span className="font-medium">Paneer / Tofu Stir-Fry with Vegetables</span>
                </div>
                <span className="text-xs font-bold text-muted-foreground">Logged Later</span>
              </div>
            </CardContent>
          </Card>

          {/* Today's Tasks & Goal Completion */}
          <Card className="border-border/60 bg-card/40">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-bold flex items-center justify-between">
                <span>Today's Weight Loss Tasks</span>
                <span className="text-xs px-2 py-0.5 rounded bg-teal-500/20 text-teal-400 font-bold">
                  {tasks.filter(t => t.done).length} / {tasks.length} Done
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tasks.map(t => (
                <div
                  key={t.id}
                  onClick={() => toggleTask(t.id)}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all text-xs font-medium ${
                    t.done
                      ? 'bg-teal-500/10 border-teal-500/30 text-teal-300 line-through'
                      : 'bg-muted/30 border-border/50 text-foreground hover:bg-muted/50'
                  }`}
                >
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${t.done ? 'bg-teal-400 border-teal-400 text-black' : 'border-muted-foreground'}`}>
                    {t.done && <CheckCircle2 className="h-3.5 w-3.5" />}
                  </div>
                  <span>{t.text}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Motivational Quotes Banner */}
        <Card className="border-teal-500/30 bg-gradient-to-r from-teal-950/40 via-cyan-950/30 to-emerald-950/40 p-6 relative overflow-hidden">
          <Quote className="absolute -right-4 -bottom-4 h-32 w-32 text-teal-500/10" />
          <div className="space-y-2 relative z-10">
            <div className="flex items-center justify-between text-xs text-teal-400 font-semibold tracking-wider uppercase">
              <span>Daily Weight Loss Motivation</span>
              <button
                onClick={() => setQuoteIdx((prev) => (prev + 1) % quotes.length)}
                className="hover:underline flex items-center gap-1"
              >
                Next Quote <Sparkles className="h-3 w-3" />
              </button>
            </div>
            <p className="text-base sm:text-lg font-medium italic text-foreground leading-relaxed">
              {quotes[quoteIdx]}
            </p>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
};

export default WeightLossDashboard;
