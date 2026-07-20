// SmartGain Frontend - 8 Precision Weight Loss Calculators
// Interactive calculators for BMI, BMR, Calorie Deficit, Target Weight, Water Intake, Protein, Body Fat, Ideal Weight

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, Activity, Flame, Droplets, Target, Scale, Zap, Info, ArrowRight, HeartPulse
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossCalculators: React.FC = () => {
  // Shared metric state
  const [age, setAge] = useState<number>(26);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [height, setHeight] = useState<number>(175);
  const [weight, setWeight] = useState<number>(85);
  const [targetWeight, setTargetWeight] = useState<number>(72);
  const [waist, setWaist] = useState<number>(92);
  const [neck, setNeck] = useState<number>(38);
  const [hip, setHip] = useState<number>(100);
  const [activity, setActivity] = useState<string>('moderate');

  // Calculations
  const heightM = height / 100;
  const bmi = heightM > 0 ? parseFloat((weight / (heightM * heightM)).toFixed(1)) : 0;

  // BMR (Mifflin-St Jeor)
  const bmr = Math.round(
    gender === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161
  );

  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
    extreme: 1.9,
  };

  const tdee = Math.round(bmr * (activityMultipliers[activity] || 1.55));
  const dailyDeficit = 500; // Standard safe 500 kcal deficit (~0.5kg/week loss)
  const targetCalories = Math.max(1200, tdee - dailyDeficit);
  const weightToLose = Math.max(0, weight - targetWeight);
  const weeksToTarget = Math.ceil(weightToLose / 0.5);

  // Water Intake (35 ml / kg + 500ml for exercise)
  const waterIntakeMl = Math.round(weight * 35 + 500);

  // Protein target for fat loss muscle retention (1.8g to 2.2g per kg)
  const proteinGrams = Math.round(weight * 2.0);

  // Body Fat % (US Navy Formula estimate)
  const bodyFatEstimate = (() => {
    if (gender === 'male') {
      const val = 86.010 * Math.log10(Math.max(1, waist - neck)) - 70.041 * Math.log10(height) + 36.76;
      return isNaN(val) ? 20 : parseFloat(val.toFixed(1));
    } else {
      const val = 163.205 * Math.log10(Math.max(1, waist + hip - neck)) - 97.684 * Math.log10(height) - 78.387;
      return isNaN(val) ? 28 : parseFloat(val.toFixed(1));
    }
  })();

  // Ideal Weight (Devine Formula)
  const idealWeight = Math.round(
    gender === 'male'
      ? 50 + 2.3 * Math.max(0, (height / 2.54) - 60)
      : 45.5 + 2.3 * Math.max(0, (height / 2.54) - 60)
  );

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20">
            <Calculator className="h-3.5 w-3.5" /> 8 Precision Weight Loss Calculators
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Metabolic & Fat Loss Calculators
          </h1>
          <p className="text-muted-foreground text-sm">
            Calculate your exact BMR, TDEE, Calorie Deficit, Body Fat %, and Protein needs based on validated sports science formulas.
          </p>
        </div>

        {/* Global Inputs Bar */}
        <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold flex items-center justify-between">
              <span>Your Body Inputs</span>
              <span className="text-xs text-muted-foreground">Adjust numbers to update all 8 calculators live</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            <div>
              <Label className="text-xs text-muted-foreground">Age</Label>
              <Input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="mt-1 h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Gender</Label>
              <Select value={gender} onValueChange={(val: any) => setGender(val)}>
                <SelectTrigger className="mt-1 h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Height (cm)</Label>
              <Input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="mt-1 h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Weight (kg)</Label>
              <Input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="mt-1 h-9 text-sm" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Target (kg)</Label>
              <Input type="number" value={targetWeight} onChange={(e) => setTargetWeight(Number(e.target.value))} className="mt-1 h-9 text-sm border-teal-500/40" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Activity</Label>
              <Select value={activity} onValueChange={setActivity}>
                <SelectTrigger className="mt-1 h-9 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="very">Very Active</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabbed Calculators Display */}
        <Tabs defaultValue="bmi" className="w-full">
          <TabsList className="grid grid-cols-4 sm:grid-cols-8 h-auto p-1 bg-muted/60">
            <TabsTrigger value="bmi" className="text-xs py-2">BMI</TabsTrigger>
            <TabsTrigger value="bmr" className="text-xs py-2">BMR</TabsTrigger>
            <TabsTrigger value="deficit" className="text-xs py-2">Deficit</TabsTrigger>
            <TabsTrigger value="target" className="text-xs py-2">Target</TabsTrigger>
            <TabsTrigger value="water" className="text-xs py-2">Water</TabsTrigger>
            <TabsTrigger value="protein" className="text-xs py-2">Protein</TabsTrigger>
            <TabsTrigger value="bodyfat" className="text-xs py-2">Body Fat</TabsTrigger>
            <TabsTrigger value="ideal" className="text-xs py-2">Ideal Wt</TabsTrigger>
          </TabsList>

          {/* 1. BMI CALCULATOR */}
          <TabsContent value="bmi" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Scale className="h-5 w-5 text-teal-400" /> 1. Body Mass Index (BMI) Calculator
                </CardTitle>
                <CardDescription>Evaluates body mass based on height and weight ratio.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-950/30 to-cyan-950/30 border border-teal-500/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase font-semibold">Your BMI Score</div>
                    <div className="text-4xl font-extrabold text-teal-400">{bmi}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Category</div>
                    <div className="text-lg font-bold text-foreground">
                      {bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal Weight' : bmi < 30 ? 'Overweight' : 'Obese'}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground leading-relaxed">
                  * Normal range for adults is 18.5 - 24.9 kg/m². A higher BMI indicates a good candidate for structured calorie deficit planning.
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 2. BMR CALCULATOR */}
          <TabsContent value="bmr" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Flame className="h-5 w-5 text-teal-400" /> 2. Basal Metabolic Rate (BMR) & TDEE
                </CardTitle>
                <CardDescription>Energy required at total rest vs daily active expenditure.</CardDescription>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <div className="text-xs text-muted-foreground">BMR (Basal Rate)</div>
                  <div className="text-3xl font-bold text-teal-400">{bmr} <span className="text-sm text-foreground">kcal/day</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Calories burned doing absolutely nothing (comatose state).</p>
                </div>
                <div className="p-4 rounded-xl bg-card border border-border/50">
                  <div className="text-xs text-muted-foreground">TDEE (Total Daily Energy)</div>
                  <div className="text-3xl font-bold text-cyan-400">{tdee} <span className="text-sm text-foreground">kcal/day</span></div>
                  <p className="text-xs text-muted-foreground mt-2">Calories burned including daily activity & exercise.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 3. DEFICIT CALCULATOR */}
          <TabsContent value="deficit" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Target className="h-5 w-5 text-teal-400" /> 3. Daily Calorie Deficit Calculator
                </CardTitle>
                <CardDescription>Determines target intake for safe fat loss.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 rounded-2xl bg-gradient-to-r from-teal-950/40 to-cyan-950/40 border border-teal-500/30 space-y-4">
                  <div className="flex justify-between items-center border-b border-teal-500/20 pb-3">
                    <span className="text-sm text-muted-foreground">Maintenance (TDEE):</span>
                    <span className="font-bold text-lg">{tdee} kcal</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-teal-500/20 pb-3">
                    <span className="text-sm text-muted-foreground">Recommended Deficit:</span>
                    <span className="font-bold text-lg text-rose-400">-500 kcal / day</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-sm font-bold">Daily Weight Loss Calorie Target:</span>
                    <span className="text-3xl font-extrabold text-teal-400">{targetCalories} kcal</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 4. TARGET WEIGHT CALCULATOR */}
          <TabsContent value="target" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Activity className="h-5 w-5 text-teal-400" /> 4. Target Weight Timeframe Calculator
                </CardTitle>
                <CardDescription>Estimates exact weeks to achieve your target weight safely.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-card border border-border/50">
                    <div className="text-xs text-muted-foreground">Weight To Shed</div>
                    <div className="text-3xl font-bold text-teal-400">{weightToLose} kg</div>
                  </div>
                  <div className="p-4 rounded-xl bg-card border border-border/50">
                    <div className="text-xs text-muted-foreground">Estimated Weeks</div>
                    <div className="text-3xl font-bold text-cyan-400">~{weeksToTarget} Weeks</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 5. WATER INTAKE CALCULATOR */}
          <TabsContent value="water" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-cyan-400" /> 5. Daily Water Intake Calculator
                </CardTitle>
                <CardDescription>Hydration requirements to optimize metabolic fat oxidation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/40 to-blue-950/40 border border-cyan-500/30 text-center space-y-2">
                  <div className="text-xs text-muted-foreground uppercase font-semibold">Recommended Daily Hydration</div>
                  <div className="text-4xl font-extrabold text-cyan-400">{waterIntakeMl} ml <span className="text-lg text-foreground">({(waterIntakeMl / 1000).toFixed(2)} Liters)</span></div>
                  <p className="text-xs text-muted-foreground">Drink 500ml upon waking and 250ml before every meal.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 6. PROTEIN INTAKE CALCULATOR */}
          <TabsContent value="protein" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Zap className="h-5 w-5 text-amber-400" /> 6. Protein Intake Calculator
                </CardTitle>
                <CardDescription>Muscle preservation target during calorie deficit dieting.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-950/30 to-teal-950/30 border border-amber-500/30 text-center space-y-2">
                  <div className="text-xs text-muted-foreground uppercase font-semibold">Recommended Daily Protein</div>
                  <div className="text-4xl font-extrabold text-amber-400">{proteinGrams} g / day</div>
                  <p className="text-xs text-muted-foreground">Based on 2.0g protein per kg of body weight for lean tissue retention.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 7. BODY FAT ESTIMATOR */}
          <TabsContent value="bodyfat" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <HeartPulse className="h-5 w-5 text-rose-400" /> 7. US Navy Body Fat Estimator
                </CardTitle>
                <CardDescription>Circumference-based body fat percentage estimate.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <Label className="text-xs text-muted-foreground">Waist (cm)</Label>
                    <Input type="number" value={waist} onChange={(e) => setWaist(Number(e.target.value))} className="mt-1" />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Neck (cm)</Label>
                    <Input type="number" value={neck} onChange={(e) => setNeck(Number(e.target.value))} className="mt-1" />
                  </div>
                  {gender === 'female' && (
                    <div>
                      <Label className="text-xs text-muted-foreground">Hip (cm)</Label>
                      <Input type="number" value={hip} onChange={(e) => setHip(Number(e.target.value))} className="mt-1" />
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-card border border-border/50 flex items-center justify-between">
                  <span className="text-sm font-semibold">Estimated Body Fat:</span>
                  <span className="text-3xl font-extrabold text-rose-400">{bodyFatEstimate}%</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 8. IDEAL WEIGHT CALCULATOR */}
          <TabsContent value="ideal" className="mt-4">
            <Card className="border-teal-500/20 bg-card/40">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-2">
                  <Target className="h-5 w-5 text-emerald-400" /> 8. Ideal Body Weight Calculator
                </CardTitle>
                <CardDescription>Devine formula reference weight for your height and gender.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-teal-950/40 border border-emerald-500/30 text-center space-y-2">
                  <div className="text-xs text-muted-foreground uppercase font-semibold">Ideal Weight (Devine Formula)</div>
                  <div className="text-4xl font-extrabold text-emerald-400">{idealWeight} kg</div>
                  <p className="text-xs text-muted-foreground">A healthy aesthetic benchmark for long-term weight management.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default WeightLossCalculators;
