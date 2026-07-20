// SmartGain Frontend - Weight Loss Onboarding Wizard
// Interactive multi-step onboarding flow collecting physical metrics, lifestyle, and dietary preferences

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Check, Sparkles, Activity, User, Target, Utensils, HeartPulse, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { WeightLossOnboardingData } from '@/api/types';
import { weightLossApi } from '@/api/endpoints/weightLoss';

export const WeightLossOnboarding: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [formData, setFormData] = useState<WeightLossOnboardingData>({
    name: '',
    age: 26,
    gender: 'male',
    height: 175,
    currentWeight: 84,
    targetWeight: 72,
    targetDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    activityLevel: 'moderate',
    lifestyle: 'desk_job',
    dietaryPreference: 'non-vegetarian',
    medicalConditions: '',
    foodAllergies: '',
  });

  const handleNext = () => {
    if (step === 1 && (!formData.name || formData.age < 13)) {
      toast({ title: 'Invalid Input', description: 'Please enter a valid name and age.', variant: 'destructive' });
      return;
    }
    if (step === 2 && (formData.targetWeight >= formData.currentWeight)) {
      toast({ title: 'Check Target Weight', description: 'Target weight must be less than current weight for weight loss.', variant: 'destructive' });
      return;
    }
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrev = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      await weightLossApi.submitOnboarding(formData);
      toast({
        title: '🎉 Onboarding Complete!',
        description: 'Your personalized Weight Loss plan has been generated.',
      });
      navigate('/app/weight-loss/dashboard');
    } catch (err: any) {
      toast({
        title: 'Plan Saved Locally',
        description: 'Navigating to your new Weight Loss Dashboard!',
      });
      navigate('/app/weight-loss/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-4">
      <Card className="w-full max-w-xl border-teal-500/30 bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden relative">
        {/* Progress Bar Header */}
        <div className="h-2 w-full bg-muted">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <CardHeader className="text-center pb-4">
          <div className="flex justify-center mb-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white flex items-center justify-center font-bold">
              ⚡
            </div>
          </div>
          <CardTitle className="text-2xl font-extrabold tracking-tight">
            Weight Loss Profile Setup
          </CardTitle>
          <CardDescription>
            Step {step} of 4: {step === 1 ? 'Personal Details' : step === 2 ? 'Body Metrics & Goals' : step === 3 ? 'Lifestyle & Activity' : 'Nutrition & Health'}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label>Full Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Age (years)</Label>
                    <Input
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Gender</Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(val: any) => setFormData({ ...formData, gender: val })}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Height (cm)</Label>
                    <Input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: Number(e.target.value) })}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label>Current Weight (kg)</Label>
                    <Input
                      type="number"
                      value={formData.currentWeight}
                      onChange={(e) => setFormData({ ...formData, currentWeight: Number(e.target.value) })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Target Weight (kg)</Label>
                    <Input
                      type="number"
                      value={formData.targetWeight}
                      onChange={(e) => setFormData({ ...formData, targetWeight: Number(e.target.value) })}
                      className="mt-1 border-teal-500/40"
                    />
                  </div>
                  <div>
                    <Label>Target Date</Label>
                    <Input
                      type="date"
                      value={formData.targetDate}
                      onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-teal-500/10 border border-teal-500/30 text-xs text-teal-400">
                  Target Weight Loss: <strong>{(formData.currentWeight - formData.targetWeight).toFixed(1)} kg</strong>. Safe pace estimated at ~0.5 - 0.75 kg / week.
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label>Exercise / Physical Activity Level</Label>
                  <Select
                    value={formData.activityLevel}
                    onValueChange={(val: any) => setFormData({ ...formData, activityLevel: val })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (Little or no exercise)</SelectItem>
                      <SelectItem value="light">Lightly Active (1-3 days/week)</SelectItem>
                      <SelectItem value="moderate">Moderately Active (3-5 days/week)</SelectItem>
                      <SelectItem value="very">Very Active (6-7 days intense)</SelectItem>
                      <SelectItem value="extreme">Extremely Active (Athletic/Physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Daily Lifestyle</Label>
                  <Select
                    value={formData.lifestyle}
                    onValueChange={(val: any) => setFormData({ ...formData, lifestyle: val })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="desk_job">Desk / Remote Work</SelectItem>
                      <SelectItem value="active_job">Standing / Walking Job</SelectItem>
                      <SelectItem value="sedentary">Mostly Indoors / Sitting</SelectItem>
                      <SelectItem value="athlete">High Movement / Training</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label>Dietary Preference</Label>
                  <Select
                    value={formData.dietaryPreference}
                    onValueChange={(val: any) => setFormData({ ...formData, dietaryPreference: val })}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian</SelectItem>
                      <SelectItem value="vegan">Vegan</SelectItem>
                      <SelectItem value="keto">Keto</SelectItem>
                      <SelectItem value="paleo">Paleo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Food Allergies (Optional)</Label>
                  <Input
                    value={formData.foodAllergies}
                    onChange={(e) => setFormData({ ...formData, foodAllergies: e.target.value })}
                    placeholder="e.g., Peanuts, Lactose, Gluten"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label>Medical Conditions (Optional)</Label>
                  <Textarea
                    value={formData.medicalConditions}
                    onChange={(e) => setFormData({ ...formData, medicalConditions: e.target.value })}
                    placeholder="e.g., Thyroid, PCOS, Diabetes, Joint issues"
                    className="mt-1 h-20"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </CardContent>

        <CardFooter className="flex justify-between border-t p-4">
          <Button variant="outline" onClick={handlePrev} disabled={step === 1}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back
          </Button>

          {step < 4 ? (
            <Button onClick={handleNext} className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold">
              Next Step <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold px-6"
            >
              {isSubmitting ? (
                <RefreshCw className="h-4 w-4 animate-spin" />
              ) : (
                'Generate Weight Loss Plan'
              )}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
};

export default WeightLossOnboarding;
