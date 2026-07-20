// SmartGain Frontend - Weight Loss Profile & Achievement Badges
// User profile displaying Weight Loss Statistics, Current Plan, and 7 Gamified Achievement Badges

import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, Award, Trophy, Flame, Target, Scale, Zap, CheckCircle2, ShieldCheck, Sparkles, HeartPulse, Droplets, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossProfile: React.FC = () => {
  const { user, userPlan, isPro } = useAuth();

  const weightLossStats = {
    currentWeight: 78.4,
    targetWeight: 72.0,
    startWeight: 85.0,
    weightLost: 6.6,
    bmi: 25.6,
    bodyFat: 19.5,
    activeStreakDays: 24,
  };

  const achievements = [
    { id: 1, title: 'First 1 kg Lost', desc: 'Dropped your first kilogram of fat!', icon: '🎯', unlocked: true },
    { id: 2, title: '5 kg Lost milestone', desc: 'Shed 5 kg of body weight!', icon: '🔥', unlocked: true },
    { id: 3, title: '10 kg Lost Master', desc: 'Shed 10 kg of total body fat!', icon: '🏆', unlocked: false },
    { id: 4, title: '30 Day Streak', desc: 'Maintained calorie deficit 30 days straight!', icon: '⚡', unlocked: true },
    { id: 5, title: 'Workout Master', desc: 'Completed 20 fat-burn routines!', icon: '🏋️', unlocked: true },
    { id: 6, title: 'Healthy Eating Champ', desc: 'Met your daily protein & fiber goals!', icon: '🥗', unlocked: true },
    { id: 7, title: 'Hydration Hero', desc: 'Drank 3.0L water 7 days in a row!', icon: '💧', unlocked: true },
  ];

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Header Profile Card */}
        <Card className="border-teal-500/30 bg-gradient-to-r from-teal-950/30 via-card to-cyan-950/30 backdrop-blur-xl">
          <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-teal-500 to-cyan-500 text-white font-bold text-2xl flex items-center justify-center shadow-lg shadow-teal-500/20">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{user?.name || 'User Profile'}</h1>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
                <div className="mt-2 flex items-center justify-center sm:justify-start gap-2">
                  <Badge className="bg-teal-500/20 text-teal-400 border-teal-500/30 text-xs">
                    Weight Loss Member
                  </Badge>
                  <Badge className={`text-xs uppercase ${userPlan === 'premium' ? 'bg-amber-500 text-black' : userPlan === 'pro' ? 'bg-cyan-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                    {userPlan} Plan
                  </Badge>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs text-muted-foreground">Active Deficit Streak</div>
              <div className="text-3xl font-extrabold text-teal-400 flex items-center justify-end gap-1">
                <Zap className="h-6 w-6 text-teal-400" /> {weightLossStats.activeStreakDays} Days
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Card className="border-border/60 bg-card/40 text-center p-4">
            <div className="text-xs text-muted-foreground">Current Weight</div>
            <div className="text-2xl font-bold text-foreground mt-1">{weightLossStats.currentWeight} kg</div>
          </Card>
          <Card className="border-border/60 bg-card/40 text-center p-4">
            <div className="text-xs text-muted-foreground">Target Weight</div>
            <div className="text-2xl font-bold text-teal-400 mt-1">{weightLossStats.targetWeight} kg</div>
          </Card>
          <Card className="border-border/60 bg-card/40 text-center p-4">
            <div className="text-xs text-muted-foreground">Weight Lost</div>
            <div className="text-2xl font-bold text-emerald-400 mt-1">-{weightLossStats.weightLost} kg</div>
          </Card>
          <Card className="border-border/60 bg-card/40 text-center p-4">
            <div className="text-xs text-muted-foreground">Body Fat %</div>
            <div className="text-2xl font-bold text-cyan-400 mt-1">{weightLossStats.bodyFat}%</div>
          </Card>
        </div>

        {/* Achievement System Badges Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" /> Achievement System & Badges
            </h2>
            <span className="text-xs text-muted-foreground font-semibold">
              {achievements.filter(a => a.unlocked).length} / {achievements.length} Unlocked
            </span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((ach) => (
              <Card
                key={ach.id}
                className={`border transition-all ${
                  ach.unlocked
                    ? 'border-teal-500/40 bg-teal-950/20 text-foreground'
                    : 'border-border/40 bg-card/20 opacity-50'
                }`}
              >
                <CardHeader className="flex flex-row items-center gap-3 pb-2">
                  <span className="text-3xl">{ach.icon}</span>
                  <div>
                    <CardTitle className="text-sm font-bold flex items-center gap-2">
                      {ach.title}
                      {ach.unlocked && <CheckCircle2 className="h-4 w-4 text-teal-400" />}
                    </CardTitle>
                    <CardDescription className="text-xs">{ach.desc}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default WeightLossProfile;
