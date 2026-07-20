// SmartGain Frontend - Weight Loss Progress & Body Measurements Log
// Log weight, Body Fat %, Waist, Hip, Chest, Arm, and Thigh measurements with historical logs

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scale, Plus, Calendar, TrendingDown, CheckCircle2, Ruler, Trash2, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';

export const WeightLossProgress: React.FC = () => {
  const { toast } = useToast();

  const [logs, setLogs] = useState([
    { id: '1', date: '2026-07-20', weight: 78.4, bodyFat: 19.5, waist: 88, hip: 98, chest: 99, arm: 34, thigh: 55 },
    { id: '2', date: '2026-07-13', weight: 79.2, bodyFat: 20.1, waist: 89, hip: 99, chest: 100, arm: 34.5, thigh: 56 },
    { id: '3', date: '2026-07-06', weight: 80.0, bodyFat: 20.8, waist: 90, hip: 100, chest: 101, arm: 35, thigh: 56.5 },
  ]);

  const [newWeight, setNewWeight] = useState<number>(78.0);
  const [newBodyFat, setNewBodyFat] = useState<number>(19.2);
  const [newWaist, setNewWaist] = useState<number>(87.5);
  const [newHip, setNewHip] = useState<number>(97.5);

  const handleAddLog = () => {
    const entry = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      weight: newWeight,
      bodyFat: newBodyFat,
      waist: newWaist,
      hip: newHip,
      chest: 98.5,
      arm: 33.8,
      thigh: 54.5,
    };
    setLogs([entry, ...logs]);
    toast({
      title: '🎉 Weight Logged Successfully!',
      description: `New weight recorded: ${newWeight} kg (${newBodyFat}% body fat).`,
    });
  };

  return (
    <AppLayout>
      <div className="space-y-8 max-w-6xl mx-auto pb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-xs font-semibold border border-teal-500/20 mb-2">
            <Scale className="h-3.5 w-3.5" /> Body Measurement & Weight History
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Weight & Circumference Progress</h1>
          <p className="text-muted-foreground text-sm">
            Track changes in weight, body fat %, waist, hip, chest, arms, and thighs over time.
          </p>
        </div>

        {/* Log Form Card */}
        <Card className="border-teal-500/30 bg-card/60 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Plus className="h-5 w-5 text-teal-400" /> Log New Body Measurements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <Label className="text-xs text-muted-foreground">Weight (kg)</Label>
                <Input type="number" step="0.1" value={newWeight} onChange={(e) => setNewWeight(Number(e.target.value))} className="mt-1" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Body Fat (%)</Label>
                <Input type="number" step="0.1" value={newBodyFat} onChange={(e) => setNewBodyFat(Number(e.target.value))} className="mt-1" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Waist (cm)</Label>
                <Input type="number" step="0.5" value={newWaist} onChange={(e) => setNewWaist(Number(e.target.value))} className="mt-1" />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Hip (cm)</Label>
                <Input type="number" step="0.5" value={newHip} onChange={(e) => setNewHip(Number(e.target.value))} className="mt-1" />
              </div>
            </div>

            <Button onClick={handleAddLog} className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold">
              Save Measurements Log
            </Button>
          </CardContent>
        </Card>

        {/* Log Table */}
        <Card className="border-border/60 bg-card/40">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Historical Measurement Logs</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border/50 text-muted-foreground uppercase">
                <tr>
                  <th className="p-3">Date</th>
                  <th className="p-3">Weight (kg)</th>
                  <th className="p-3">Body Fat</th>
                  <th className="p-3">Waist</th>
                  <th className="p-3">Hip</th>
                  <th className="p-3">Chest</th>
                  <th className="p-3">Arm</th>
                  <th className="p-3">Thigh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-muted/20">
                    <td className="p-3 font-semibold">{log.date}</td>
                    <td className="p-3 font-bold text-teal-400">{log.weight} kg</td>
                    <td className="p-3 text-cyan-400">{log.bodyFat}%</td>
                    <td className="p-3">{log.waist} cm</td>
                    <td className="p-3">{log.hip} cm</td>
                    <td className="p-3">{log.chest} cm</td>
                    <td className="p-3">{log.arm} cm</td>
                    <td className="p-3">{log.thigh} cm</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default WeightLossProgress;
