import React, { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ModuleProvider } from "@/contexts/ModuleContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import ErrorBoundary from "@/components/ErrorBoundary";
import PageLoader from "@/components/ui/PageLoader";

// Weight Gain Module Lazy Pages
const Index = React.lazy(() => import("./pages/Index").then(module => ({ default: module.Index })));
const Login = React.lazy(() => import("./pages/Login").then(module => ({ default: module.Login })));
const Register = React.lazy(() => import("./pages/Register").then(module => ({ default: module.Register })));
const Dashboard = React.lazy(() => import("./pages/Dashboard").then(module => ({ default: module.Dashboard })));
const Nutrition = React.lazy(() => import("./pages/Nutrition").then(module => ({ default: module.Nutrition })));
const Workout = React.lazy(() => import("./pages/Workout").then(module => ({ default: module.Workout })));
const Progress = React.lazy(() => import("./pages/Progress").then(module => ({ default: module.Progress })));
const WeightHistory = React.lazy(() => import("./pages/WeightHistory").then(module => ({ default: module.WeightHistory })));
const MealPlan = React.lazy(() => import("./pages/MealPlan").then(module => ({ default: module.MealPlan })));
const WorkoutPlan = React.lazy(() => import("./pages/WorkoutPlan").then(module => ({ default: module.WorkoutPlan })));
const Profile = React.lazy(() => import("./pages/Profile").then(module => ({ default: module.Profile })));
const Pricing = React.lazy(() => import("./pages/Pricing").then(module => ({ default: module.Pricing })));
const PaymentSuccess = React.lazy(() => import("./pages/PaymentSuccess").then(module => ({ default: module.PaymentSuccess })));
const PaymentFailed = React.lazy(() => import("./pages/PaymentFailed").then(module => ({ default: module.PaymentFailed })));
const NotFound = React.lazy(() => import("./pages/NotFound").then(module => ({ default: module.NotFound })));

// Weight Loss Module Lazy Pages
const WeightLossLanding = React.lazy(() => import("./pages/weight-loss/WeightLossLanding").then(m => ({ default: m.WeightLossLanding })));
const WeightLossPricing = React.lazy(() => import("./pages/weight-loss/WeightLossPricing").then(m => ({ default: m.WeightLossPricing })));
const WeightLossOnboarding = React.lazy(() => import("./pages/weight-loss/WeightLossOnboarding").then(m => ({ default: m.WeightLossOnboarding })));
const WeightLossCalculators = React.lazy(() => import("./pages/weight-loss/WeightLossCalculators").then(m => ({ default: m.WeightLossCalculators })));
const WeightLossDashboard = React.lazy(() => import("./pages/weight-loss/WeightLossDashboard").then(m => ({ default: m.WeightLossDashboard })));
const WeightLossMealPlan = React.lazy(() => import("./pages/weight-loss/WeightLossMealPlan").then(m => ({ default: m.WeightLossMealPlan })));
const WeightLossWorkoutPlan = React.lazy(() => import("./pages/weight-loss/WeightLossWorkoutPlan").then(m => ({ default: m.WeightLossWorkoutPlan })));
const WeightLossTrackers = React.lazy(() => import("./pages/weight-loss/WeightLossTrackers").then(m => ({ default: m.WeightLossTrackers })));
const WeightLossProgress = React.lazy(() => import("./pages/weight-loss/WeightLossProgress").then(m => ({ default: m.WeightLossProgress })));
const WeightLossAnalytics = React.lazy(() => import("./pages/weight-loss/WeightLossAnalytics").then(m => ({ default: m.WeightLossAnalytics })));
const WeightLossAIHub = React.lazy(() => import("./pages/weight-loss/WeightLossAIHub").then(m => ({ default: m.WeightLossAIHub })));
const WeightLossPremiumHub = React.lazy(() => import("./pages/weight-loss/WeightLossPremiumHub").then(m => ({ default: m.WeightLossPremiumHub })));
const WeightLossProfile = React.lazy(() => import("./pages/weight-loss/WeightLossProfile").then(m => ({ default: m.WeightLossProfile })));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <ThemeProvider defaultTheme="system">
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ModuleProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    {/* Weight Gain Public Routes */}
                    <Route path="/" element={<Index />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/payment/success" element={<PaymentSuccess />} />
                    <Route path="/payment/failed" element={<PaymentFailed />} />

                    {/* Weight Loss Public Routes */}
                    <Route path="/weight-loss" element={<WeightLossLanding />} />
                    <Route path="/weight-loss/pricing" element={<WeightLossPricing />} />
                    <Route path="/weight-loss/onboarding" element={<WeightLossOnboarding />} />
                    <Route path="/weight-loss/calculators" element={<WeightLossCalculators />} />

                    {/* Weight Gain Protected Routes */}
                    <Route path="/app/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                    <Route path="/app/nutrition/log" element={<ProtectedRoute><Nutrition /></ProtectedRoute>} />
                    <Route path="/app/workout/log" element={<ProtectedRoute><Workout /></ProtectedRoute>} />
                    <Route path="/app/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
                    <Route path="/app/weight-history" element={<ProtectedRoute><WeightHistory /></ProtectedRoute>} />
                    <Route path="/app/nutrition/plan" element={<ProtectedRoute><MealPlan /></ProtectedRoute>} />
                    <Route path="/app/workout/plan" element={<ProtectedRoute><WorkoutPlan /></ProtectedRoute>} />
                    <Route path="/app/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                    {/* Weight Loss Protected Routes */}
                    <Route path="/app/weight-loss/dashboard" element={<ProtectedRoute><WeightLossDashboard /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/nutrition/plan" element={<ProtectedRoute><WeightLossMealPlan /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/nutrition/log" element={<ProtectedRoute><WeightLossMealPlan /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/workout/plan" element={<ProtectedRoute><WeightLossWorkoutPlan /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/workout/log" element={<ProtectedRoute><WeightLossWorkoutPlan /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/trackers" element={<ProtectedRoute><WeightLossTrackers /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/progress" element={<ProtectedRoute><WeightLossProgress /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/analytics" element={<ProtectedRoute><WeightLossAnalytics /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/ai-hub" element={<ProtectedRoute><WeightLossAIHub /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/premium-hub" element={<ProtectedRoute><WeightLossPremiumHub /></ProtectedRoute>} />
                    <Route path="/app/weight-loss/profile" element={<ProtectedRoute><WeightLossProfile /></ProtectedRoute>} />

                    {/* Catch-all */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </ModuleProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
