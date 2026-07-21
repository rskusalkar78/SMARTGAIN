// SmartGain Frontend - Advanced Weight Loss Analytics Page
// Interactive charts using Recharts for Weight Loss Trend, Calorie Deficit Trend, Workout Burn, Water Intake, and Goal Prediction

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, LineChart as LineChartIcon, TrendingDown, Target, Zap, Calendar, Activity, Droplets,
  Flame, Award, ArrowDownRight, Sparkles, CheckCircle2, PieChart as PieChartIcon
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area, BarChart, Bar, Legend, PieChart, Pie, Cell
} from 'recharts';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossAnalytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d');
  const [activeTab, setActiveTab] = useState('overview');

  // Chart datasets for 7d, 30d, 90d timeframes
  const weightTrendDataMap = {
    '7d': [
      { date: 'Jul 15', actual: 79.8, projected: 80.0 },
      { date: 'Jul 16', actual: 79.5, projected: 79.8 },
      { date: 'Jul 17', actual: 79.2, projected: 79.6 },
      { date: 'Jul 18', actual: 79.0, projected: 79.4 },
      { date: 'Jul 19', actual: 78.7, projected: 79.2 },
      { date: 'Jul 20', actual: 78.4, projected: 79.0 },
      { date: 'Jul 21', actual: 78.2, projected: 78.8 },
    ],
    '30d': [
      { date: 'Jun 20', actual: 85.0, projected: 85.0 },
      { date: 'Jun 27', actual: 83.8, projected: 84.4 },
      { date: 'Jul 04', actual: 82.5, projected: 83.8 },
      { date: 'Jul 11', actual: 80.9, projected: 83.2 },
      { date: 'Jul 18', actual: 79.4, projected: 82.6 },
      { date: 'Jul 25', actual: 78.4, projected: 82.0 },
      { date: 'Aug 01', actual: null, projected: 81.4 },
      { date: 'Aug 08', actual: null, projected: 80.8 },
      { date: 'Aug 15', actual: null, projected: 80.2 },
    ],
    '90d': [
      { date: 'May 01', actual: 91.0, projected: 91.0 },
      { date: 'May 15', actual: 88.5, projected: 89.2 },
      { date: 'Jun 01', actual: 86.8, projected: 87.4 },
      { date: 'Jun 15', actual: 84.2, projected: 85.6 },
      { date: 'Jul 01', actual: 82.8, projected: 83.8 },
      { date: 'Jul 15', actual: 79.8, projected: 82.0 },
      { date: 'Aug 01', actual: null, projected: 80.2 },
      { date: 'Aug 15', actual: null, projected: 78.4 },
      { date: 'Sep 01', actual: null, projected: 76.6 },
      { date: 'Sep 15', actual: null, projected: 74.8 },
      { date: 'Oct 01', actual: null, projected: 73.0 },
    ],
  };

  const calorieDeficitDataMap = {
    '7d': [
      { day: 'Mon', target: 1650, consumed: 1520, burned: 350, deficit: 480 },
      { day: 'Tue', target: 1650, consumed: 1480, burned: 410, deficit: 580 },
      { day: 'Wed', target: 1650, consumed: 1610, burned: 300, deficit: 340 },
      { day: 'Thu', target: 1650, consumed: 1420, burned: 450, deficit: 680 },
      { day: 'Fri', target: 1650, consumed: 1590, burned: 380, deficit: 440 },
      { day: 'Sat', target: 1650, consumed: 1720, burned: 520, deficit: 450 },
      { day: 'Sun', target: 1650, consumed: 1390, burned: 250, deficit: 510 },
    ],
    '30d': [
      { day: 'Week 1', target: 11550, consumed: 10640, burned: 2450, deficit: 3360 },
      { day: 'Week 2', target: 11550, consumed: 10360, burned: 2870, deficit: 4060 },
      { day: 'Week 3', target: 11550, consumed: 11270, burned: 2100, deficit: 2380 },
      { day: 'Week 4', target: 11550, consumed: 9940, burned: 3150, deficit: 4760 },
    ],
    '90d': [
      { day: 'May', target: 49500, consumed: 45000, burned: 10500, deficit: 15000 },
      { day: 'Jun', target: 49500, consumed: 44100, burned: 12000, deficit: 17400 },
      { day: 'Jul', target: 49500, consumed: 43200, burned: 11500, deficit: 17800 },
    ],
  };

  const waterDataMap = {
    '7d': [
      { day: 'Mon', water: 2.75 },
      { day: 'Tue', water: 3.10 },
      { day: 'Wed', water: 2.50 },
      { day: 'Thu', water: 3.25 },
      { day: 'Fri', water: 2.80 },
      { day: 'Sat', water: 3.50 },
      { day: 'Sun', water: 3.00 },
    ],
    '30d': [
      { day: 'W1', water: 2.85 },
      { day: 'W2', water: 3.05 },
      { day: 'W3', water: 2.70 },
      { day: 'W4', water: 3.15 },
    ],
    '90d': [
      { day: 'May', water: 2.60 },
      { day: 'Jun', water: 2.90 },
      { day: 'Jul', water: 3.10 },
    ],
  };

  const macroData = [
    { name: 'Protein (40%)', value: 40, color: '#06b6d4' },
    { name: 'Carbs (35%)', value: 35, color: '#10b981' },
    { name: 'Fats (25%)', value: 25, color: '#f59e0b' },
  ];

  const weightTrendData = weightTrendDataMap[timeframe];
  const calorieDeficitData = calorieDeficitDataMap[timeframe];
  const waterData = waterDataMap[timeframe];

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Page Header */}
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

          <div className="flex gap-1 bg-muted/40 p-1 rounded-lg border text-xs font-semibold self-start sm:self-auto">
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

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Current Weight</CardTitle>
              <TrendingDown className="h-4 w-4 text-teal-400" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-extrabold text-teal-400">78.4 kg</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <ArrowDownRight className="h-3 w-3 text-emerald-400" /> -6.6 kg from start
              </p>
            </CardContent>
          </Card>

          <Card className="border-cyan-500/30 bg-card/60 backdrop-blur-xl">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Avg Daily Deficit</CardTitle>
              <Flame className="h-4 w-4 text-cyan-400" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-extrabold text-cyan-400">510 kcal</div>
              <p className="text-xs text-muted-foreground mt-1">Target: 500 kcal/day</p>
            </CardContent>
          </Card>

          <Card className="border-emerald-500/30 bg-card/60 backdrop-blur-xl">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Deficit Adherence</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-extrabold text-emerald-400">92%</div>
              <p className="text-xs text-muted-foreground mt-1">26 / 30 Days On Target</p>
            </CardContent>
          </Card>

          <Card className="border-amber-500/30 bg-card/60 backdrop-blur-xl">
            <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-xs font-semibold text-muted-foreground">Est. Goal Reached</CardTitle>
              <Sparkles className="h-4 w-4 text-amber-400" />
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="text-2xl font-extrabold text-amber-400">Sep 15, 2026</div>
              <p className="text-xs text-muted-foreground mt-1">Target: 72.0 kg</p>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-muted/40 p-1 border">
            <TabsTrigger value="overview" className="text-xs font-semibold">
              <BarChart3 className="h-3.5 w-3.5 mr-1.5" /> Trajectory & Burn
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="text-xs font-semibold">
              <PieChartIcon className="h-3.5 w-3.5 mr-1.5" /> Deficit & Macros
            </TabsTrigger>
            <TabsTrigger value="hydration" className="text-xs font-semibold">
              <Droplets className="h-3.5 w-3.5 mr-1.5" /> Hydration & Consistency
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: OVERVIEW & TRAJECTORY */}
          <TabsContent value="overview" className="space-y-6 mt-6">
            {/* 1. Weight Loss Trend & Goal Prediction Line Chart */}
            <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <TrendingDown className="h-5 w-5 text-teal-400" /> Weight Loss Trend vs AI Projection ({timeframe.toUpperCase()})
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
                    <YAxis domain={[70, 92]} stroke="#888888" fontSize={12} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                    <Legend />
                    <Line type="monotone" dataKey="actual" stroke="#06b6d4" strokeWidth={3} name="Actual Weight (kg)" connectNulls />
                    <Line type="monotone" dataKey="projected" stroke="#10b981" strokeDasharray="5 5" strokeWidth={2} name="AI Goal Projection" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* 2. Calorie Deficit & Burn Bar Chart */}
            <Card className="border-border/60 bg-card/40">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Flame className="h-5 w-5 text-teal-400" /> Calorie Intake vs Workout Energy Expenditure
                </CardTitle>
                <CardDescription>Comparing calorie consumption against active workout expenditure.</CardDescription>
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
          </TabsContent>

          {/* TAB 2: DEFICIT & MACROS */}
          <TabsContent value="nutrition" className="space-y-6 mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Daily Deficit Achieved */}
              <Card className="border-border/60 bg-card/40">
                <CardHeader>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Target className="h-5 w-5 text-teal-400" /> Daily Net Calorie Deficit ({timeframe.toUpperCase()})
                  </CardTitle>
                  <CardDescription>Target: Maintain ~500 kcal daily deficit for fat loss.</CardDescription>
                </CardHeader>
                <CardContent className="h-64 w-full pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={calorieDeficitData}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                      <XAxis dataKey="day" stroke="#888888" fontSize={12} />
                      <YAxis stroke="#888888" fontSize={12} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                      <Bar dataKey="deficit" fill="#10b981" name="Net Deficit (kcal)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Macro Distribution Pie */}
              <Card className="border-border/60 bg-card/40">
                <CardHeader>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <PieChartIcon className="h-5 w-5 text-cyan-400" /> Target Macro Split Ratio
                  </CardTitle>
                  <CardDescription>Optimal high-protein fat loss macro distribution.</CardDescription>
                </CardHeader>
                <CardContent className="h-64 w-full pt-4 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={macroData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={4}
                        dataKey="value"
                        label={({ name }) => name}
                      >
                        {macroData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 3: HYDRATION & CONSISTENCY */}
          <TabsContent value="hydration" className="space-y-6 mt-6">
            <Card className="border-border/60 bg-card/40">
              <CardHeader>
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-sky-400" /> Water Intake & Hydration Trend ({timeframe.toUpperCase()})
                </CardTitle>
                <CardDescription>Daily fluid intake in Liters (Target: 3.0 L/day for metabolism optimization).</CardDescription>
              </CardHeader>
              <CardContent className="h-72 w-full pt-4">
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
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default WeightLossAnalytics;

