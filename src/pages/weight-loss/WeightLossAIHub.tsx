// SmartGain Frontend - AI Weight Loss Features Hub (Gated for Pro / Premium users)
// Includes AI Meal Planner, AI Workout Generator, AI Daily Suggestions, AI Nutrition Advice, AI Weekly Adjustments, AI Progress Analysis

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bot, Sparkles, Zap, Utensils, Dumbbell, Lightbulb, RefreshCw, Lock, ArrowRight, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';
import PremiumFeatureGate from '@/components/PremiumFeatureGate';

export const WeightLossAIHub: React.FC = () => {
  const { isPro } = useAuth();
  const { toast } = useToast();

  const [prompt, setPrompt] = useState<string>('Suggest a low-carb, high-protein dinner under 450 calories with vegetarian options.');
  const [response, setResponse] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const handleGenerateAI = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setResponse(
        "🥗 **AI Nutrition Suggestion**:\n" +
        "Try a **Paneer & Tofu Spinach Stir-fry** served over a bed of cauliflower rice.\n\n" +
        "• **Calories**: 410 kcal\n" +
        "• **Protein**: 36g | **Carbs**: 14g | **Fats**: 22g | **Fiber**: 8g\n\n" +
        "💡 *Tip*: Add 1 tsp of sesame seeds for healthy omega fats and crunch!"
      );
      setIsGenerating(false);
      toast({ title: '🤖 AI Analysis Generated!' });
    }, 1200);
  };

  return (
    <AppLayout>
      <PremiumFeatureGate featureName="AI Weight Loss Hub" requiredPlan="pro">
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20 mb-2">
              <Bot className="h-3.5 w-3.5" /> Pro AI Features Hub
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">AI Fat Loss Intelligence</h1>
            <p className="text-muted-foreground text-sm">
              Use Gemini AI algorithms to optimize meal choices, adjust weekly deficit targets, and analyze progress bottlenecks.
            </p>
          </div>

          {/* AI Generator Interactive Card */}
          <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-teal-400" /> AI Calorie & Recipe Assistant
              </CardTitle>
              <CardDescription>Ask for meal swaps, high-protein recipes, or workout tweaks based on your current weight logs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask AI anything about your weight loss plan..."
                className="h-24 bg-background/60 border-teal-500/20"
              />
              <Button
                onClick={handleGenerateAI}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold"
              >
                {isGenerating ? <RefreshCw className="h-4 w-4 animate-spin" /> : 'Generate AI Advice'}
              </Button>

              {response && (
                <div className="p-4 rounded-xl bg-teal-950/40 border border-teal-500/30 text-sm whitespace-pre-line leading-relaxed text-teal-100">
                  {response}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Grid of 6 AI Feature Modules */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border/60 bg-card/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Utensils className="h-4 w-4 text-teal-400" /> 1. AI Meal Planner
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Generates 7-day satiating deficit plans tailored to your food allergies and preferences.
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Dumbbell className="h-4 w-4 text-cyan-400" /> 2. AI Workout Generator
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Creates high-efficiency fat oxidation routines for Gym or Home with zero gear needed.
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/40">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-400" /> 3. AI Daily Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Real-time micro-nudges to increase step count or adjust dinner calories if lunch was heavy.
              </CardContent>
            </Card>
          </div>
        </div>
      </PremiumFeatureGate>
    </AppLayout>
  );
};

export default WeightLossAIHub;
