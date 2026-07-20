// SmartGain Frontend - Smart Weight Loss Notifications Component
// Handles Meal, Workout, Water, Sleep, and Weekly Performance Reminders

import React, { useState } from 'react';
import { Bell, Check, Clock, Droplets, Utensils, Dumbbell, Moon, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';

export const WeightLossNotifications: React.FC = () => {
  const { toast } = useToast();
  const [preferences, setPreferences] = useState({
    mealReminder: true,
    workoutReminder: true,
    waterReminder: true,
    sleepReminder: false,
    weeklySummary: true,
  });

  const togglePref = (key: keyof typeof preferences) => {
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    toast({
      title: 'Notification Settings Updated',
      description: `Smart reminders for ${key} have been updated.`,
    });
  };

  return (
    <Card className="border-teal-500/30 bg-card/60">
      <CardHeader>
        <CardTitle className="text-base font-bold flex items-center gap-2">
          <Bell className="h-5 w-5 text-teal-400" /> Smart Weight Loss Notifications
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-xs">
        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
          <span className="flex items-center gap-2 font-medium">
            <Utensils className="h-4 w-4 text-teal-400" /> Meal Reminders
          </span>
          <Switch checked={preferences.mealReminder} onCheckedChange={() => togglePref('mealReminder')} />
        </div>

        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
          <span className="flex items-center gap-2 font-medium">
            <Dumbbell className="h-4 w-4 text-cyan-400" /> Workout Reminders
          </span>
          <Switch checked={preferences.workoutReminder} onCheckedChange={() => togglePref('workoutReminder')} />
        </div>

        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
          <span className="flex items-center gap-2 font-medium">
            <Droplets className="h-4 w-4 text-sky-400" /> Water Intake Reminders
          </span>
          <Switch checked={preferences.waterReminder} onCheckedChange={() => togglePref('waterReminder')} />
        </div>

        <div className="flex items-center justify-between p-2 rounded bg-muted/20">
          <span className="flex items-center gap-2 font-medium">
            <Moon className="h-4 w-4 text-purple-400" /> Sleep Hygiene Reminders
          </span>
          <Switch checked={preferences.sleepReminder} onCheckedChange={() => togglePref('sleepReminder')} />
        </div>
      </CardContent>
    </Card>
  );
};

export default WeightLossNotifications;
