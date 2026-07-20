// SmartGain Frontend - 6-in-1 Weight Loss Trackers
// Interactive trackers for Water, Calories, Workouts, Steps, Sleep, and Mood & Energy

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, Flame, Dumbbell, Footprints, Moon, Smile, Plus, Check, RotateCcw, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossTrackers: React.FC = () => {
  const { toast } = useToast();

  // State for all 6 trackers
  const [waterMl, setWaterMl] = useState<number>(2250);
  const [waterGoal] = useState<number>(3000);

  const [caloriesEaten, setCaloriesEaten] = useState<number>(1150);
  const [calorieGoal] = useState<number>(1650);

  const [workoutMin, setWorkoutMin] = useState<number>(40);
  const [workoutBurn, setWorkoutBurn] = useState<number>(320);

  const [steps, setSteps] = useState<number>(8450);
  const [stepsGoal] = useState<number>(10000);

  const [sleepHours, setSleepHours] = useState<number>(7.5);
  const [sleepQuality, setSleepQuality] = useState<string>('good');

  const [mood, setMood] = useState<string>('great');

  const logWater = (amount: number) => {
    setWaterMl(prev => prev + amount);
    toast({ title: `💧 Added ${amount}ml water!` });
  };

  const logSteps = (added: number) => {
    setSteps(prev => prev + added);
    toast({ title: `👟 Added ${added} steps!` });
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20 mb-2">
            <Sparkles className="h-3.5 w-3.5" /> 6-in-1 Daily Wellness Hub
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Dedicated Weight Loss Trackers</h1>
          <p className="text-muted-foreground text-sm">
            Monitor all 6 core metrics essential for healthy fat loss and metabolic optimization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Water Tracker */}
          <Card className="border-sky-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Droplets className="h-5 w-5 text-sky-400" /> 1. Water Tracker
              </CardTitle>
              <span className="text-xs text-sky-400 font-bold">{waterMl} / {waterGoal} ml</span>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={(waterMl / waterGoal) * 100} className="h-2 bg-muted" />
              <div className="flex gap-2">
                <Button size="xs" onClick={() => logWater(250)} className="flex-1 bg-sky-500/20 text-sky-400 hover:bg-sky-500/30">
                  +250ml
                </Button>
                <Button size="xs" onClick={() => logWater(500)} className="flex-1 bg-sky-500/20 text-sky-400 hover:bg-sky-500/30">
                  +500ml
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 2. Calories Tracker */}
          <Card className="border-teal-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Flame className="h-5 w-5 text-teal-400" /> 2. Calories Deficit
              </CardTitle>
              <span className="text-xs text-teal-400 font-bold">{caloriesEaten} / {calorieGoal} kcal</span>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={(caloriesEaten / calorieGoal) * 100} className="h-2 bg-muted" />
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Quick log kcal..."
                  className="h-8 text-xs"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const val = Number((e.target as HTMLInputElement).value);
                      if (val) {
                        setCaloriesEaten(prev => prev + val);
                        (e.target as HTMLInputElement).value = '';
                        toast({ title: `Logged ${val} kcal` });
                      }
                    }
                  }}
                />
              </div>
            </CardContent>
          </Card>

          {/* 3. Workout Tracker */}
          <Card className="border-cyan-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-cyan-400" /> 3. Workout Burn
              </CardTitle>
              <span className="text-xs text-cyan-400 font-bold">{workoutBurn} kcal</span>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-xs text-muted-foreground flex justify-between">
                <span>Active Duration:</span>
                <span className="font-bold text-foreground">{workoutMin} mins</span>
              </div>
              <Button size="xs" variant="outline" className="w-full text-xs border-cyan-500/30 text-cyan-400">
                Log New Exercise Session
              </Button>
            </CardContent>
          </Card>

          {/* 4. Steps Tracker */}
          <Card className="border-emerald-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Footprints className="h-5 w-5 text-emerald-400" /> 4. Daily Steps
              </CardTitle>
              <span className="text-xs text-emerald-400 font-bold">{steps} / {stepsGoal}</span>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={(steps / stepsGoal) * 100} className="h-2 bg-muted" />
              <div className="flex gap-2">
                <Button size="xs" onClick={() => logSteps(1000)} className="flex-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30">
                  +1,000 Steps
                </Button>
                <Button size="xs" onClick={() => logSteps(2500)} className="flex-1 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30">
                  +2,500 Steps
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 5. Sleep Tracker */}
          <Card className="border-purple-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Moon className="h-5 w-5 text-purple-400" /> 5. Sleep Tracker
              </CardTitle>
              <span className="text-xs text-purple-400 font-bold">{sleepHours} hrs</span>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  step="0.5"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="h-8 text-xs w-24"
                />
                <Select value={sleepQuality} onValueChange={setSleepQuality}>
                  <SelectTrigger className="h-8 text-xs flex-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="poor">Poor Sleep</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                    <SelectItem value="good">Good Sleep</SelectItem>
                    <SelectItem value="excellent">Deep Recovery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* 6. Mood Tracker */}
          <Card className="border-amber-500/30 bg-card/60">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <Smile className="h-5 w-5 text-amber-400" /> 6. Mood & Energy
              </CardTitle>
              <span className="text-xs text-amber-400 font-bold capitalize">{mood}</span>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between gap-1">
                {['great', 'good', 'neutral', 'tired', 'stressed'].map((m) => (
                  <button
                    key={m}
                    onClick={() => { setMood(m); toast({ title: `Mood updated to ${m}` }); }}
                    className={`py-1.5 px-2 rounded text-[10px] uppercase font-bold transition-all ${
                      mood === m ? 'bg-amber-500 text-black shadow' : 'bg-muted/40 text-muted-foreground'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
};

export default WeightLossTrackers;
