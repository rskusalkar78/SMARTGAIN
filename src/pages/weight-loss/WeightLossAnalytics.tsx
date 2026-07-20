// SmartGain Frontend - Advanced Weight Loss Analytics Page
// Interactive charts using Recharts for Weight Loss Trend, Calorie Deficit Trend, Workout Burn, Water Intake, and Goal Prediction

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, LineChart as LineChartIcon, TrendingDown, Target, Zap, Calendar, Activity, Droplets
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, BarChart, Bar, Legend
} from 'recharts';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossAnalytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');

  // Chart dataset for weight loss & projections
  const weightTrendData = [
    { date: 'Jun 20', actual: 85.0, projected: 85.0 },
    { date: 'Jun 27', actual: 83.8, projected: 84.4 },
    { date: 'Jul 04', actual: 82.5, projected: 83.8 },
    { date: 'Jul 11', actual: 80.9, projected: 83.2 },
    { date: 'Jul 18', actual: 79.4, projected: 82.6 },
    { date: 'Jul 25', actual: 78.4, projected: 82.0 },
    { date: 'Aug 01', actual: null, projected: 81.4 },
    { date: 'Aug 08', actual: null, projected: 80.8 },
    { date: 'Aug 15', actual: null, projected: 80.2 },
  ];

  const calorieDeficitData = [
    { day: 'Mon', target: 1650, consumed: 1520, burned: 350 },
    { day: 'Tue', target: 1650, consumed: 1480, burned: 410 },
    { day: 'Wed', target: 1650, consumed: 1610, burned: 300 },
    { day: 'Thu', target: 1650, consumed: 1420, burned: 450 },
    { day: 'Fri', target: 1650, consumed: 1590, burned: 380 },
    { day: 'Sat', target: 1650, consumed: 1720, burned: 520 },
    { day: 'Sun', target: 1650, consumed: 1390, burned: 250 },
  ];

  const waterData = [
    { day: 'Mon', water: 2.75 },
    { day: 'Tue', water: 3.10 },
    { day: 'Wed', water: 2.50 },
    { day: 'Thu', water: 3.25 },
    { day: 'Fri', water: 2.80 },
    { day: 'Sat', water: 3.50 },
    { day: 'Sun', water: 3.00 },
  ];

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20 mb-2">
              <BarChart3 className="h-3.5 w-3.5" /> Interactive Analytics Engine
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Advanced Fat Loss Analytics</h1>
            <p className="text-muted-foreground text-sm">
              Visualize your weight trajectory, deficit adherence, workout energy expenditure, and goal completion projections.
            </p>
          </div>

          <div className="flex gap-1 bg-muted/40 p-1 rounded-lg border text-xs font-semibold">
            {(['7d', '30d', '90d'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  timeframe === t ? 'bg-teal-500 text-white shadow' : 'text-muted-foreground hover:bg-background'
                }`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* 1. Weight Loss Trend & Goal Prediction Line Chart */}
        <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <TrendingDown className="h-5 w-5 text-teal-400" /> Weight Loss Trend vs AI Projection
              </span>
              <span className="text-xs text-teal-400 font-semibold">Goal: 72.0 kg</span>
            </CardTitle>
            <CardDescription>Actual scale weight (solid line) vs predicted steady deficit trajectory (dashed line).</CardDescription>
          </CardHeader>
          <CardContent className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightTrendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="date" stroke="#888888" fontSize={12} />
                <YAxis domain={[70, 88]} stroke="#888888" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="#06b6d4" strokeWidth={3} name="Actual Weight (kg)" connectNulls />
                <Line type="monotone" dataKey="projected" stroke="#10b981" strokeDasharray="5 5" strokeWidth={2} name="AI Goal Projection" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 2. Calorie Deficit & Burn Bar Chart */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="border-border/60 bg-card/40">
            <CardHeader>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Flame className="h-5 w-5 text-teal-400" /> Calorie Intake vs Workout Burn
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={calorieDeficitData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="day" stroke="#888888" fontSize={12} />
                  <YAxis stroke="#888888" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                  <Legend />
                  <Bar dataKey="consumed" fill="#06b6d4" name="Intake (kcal)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="burned" fill="#10b981" name="Burned (kcal)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* 3. Hydration Consistency Chart */}
          <Card className="border-border/60 bg-card/40">
            <CardHeader>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Droplets className="h-5 w-5 text-sky-400" /> Water Intake Trend (Liters)
              </CardTitle>
            </CardHeader>
            <CardContent className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={waterData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="day" stroke="#888888" fontSize={12} />
                  <YAxis domain={[0, 4]} stroke="#888888" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                  <Area type="monotone" dataKey="water" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.2} name="Water (Liters)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default WeightLossAnalytics;
