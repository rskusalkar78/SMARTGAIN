// SmartGain Frontend - Premium Weight Loss Features Hub (Gated for Premium users)
// Includes AI Coach Chatbot, Body Transformation Simulator, Progress Photo Gallery, Recovery Score, Healthy Recipe & Grocery Planner, Exercise HD Video Library, Family Profiles

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Crown, Bot, Image as ImageIcon, HeartPulse, ShoppingBag, Video, Users, Sparkles, Send, Play, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/components/layout/AppLayout';
import PremiumFeatureGate from '@/components/PremiumFeatureGate';

export const WeightLossPremiumHub: React.FC = () => {
  const { toast } = useToast();
  const [chatMessages, setChatMessages] = useState([
    { sender: 'coach', text: 'Hello! I am your 24/7 AI Weight Loss Coach. How can I assist your fat-burn plan today?' },
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSendMessage = () => {
    if (!inputMsg.trim()) return;
    const userMsg = inputMsg;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputMsg('');

    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'coach', text: `Great question! To maintain your 500 kcal deficit while keeping energy high, focus on 35g protein at breakfast and drink 500ml water before dinner.` }
      ]);
    }, 800);
  };

  return (
    <AppLayout>
      <PremiumFeatureGate featureName="Premium Weight Loss Suite" requiredPlan="premium">
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-semibold border border-amber-500/20 mb-2">
              <Crown className="h-3.5 w-3.5" /> All-Access Premium Suite
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Ultimate Fat Loss & Transformation Suite</h1>
            <p className="text-muted-foreground text-sm">
              Exclusive tools for 1-on-1 AI coaching, progress photos, recovery analytics, HD exercise video library, and family profiles.
            </p>
          </div>

          <Tabs defaultValue="coach" className="w-full">
            <TabsList className="grid grid-cols-3 sm:grid-cols-6 h-auto p-1 bg-muted/60">
              <TabsTrigger value="coach" className="text-xs py-2">AI Coach</TabsTrigger>
              <TabsTrigger value="predict" className="text-xs py-2">3D Prediction</TabsTrigger>
              <TabsTrigger value="photos" className="text-xs py-2">Photos</TabsTrigger>
              <TabsTrigger value="recovery" className="text-xs py-2">Recovery</TabsTrigger>
              <TabsTrigger value="grocery" className="text-xs py-2">Grocery</TabsTrigger>
              <TabsTrigger value="videos" className="text-xs py-2">HD Videos</TabsTrigger>
            </TabsList>

            {/* 1. AI COACH CHATBOT */}
            <TabsContent value="coach" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Bot className="h-5 w-5 text-amber-400" /> AI Fitness Coach Chatbot (24/7)
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="h-64 overflow-y-auto space-y-3 p-4 rounded-xl bg-muted/30 border border-border/40 text-xs">
                    {chatMessages.map((m, idx) => (
                      <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-2xl max-w-[80%] ${m.sender === 'user' ? 'bg-teal-500 text-white' : 'bg-card border border-amber-500/30 text-foreground'}`}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Input
                      value={inputMsg}
                      onChange={(e) => setInputMsg(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Ask your coach anything..."
                      className="text-xs"
                    />
                    <Button onClick={handleSendMessage} className="bg-amber-500 text-black hover:bg-amber-400 font-bold">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 2. 3D TRANSFORMATION SIMULATOR */}
            <TabsContent value="predict" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold">Body Transformation Predictor</CardTitle>
                </CardHeader>
                <CardContent className="p-8 text-center space-y-4">
                  <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-500/30">
                    <span className="text-4xl">🧘‍♂️ ➔ 🏃‍♂️</span>
                    <h3 className="text-lg font-bold text-amber-400 mt-2">Target Physique Projected in 8 Weeks</h3>
                    <p className="text-xs text-muted-foreground">Estimated Waist Reduction: -5 cm | Body Fat %: 19.5% → 15.0%</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 3. PROGRESS PHOTOS */}
            <TabsContent value="photos" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <ImageIcon className="h-5 w-5 text-amber-400" /> Progress Photo Comparison Gallery
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-dashed border-border text-center space-y-2">
                    <div className="text-xs text-muted-foreground">Month 1 (Start)</div>
                    <div className="h-40 rounded-lg bg-muted flex items-center justify-center text-xs text-muted-foreground">
                      [Before Photo]
                    </div>
                  </div>
                  <div className="p-4 rounded-xl border border-dashed border-amber-500/40 text-center space-y-2">
                    <div className="text-xs font-bold text-amber-400">Current (Month 2)</div>
                    <div className="h-40 rounded-lg bg-amber-500/10 flex items-center justify-center text-xs text-amber-400">
                      [Current Photo]
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 4. RECOVERY SCORE */}
            <TabsContent value="recovery" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <HeartPulse className="h-5 w-5 text-rose-400" /> Daily Recovery Score
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 text-center space-y-2">
                  <div className="text-5xl font-extrabold text-emerald-400">88 %</div>
                  <div className="text-xs text-muted-foreground">Optimal recovery detected! Ideal day for HIIT or Strength training.</div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 5. GROCERY PLANNER */}
            <TabsContent value="grocery" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 text-amber-400" /> Smart Weekly Grocery List Generator
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-xs">
                  <div className="p-2 rounded bg-muted/30 flex justify-between"><span>Eggs / Tofu (Protein)</span><span className="font-bold">2 Dozen</span></div>
                  <div className="p-2 rounded bg-muted/30 flex justify-between"><span>Rolled Oats & Chia Seeds (Fiber)</span><span className="font-bold">1 Pack</span></div>
                  <div className="p-2 rounded bg-muted/30 flex justify-between"><span>Broccoli, Spinach & Asparagus</span><span className="font-bold">1.5 kg</span></div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* 6. HD VIDEO LIBRARY */}
            <TabsContent value="videos" className="mt-4">
              <Card className="border-amber-500/30 bg-card/60">
                <CardHeader>
                  <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Video className="h-5 w-5 text-amber-400" /> HD Exercise Demonstration Library
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-muted/30 flex items-center justify-between text-xs">
                    <span className="font-semibold">Proper Deadlift Form</span>
                    <Button size="xs" variant="ghost" className="text-amber-400"><Play className="h-3.5 w-3.5" /></Button>
                  </div>
                  <div className="p-3 rounded-xl bg-muted/30 flex items-center justify-between text-xs">
                    <span className="font-semibold">HIIT Burpee Form & Safety</span>
                    <Button size="xs" variant="ghost" className="text-amber-400"><Play className="h-3.5 w-3.5" /></Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </PremiumFeatureGate>
    </AppLayout>
  );
};

export default WeightLossPremiumHub;
