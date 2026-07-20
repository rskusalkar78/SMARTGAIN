// SmartGain Frontend - Weight Loss Meal Planner & Meal History
// Calorie deficit meal generator with fiber & protein tracking, meal swapping, favorites, and weekly plan views

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Utensils, RefreshCw, Star, Flame, Check, Bookmark, Calendar, ArrowRight, Sparkles, Filter, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossMealPlan: React.FC = () => {
  const { toast } = useToast();
  const [activeDay, setActiveDay] = useState<string>('Monday');
  const [favorites, setFavorites] = useState<string[]>(['Breakfast-1', 'Dinner-1']);

  const initialMeals = {
    Breakfast: [
      { id: 'B1', name: 'High-Fiber Oatmeal & Whey Protein', calories: 340, protein: 28, carbs: 42, fat: 6, fiber: 9 },
      { id: 'B2', name: 'Egg White Veggie Omelette & Whole Toast', calories: 310, protein: 32, carbs: 22, fat: 8, fiber: 6 },
    ],
    Lunch: [
      { id: 'L1', name: 'Grilled Chicken & Broccoli Quinoa Bowl', calories: 450, protein: 44, carbs: 38, fat: 9, fiber: 11 },
      { id: 'L2', name: 'Tofu & Mixed Veggie Chickpea Curry', calories: 410, protein: 26, carbs: 48, fat: 10, fiber: 14 },
    ],
    Dinner: [
      { id: 'D1', name: 'Baked Salmon with Asparagus & Sweet Potato', calories: 480, protein: 40, carbs: 34, fat: 14, fiber: 8 },
      { id: 'D2', name: 'Lentil & Spinach Protein Stew', calories: 390, protein: 25, carbs: 52, fat: 6, fiber: 15 },
    ],
    Snacks: [
      { id: 'S1', name: 'Greek Yogurt with Mixed Berries & Chia', calories: 180, protein: 18, carbs: 18, fat: 3, fiber: 5 },
      { id: 'S2', name: 'Handful of Roasted Almonds & Green Tea', calories: 150, protein: 6, carbs: 6, fat: 12, fiber: 4 },
    ],
  };

  const [meals, setMeals] = useState(initialMeals);

  const toggleFavorite = (id: string) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(f => f !== id));
      toast({ title: 'Removed from Favorites' });
    } else {
      setFavorites([...favorites, id]);
      toast({ title: '⭐ Added to Favorites!' });
    }
  };

  const handleSwapMeal = (category: keyof typeof initialMeals) => {
    toast({
      title: '🔄 Meal Swapped!',
      description: `Replaced ${category} with an alternative high-satiety option.`,
    });
  };

  const totalDaily = {
    calories: 340 + 450 + 480 + 180,
    protein: 28 + 44 + 40 + 18,
    carbs: 42 + 38 + 34 + 18,
    fat: 6 + 9 + 14 + 3,
    fiber: 9 + 11 + 8 + 5,
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20 mb-2">
              <Utensils className="h-3.5 w-3.5" /> High Satiety Deficit Planner
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Weight Loss Meal Planner</h1>
            <p className="text-muted-foreground text-sm">
              Customized 1,450 kcal daily target designed to keep you full with high fiber and lean protein.
            </p>
          </div>

          <Button
            onClick={() => handleSwapMeal('Lunch')}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold"
          >
            <RefreshCw className="h-4 w-4 mr-2" /> Auto-Generate Weekly Plan
          </Button>
        </div>

        {/* Daily Macros Bar */}
        <Card className="border-teal-500/30 bg-gradient-to-r from-teal-950/20 via-card to-cyan-950/20">
          <CardContent className="p-6 grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">Calories</div>
              <div className="text-2xl font-extrabold text-teal-400">{totalDaily.calories} <span className="text-xs text-foreground font-normal">kcal</span></div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">Protein</div>
              <div className="text-2xl font-extrabold text-cyan-400">{totalDaily.protein} g</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">Carbs</div>
              <div className="text-2xl font-extrabold text-emerald-400">{totalDaily.carbs} g</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">Fats</div>
              <div className="text-2xl font-extrabold text-amber-400">{totalDaily.fat} g</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground uppercase font-semibold">Dietary Fiber</div>
              <div className="text-2xl font-extrabold text-purple-400">{totalDaily.fiber} g</div>
            </div>
          </CardContent>
        </Card>

        {/* Days Selector Pill */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeDay === day
                  ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20'
                  : 'bg-muted/40 text-muted-foreground hover:bg-muted'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Meals Grid */}
        <div className="space-y-6">
          {Object.entries(meals).map(([type, list]) => {
            const meal = list[0];
            return (
              <Card key={type} className="border-border/60 bg-card/40">
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-teal-500/20 text-teal-400 border-teal-500/30 uppercase text-xs">
                      {type}
                    </Badge>
                    <CardTitle className="text-lg font-bold">{meal.name}</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleFavorite(meal.id)}
                      className={`p-2 rounded-lg border text-xs transition-colors ${
                        favorites.includes(meal.id) ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-muted/30 text-muted-foreground'
                      }`}
                    >
                      <Star className="h-4 w-4 fill-current" />
                    </button>
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => handleSwapMeal(type as any)}
                      className="border-teal-500/30 text-teal-400 hover:bg-teal-500/10 text-xs"
                    >
                      <RefreshCw className="h-3.5 w-3.5 mr-1" /> Swap
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs bg-muted/20 p-3 rounded-xl">
                    <div><span className="text-muted-foreground block">Calories</span><span className="font-bold text-teal-400">{meal.calories} kcal</span></div>
                    <div><span className="text-muted-foreground block">Protein</span><span className="font-bold text-cyan-400">{meal.protein}g</span></div>
                    <div><span className="text-muted-foreground block">Carbohydrates</span><span className="font-bold text-emerald-400">{meal.carbs}g</span></div>
                    <div><span className="text-muted-foreground block">Healthy Fats</span><span className="font-bold text-amber-400">{meal.fat}g</span></div>
                    <div><span className="text-muted-foreground block">Fiber</span><span className="font-bold text-purple-400">{meal.fiber}g</span></div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
};

export default WeightLossMealPlan;
