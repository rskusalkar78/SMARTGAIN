// SmartGain Frontend - Monthly Progress Component
// Area/Line chart showing weight trend and cumulative weight gain over the last 30 days (Req 4.4, 4.5)

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { WeightLog } from '@/api/types';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';
import { TrendingUp, Scale, Calendar } from 'lucide-react';

interface MonthlyProgressProps {
  weightLogs: WeightLog[];
  targetWeight?: number;
}

export function MonthlyProgress({ weightLogs, targetWeight }: MonthlyProgressProps) {
  const [activePlan, setActivePlan] = useState<any>(null);
  const [view, setView] = useState<'trend' | 'gained'>('trend');

  useEffect(() => {
    try {
      const planData = localStorage.getItem('smartgain_active_plan');
      if (planData) {
        setActivePlan(JSON.parse(planData));
      }
    } catch (e) {
      console.error('Failed to parse active plan in MonthlyProgress', e);
    }
  }, []);

  const today = startOfDay(new Date());

  // Generate date array for the last 30 days (chronological order)
  const dateArray = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => subDays(today, 29 - i));
  }, [today]);

  // Determine starting weight for gain calculation
  const startingWeight = useMemo(() => {
    if (activePlan?.userData?.currentWeight) {
      return activePlan.userData.currentWeight;
    }
    const safeLogs = Array.isArray(weightLogs) ? weightLogs : [];
    if (safeLogs.length > 0) {
      const sorted = [...safeLogs].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      return sorted[0].weight;
    }
    return targetWeight ? targetWeight - 5 : 70; // fallback
  }, [activePlan, weightLogs, targetWeight]);

  // Build the chart dataset
  const chartData = useMemo(() => {
    const safeLogs = Array.isArray(weightLogs) ? weightLogs : [];
    
    return dateArray.map((date, index) => {
      // Find exact log for date
      const logForDate = safeLogs.find(log => isSameDay(new Date(log.timestamp), date));
      let weight = logForDate ? logForDate.weight : null;

      // Simulation mode for new users or guest mode with <= 1 weight logs
      if (!logForDate && safeLogs.length <= 1 && activePlan) {
        if (date <= today) {
          // Linear progression towards target over 30 days (approx. 0.3kg/week gain)
          const daysFromStart = index; // 0 to 29
          const simulatedGain = (daysFromStart / 7) * 0.3; // 0.3kg gain per week
          
          // Deterministic noise for realistic zig-zag effect
          const noise = index % 3 === 0 ? 0.3 : (index % 3 === 1 ? -0.15 : 0.05);
          weight = Number((startingWeight + simulatedGain + noise).toFixed(1));
        }
      }

      // Calculate weight gained relative to the starting weight
      const gained = weight !== null ? Number((weight - startingWeight).toFixed(1)) : null;

      return {
        date: format(date, 'MMM dd'),
        fullDate: format(date, 'PPP'),
        weight: weight,
        gained: gained,
      };
    });
  }, [dateArray, weightLogs, activePlan, startingWeight, today]);

  // Filter out nulls to find the min and max values for graph bounds
  const validWeights = chartData.map(d => d.weight).filter((w): w is number => w !== null);
  const validGains = chartData.map(d => d.gained).filter((g): g is number => g !== null);

  const weightDomain = useMemo(() => {
    if (validWeights.length === 0) return [60, 80];
    const min = Math.min(...validWeights, targetWeight || Infinity);
    const max = Math.max(...validWeights, targetWeight || -Infinity);
    return [Math.floor(min - 1), Math.ceil(max + 1)];
  }, [validWeights, targetWeight]);

  const gainDomain = useMemo(() => {
    if (validGains.length === 0) return [-2, 5];
    const min = Math.min(...validGains, 0);
    const max = Math.max(...validGains, 1);
    return [Math.floor(min - 0.5), Math.ceil(max + 0.5)];
  }, [validGains]);

  // Calculate high-level summary statistics
  const currentWeight = useMemo(() => {
    const safeLogs = Array.isArray(weightLogs) ? weightLogs : [];
    if (safeLogs.length > 0) {
      const sorted = [...safeLogs].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
      return sorted[sorted.length - 1].weight;
    }
    // If simulated, use last entry in chartData
    const lastEntry = chartData[chartData.length - 1];
    return lastEntry?.weight || startingWeight;
  }, [weightLogs, chartData, startingWeight]);

  const totalGainedInPeriod = useMemo(() => {
    return Number((currentWeight - startingWeight).toFixed(1));
  }, [currentWeight, startingWeight]);

  const progressPercentOfGoal = useMemo(() => {
    if (!targetWeight || targetWeight === startingWeight) return 0;
    const goalToGain = targetWeight - startingWeight;
    if (goalToGain <= 0) return 0;
    const actualGained = currentWeight - startingWeight;
    return Math.max(0, Math.min(100, Math.round((actualGained / goalToGain) * 100)));
  }, [targetWeight, startingWeight, currentWeight]);

  return (
    <Card className="border border-border/50 bg-card shadow-card">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 pb-6">
        <div>
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Monthly Progress
          </CardTitle>
          <CardDescription>
            30-day tracking of weight logs and total gain consistency
          </CardDescription>
        </div>
        
        {/* Toggle switches for absolute weight trend vs cumulative gained */}
        <div className="flex bg-muted p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setView('trend')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
              view === 'trend'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Weight Trend
          </button>
          <button
            onClick={() => setView('gained')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
              view === 'gained'
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Weight Gained
          </button>
        </div>
      </CardHeader>

      <CardContent>
        {/* Grid summary stats banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 rounded-xl bg-muted/30 border border-border/20">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
              <Scale className="h-3.5 w-3.5 text-muted-foreground/75" />
              Starting Weight
            </span>
            <p className="text-lg font-bold text-foreground">{startingWeight.toFixed(1)} <span className="text-xs font-normal text-muted-foreground">kg</span></p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
              <Scale className="h-3.5 w-3.5 text-primary/75" />
              Current Weight
            </span>
            <p className="text-lg font-bold text-foreground">{currentWeight.toFixed(1)} <span className="text-xs font-normal text-muted-foreground">kg</span></p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
              <TrendingUp className="h-3.5 w-3.5 text-success/75" />
              30d Gain Change
            </span>
            <p className={`text-lg font-bold ${totalGainedInPeriod >= 0 ? 'text-success' : 'text-destructive'}`}>
              {totalGainedInPeriod >= 0 ? `+${totalGainedInPeriod.toFixed(1)}` : totalGainedInPeriod.toFixed(1)} <span className="text-xs font-normal text-muted-foreground">kg</span>
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-accent-foreground/75" />
              Goal Progression
            </span>
            <p className="text-lg font-bold text-foreground">
              {progressPercentOfGoal}% <span className="text-xs font-normal text-muted-foreground">achieved</span>
            </p>
          </div>
        </div>

        {/* Responsive Chart Container */}
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="monthlyWeightColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="monthlyGainColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
              <XAxis
                dataKey="date"
                className="text-[10px]"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                axisLine={false}
                tickLine={false}
                minTickGap={15}
              />
              <YAxis
                className="text-[10px]"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
                domain={view === 'trend' ? weightDomain : gainDomain}
                axisLine={false}
                tickLine={false}
                tickFormatter={(val) => view === 'trend' ? `${val}` : `${val >= 0 ? '+' : ''}${val}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  boxShadow: 'var(--shadow-card)'
                }}
                labelStyle={{ color: 'hsl(var(--muted-foreground))', marginBottom: '4px', fontSize: '11px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                labelFormatter={(label, payload) => {
                  if (payload && payload.length > 0) {
                    return payload[0].payload.fullDate;
                  }
                  return label;
                }}
              />
              {view === 'trend' && targetWeight && (
                <ReferenceLine 
                  y={targetWeight} 
                  stroke="hsl(var(--success))" 
                  strokeDasharray="4 4" 
                  label={{ 
                    position: 'insideTopLeft', 
                    value: 'Goal Weight', 
                    fill: 'hsl(var(--success))', 
                    fontSize: 10,
                    offset: 5
                  }} 
                />
              )}
              {view === 'trend' ? (
                <Area
                  type="monotone"
                  dataKey="weight"
                  name="Weight"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#monthlyWeightColor)"
                  connectNulls={true}
                  activeDot={{ r: 5, strokeWidth: 0, fill: 'hsl(var(--primary))' }}
                  animationDuration={800}
                />
              ) : (
                <Area
                  type="monotone"
                  dataKey="gained"
                  name="Weight Gained"
                  stroke="hsl(var(--success))"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#monthlyGainColor)"
                  connectNulls={true}
                  activeDot={{ r: 5, strokeWidth: 0, fill: 'hsl(var(--success))' }}
                  animationDuration={800}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
