// SmartGain Frontend - Weight Loss Workout Planner
// Fat loss workout plan generator supporting HIIT, Cardio, Home, Gym, Strength, Yoga, and Stretching with calorie burn estimates

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Dumbbell, Flame, Clock, Play, Zap, Filter, CheckCircle2, RotateCcw, ChevronRight, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossWorkoutPlan: React.FC = () => {
  const { toast } = useToast();
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');
  const [category, setCategory] = useState<'HIIT' | 'Home' | 'Gym' | 'Cardio' | 'Strength' | 'Yoga' | 'Stretching'>('HIIT');

  const workoutDatabase = {
    HIIT: [
      { name: 'Jumping Jacks & High Knees Circuit', sets: 4, reps: 45, rest: '30s', burn: 120 },
      { name: 'Mountain Climbers', sets: 4, reps: 40, rest: '30s', burn: 100 },
      { name: 'Burpees Fat-Burn Burst', sets: 3, reps: 15, rest: '45s', burn: 140 },
      { name: 'Bodyweight Squat Jumps', sets: 4, reps: 20, rest: '30s', burn: 110 },
    ],
    Home: [
      { name: 'Push-Ups to Shoulder Taps', sets: 3, reps: 15, rest: '45s', burn: 70 },
      { name: 'Reverse Lunges', sets: 4, reps: 16, rest: '30s', burn: 90 },
      { name: 'Plank Hold', sets: 3, reps: 60, rest: '45s', burn: 60 },
      { name: 'Glute Bridges', sets: 4, reps: 20, rest: '30s', burn: 80 },
    ],
    Gym: [
      { name: 'Barbell Deadlifts (Light/Moderate)', sets: 4, reps: 10, rest: '60s', burn: 160 },
      { name: 'Dumbbell Incline Bench Press', sets: 4, reps: 12, rest: '60s', burn: 130 },
      { name: 'Lat Pulldowns', sets: 4, reps: 12, rest: '45s', burn: 110 },
      { name: 'Kettlebell Swings', sets: 4, reps: 20, rest: '45s', burn: 150 },
    ],
    Cardio: [
      { name: 'Treadmill Incline Interval Walk', sets: 1, reps: 30, rest: '0s', burn: 280 },
      { name: 'Stationary Bike Sprint Intervals', sets: 1, reps: 25, rest: '0s', burn: 240 },
      { name: 'Jump Rope Sprints', sets: 5, reps: 100, rest: '30s', burn: 200 },
    ],
    Strength: [
      { name: 'Goblet Squats', sets: 4, reps: 12, rest: '60s', burn: 110 },
      { name: 'Dumbbell Overhead Press', sets: 4, reps: 10, rest: '60s', burn: 95 },
      { name: 'Bent-Over Dumbbell Rows', sets: 4, reps: 12, rest: '45s', burn: 105 },
    ],
    Yoga: [
      { name: 'Sun Salutations Flow', sets: 5, reps: 1, rest: '30s', burn: 85 },
      { name: 'Warrior II & Balance Sequence', sets: 3, reps: 45, rest: '30s', burn: 70 },
    ],
    Stretching: [
      { name: 'Full Body Mobility & Hamstring Stretch', sets: 1, reps: 15, rest: '15s', burn: 40 },
      { name: 'Lower Back & Hip Opener', sets: 1, reps: 15, rest: '15s', burn: 35 },
    ],
  };

  const currentExercises = workoutDatabase[category] || workoutDatabase.HIIT;
  const totalBurn = currentExercises.reduce((acc, curr) => acc + curr.burn, 0);

  const handleStartWorkout = () => {
    toast({
      title: '🚀 Workout Started!',
      description: `Target Burn: ~${totalBurn} kcal in ${category} routine.`,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold border border-cyan-500/20 mb-2">
              <Dumbbell className="h-3.5 w-3.5" /> Fat Loss & Muscle Retention Routine
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Weight Loss Workout Planner</h1>
            <p className="text-muted-foreground text-sm">
              Targeted exercise programs designed to maximize calorie burn while keeping muscle mass.
            </p>
          </div>

          <Button onClick={handleStartWorkout} className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold">
            <Play className="h-4 w-4 mr-2" /> Start Routine Now
          </Button>
        </div>

        {/* Filters Bar */}
        <Card className="border-cyan-500/30 bg-card/60 backdrop-blur-xl">
          <CardContent className="p-4 grid sm:grid-cols-2 gap-4 items-center">
            <div>
              <Label className="text-xs text-muted-foreground">Difficulty Level</Label>
              <Select value={level} onValueChange={(val: any) => setLevel(val)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner (Low Impact)</SelectItem>
                  <SelectItem value="intermediate">Intermediate (Standard)</SelectItem>
                  <SelectItem value="advanced">Advanced (High Burn)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-xs text-muted-foreground">Workout Category</Label>
              <Select value={category} onValueChange={(val: any) => setCategory(val)}>
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HIIT">HIIT Fat Burn</SelectItem>
                  <SelectItem value="Home">Home (No Equipment)</SelectItem>
                  <SelectItem value="Gym">Gym Weight Training</SelectItem>
                  <SelectItem value="Cardio">Cardio & Sprints</SelectItem>
                  <SelectItem value="Strength">Strength Retention</SelectItem>
                  <SelectItem value="Yoga">Yoga Fat-Burn Flow</SelectItem>
                  <SelectItem value="Stretching">Cool Down & Mobility</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Burn Summary Banner */}
        <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-teal-950/30 to-blue-950/40 border border-cyan-500/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground uppercase font-semibold">Estimated Calorie Burn</div>
            <div className="text-3xl font-extrabold text-cyan-400">~{totalBurn} kcal</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">Est. Duration</div>
            <div className="text-lg font-bold text-foreground">35 Mins</div>
          </div>
        </div>

        {/* Exercises List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <Zap className="h-5 w-5 text-teal-400" /> Exercises in {category} Routine ({currentExercises.length})
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            {currentExercises.map((ex, idx) => (
              <Card key={idx} className="border-border/60 bg-card/40 hover:border-cyan-500/40 transition-all">
                <CardHeader className="pb-2 flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-base font-bold">{ex.name}</CardTitle>
                    <CardDescription className="text-xs">Fat-burning exercise #{idx + 1}</CardDescription>
                  </div>
                  <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
                    ~{ex.burn} kcal
                  </Badge>
                </CardHeader>
                <CardContent className="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-border/40 text-center">
                  <div><span className="text-muted-foreground block">Sets</span><span className="font-bold text-foreground">{ex.sets}</span></div>
                  <div><span className="text-muted-foreground block">Reps / Sec</span><span className="font-bold text-foreground">{ex.reps}</span></div>
                  <div><span className="text-muted-foreground block">Rest</span><span className="font-bold text-teal-400">{ex.rest}</span></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default WeightLossWorkoutPlan;
