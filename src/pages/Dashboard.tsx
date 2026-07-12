// SmartGain Frontend - Dashboard Page
// Main user interface displaying personalized data and quick actions

import AppLayout from '@/components/layout/AppLayout';
import { useDashboard } from '@/hooks/useDashboard';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import StatsOverview from '@/components/dashboard/StatsOverview';
import TodaySummary from '@/components/dashboard/TodaySummary';
import QuickActions from '@/components/dashboard/QuickActions';
import WeeklyProgress from '@/components/dashboard/WeeklyProgress';
import WeeklyCalories from '@/components/dashboard/WeeklyCalories';
import { MonthlyProgress } from '@/components/dashboard/MonthlyProgress';

export function Dashboard() {
  const navigate = useNavigate();
  const { data, isLoading, isError, error, refetch } = useDashboard();

  // Loading state with skeleton loaders (Req 4.5)
  if (isLoading) {
    return (
      <AppLayout>
        <div className="space-y-6 animate-pulse">
          {/* Dashboard Header Skeleton */}
          <div className="space-y-2">
            <Skeleton className="h-9 w-64 bg-muted/60" />
            <Skeleton className="h-4 w-48 bg-muted/60" />
          </div>

          {/* StatsOverview Skeleton */}
          <div className="grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="border border-border/50">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-28 bg-muted/60" />
                    <Skeleton className="h-8 w-8 rounded-full bg-muted/60" />
                  </div>
                  <Skeleton className="h-8 w-20 bg-muted/60" />
                  <Skeleton className="h-3 w-36 bg-muted/60" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Grid Layout: TodaySummary and QuickActions Skeleton */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* TodaySummary Card Skeleton */}
            <Card className="border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle><Skeleton className="h-6 w-36 bg-muted/60" /></CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-24 bg-muted/60" />
                  <Skeleton className="h-4 w-16 bg-muted/60" />
                </div>
                <Skeleton className="h-4 w-full rounded-full bg-muted/60" />
                <div className="grid grid-cols-3 gap-2 pt-2">
                  {[1, 2, 3].map((x) => (
                    <div key={x} className="space-y-1">
                      <Skeleton className="h-3 w-12 bg-muted/60" />
                      <Skeleton className="h-4 w-16 bg-muted/60" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* QuickActions Card Skeleton */}
            <Card className="border border-border/50">
              <CardHeader className="pb-3">
                <CardTitle><Skeleton className="h-6 w-36 bg-muted/60" /></CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((x) => (
                  <Skeleton key={x} className="h-14 w-full bg-muted/60 rounded-xl" />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Charts Skeletons */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* WeeklyProgress Card Skeleton */}
            <Card className="border border-border/50">
              <CardHeader>
                <CardTitle><Skeleton className="h-6 w-48 bg-muted/60" /></CardTitle>
              </CardHeader>
              <CardContent className="h-64 flex items-end gap-3 pt-6 px-6">
                {[60, 80, 45, 90, 70, 55, 85].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <Skeleton className="w-full bg-muted/40 rounded-t-md animate-pulse" style={{ height: `${h}%` }} />
                    <Skeleton className="h-3 w-8 bg-muted/60" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* WeeklyCalories Card Skeleton */}
            <Card className="border border-border/50">
              <CardHeader>
                <CardTitle><Skeleton className="h-6 w-48 bg-muted/60" /></CardTitle>
              </CardHeader>
              <CardContent className="h-64 flex items-end gap-3 pt-6 px-6">
                {[45, 75, 55, 95, 65, 85, 70].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <Skeleton className="w-full bg-muted/40 rounded-t-md animate-pulse" style={{ height: `${h}%` }} />
                    <Skeleton className="h-3 w-8 bg-muted/60" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* MonthlyProgress Card Skeleton */}
          <Card className="border border-border/50">
            <CardHeader>
              <CardTitle><Skeleton className="h-6 w-48 bg-muted/60" /></CardTitle>
            </CardHeader>
            <CardContent className="h-64 flex items-end gap-1.5 pt-6 px-6">
              {Array.from({ length: 20 }).map((_, i) => {
                const heights = [40, 45, 50, 48, 52, 55, 53, 58, 62, 60, 65, 70, 68, 72, 75, 73, 78, 82, 80, 85];
                const h = heights[i % heights.length];
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <Skeleton className="w-full bg-muted/40 rounded-t-md animate-pulse" style={{ height: `${h}%` }} />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  // Error state with retry button (Req 4.6)
  if (isError) {
    return (
      <AppLayout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error loading dashboard</AlertTitle>
            <AlertDescription className="mt-2 space-y-2">
              <p>{error instanceof Error ? error.message : 'Failed to load dashboard data'}</p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </AppLayout>
    );
  }

  // Success state with all dashboard components
  if (!data) {
    return null;
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground hover:text-foreground w-fit -mb-2" onClick={() => navigate('/')}>
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <DashboardHeader userName={data.user.name} />
        <StatsOverview goals={data.user.goals} />
        <div className="grid gap-4 md:grid-cols-2">
          <TodaySummary stats={data.todayStats} />
          <QuickActions />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <WeeklyProgress weightLogs={data.weeklyProgress} targetWeight={data.user.goals.targetWeight} />
          <WeeklyCalories dailyCalorieTarget={data.user.goals.dailyCalories || 2500} />
        </div>
        <MonthlyProgress weightLogs={data.weeklyProgress} targetWeight={data.user.goals.targetWeight} />
      </div>
    </AppLayout>
  );
};

export default Dashboard;
