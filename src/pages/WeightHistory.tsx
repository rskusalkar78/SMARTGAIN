import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { progressApi } from '@/api/endpoints/progress';
import { WeightLog, DateRangeParams } from '@/api/types';
import { useLogMeasurementMutation, useDeleteMeasurementMutation } from '@/hooks/useMeasurementLogging';
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Info,
  History,
  Activity
} from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { MeasurementLogger } from '@/components/features/MeasurementLogger';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { format, subDays, isAfter, parseISO } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

type Timeframe = '7d' | '30d' | '365d' | 'all';

export function WeightHistory() {
  const [timeframe, setTimeframe] = useState<Timeframe>('30d');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [isLogDialogOpen, setIsLogDialogOpen] = useState(false);

  // Fetch weight logs
  const {
    data: rawLogs,
    isLoading: isLoadingLogs,
    refetch: refetchLogs
  } = useQuery<WeightLog[]>({
    queryKey: ['weightLogs', 'all'],
    queryFn: () => progressApi.getWeightLogs({ range: 'all' }),
    staleTime: 1000 * 30, // 30 seconds
  });

  const weightLogs = useMemo(() => {
    return Array.isArray(rawLogs) ? rawLogs : [];
  }, [rawLogs]);

  // Mutations
  const { mutateAsync: logMeasurement, isPending: isLogging } = useLogMeasurementMutation();
  const { mutateAsync: deleteMeasurement } = useDeleteMeasurementMutation();

  // Load active plan from localStorage for target context
  const activePlan = useMemo(() => {
    try {
      const raw = localStorage.getItem('smartgain_active_plan');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const startingWeight = activePlan?.userData?.currentWeight || (weightLogs.length > 0 ? weightLogs[0].weight : 70);
  const targetWeight = activePlan?.userData?.targetWeight || (activePlan?.userData?.targetWeightGain ? startingWeight + activePlan.userData.targetWeightGain : 75);

  // Filter logs based on selected timeframe
  const filteredLogs = useMemo(() => {
    if (timeframe === 'all') {
      return [...weightLogs].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    }

    const daysLimit = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 365;
    const cutoffDate = subDays(new Date(), daysLimit);

    return weightLogs
      .filter(log => isAfter(new Date(log.timestamp), cutoffDate))
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [weightLogs, timeframe]);

  // Calculate statistics based on filtered logs
  const stats = useMemo(() => {
    if (filteredLogs.length === 0) {
      return {
        average: 0,
        min: 0,
        max: 0,
        change: 0,
        changeDirection: 'stable' as 'gain' | 'loss' | 'stable'
      };
    }

    const weights = filteredLogs.map(log => log.weight);
    const sum = weights.reduce((acc, val) => acc + val, 0);
    const average = sum / filteredLogs.length;
    const min = Math.min(...weights);
    const max = Math.max(...weights);

    // Change from oldest to newest log in the current filtered period
    const sortedChronological = [...filteredLogs].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    const oldest = sortedChronological[0]?.weight || 0;
    const newest = sortedChronological[sortedChronological.length - 1]?.weight || 0;
    const change = newest - oldest;
    const changeDirection = change > 0.05 ? 'gain' : change < -0.05 ? 'loss' : 'stable';

    return {
      average,
      min,
      max,
      change,
      changeDirection
    };
  }, [filteredLogs]);

  // Format data for Recharts chart
  const chartData = useMemo(() => {
    const sortedChronological = [...filteredLogs].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    return sortedChronological.map(log => ({
      date: format(new Date(log.timestamp), timeframe === '7d' ? 'EEE' : 'MMM d'),
      fullDate: format(new Date(log.timestamp), 'PPPP'),
      weight: log.weight,
      bodyFat: log.bodyFat || null,
    }));
  }, [filteredLogs, timeframe]);

  const handleLogSubmit = async (data: Record<string, any>) => {
    const measurementData: WeightLogData = {
      weight: data.weight,
      bodyFat: data.bodyFat || undefined,
      measurements: data.chest || data.waist || data.hips || data.leftArm || data.rightArm || data.leftThigh || data.rightThigh
        ? {
          chest: data.chest || undefined,
          waist: data.waist || undefined,
          hips: data.hips || undefined,
          leftArm: data.leftArm || undefined,
          rightArm: data.rightArm || undefined,
          leftThigh: data.leftThigh || undefined,
          rightThigh: data.rightThigh || undefined,
        }
        : undefined,
      timestamp: new Date().toISOString(),
    };

    await logMeasurement(measurementData);
    setIsLogDialogOpen(false);
  };

  const handleDeleteLog = async (id: string) => {
    await deleteMeasurement(id);
  };

  const toggleRowExpand = (id: string) => {
    setExpandedLogId(expandedLogId === id ? null : id);
  };

  const timeframeLabels: Record<Timeframe, string> = {
    '7d': 'Last 7 Days',
    '30d': 'Last 30 Days',
    '365d': 'Last Year',
    'all': 'All Time'
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">Weight History</h1>
              <Badge variant="outline" className="hidden sm:inline-flex bg-primary/5 text-primary border-primary/20 gap-1 py-0.5">
                <Sparkles className="h-3.5 w-3.5" />
                Weight Gain Focus
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">Detailed history, statistics, and graphs of your body weight progress.</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Filter Timeframe */}
            <div className="inline-flex rounded-lg border bg-card p-1 shadow-sm">
              {(['7d', '30d', '365d', 'all'] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    timeframe === tf
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  {tf === '7d' ? 'Week' : tf === '30d' ? 'Month' : tf === '365d' ? 'Year' : 'All'}
                </button>
              ))}
            </div>

            {/* Log Weight Trigger */}
            <Dialog open={isLogDialogOpen} onOpenChange={setIsLogDialogOpen}>
              <DialogTrigger asChild>
                <Button className="shadow-md gap-1.5 shrink-0 bg-primary hover:bg-primary/95 text-primary-foreground">
                  <Plus className="h-4.5 w-4.5" />
                  <span>Log Weight</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-lg sm:rounded-xl">
                <DialogHeader>
                  <DialogTitle>Log Today's Measurements</DialogTitle>
                  <DialogDescription>
                    Record your current weight, body fat %, and muscle sizes to keep your plan accurate.
                  </DialogDescription>
                </DialogHeader>
                <div className="mt-2 max-h-[80vh] overflow-y-auto pr-1">
                  <MeasurementLogger
                    previousMeasurement={weightLogs.length > 0 ? weightLogs[weightLogs.length - 1] : undefined}
                    isLoading={isLogging}
                    onSubmit={handleLogSubmit}
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Summary Widgets */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border border-border/50 shadow-sm relative overflow-hidden bg-gradient-to-br from-card to-muted/20">
            <CardHeader className="pb-2 space-y-0.5">
              <CardDescription className="text-xs font-medium uppercase tracking-wider">Average Weight</CardDescription>
              <CardTitle className="text-2xl sm:text-3xl font-extrabold text-foreground">
                {stats.average > 0 ? `${stats.average.toFixed(1)} kg` : '—'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-muted-foreground/75" />
                Mean over {timeframeLabels[timeframe]}
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 shadow-sm relative overflow-hidden bg-gradient-to-br from-card to-muted/20">
            <CardHeader className="pb-2 space-y-0.5">
              <CardDescription className="text-xs font-medium uppercase tracking-wider">Weight Range</CardDescription>
              <CardTitle className="text-xl sm:text-2xl font-extrabold text-foreground flex items-baseline gap-1">
                {stats.min > 0 ? `${stats.min.toFixed(1)}` : '—'}
                <span className="text-xs font-normal text-muted-foreground">to</span>
                {stats.max > 0 ? `${stats.max.toFixed(1)} kg` : '—'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Min / Max in this period</p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 shadow-sm relative overflow-hidden bg-gradient-to-br from-card to-muted/20">
            <CardHeader className="pb-2 space-y-0.5">
              <CardDescription className="text-xs font-medium uppercase tracking-wider">Net Progress</CardDescription>
              <CardTitle className={`text-2xl sm:text-3xl font-extrabold flex items-center gap-1 ${
                stats.changeDirection === 'gain'
                  ? 'text-emerald-500 dark:text-emerald-400'
                  : stats.changeDirection === 'loss'
                  ? 'text-rose-500 dark:text-rose-400'
                  : 'text-foreground'
              }`}>
                {stats.changeDirection === 'gain' && '+'}{stats.change.toFixed(1)} kg
                {stats.changeDirection === 'gain' ? (
                  <TrendingUp className="h-5 w-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                ) : stats.changeDirection === 'loss' ? (
                  <TrendingDown className="h-5 w-5 text-rose-500 dark:text-rose-400 shrink-0" />
                ) : null}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">
                Oldest to newest log change
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/50 shadow-sm relative overflow-hidden bg-gradient-to-br from-card to-muted/20">
            <CardHeader className="pb-2 space-y-0.5">
              <CardDescription className="text-xs font-medium uppercase tracking-wider">Target Status</CardDescription>
              <CardTitle className="text-2xl sm:text-3xl font-extrabold text-foreground">
                {weightLogs.length > 0 ? `${(targetWeight - weightLogs[weightLogs.length - 1].weight).toFixed(1)} kg` : '—'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Remaining to target ({targetWeight} kg)</p>
            </CardContent>
          </Card>
        </div>

        {/* Visual Line Graph Chart Card */}
        <Card className="border border-border/50 shadow-md">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <div>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Activity className="h-5 w-5 text-primary" />
                Weight Trend
              </CardTitle>
              <CardDescription>Weight change trends visualizer</CardDescription>
            </div>
            <Badge variant="secondary" className="text-xs">
              {timeframeLabels[timeframe]}
            </Badge>
          </CardHeader>
          <CardContent className="pt-2">
            {isLoadingLogs ? (
              <div className="h-[350px] w-full flex items-center justify-center bg-muted/10 rounded-lg animate-pulse border border-dashed">
                <div className="flex flex-col items-center gap-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <p className="text-muted-foreground text-sm font-medium">Analyzing weight data...</p>
                </div>
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="h-[350px] w-full flex flex-col items-center justify-center bg-muted/10 rounded-lg border border-dashed text-center p-6">
                <History className="h-10 w-10 text-muted-foreground/60 mb-2 animate-bounce" />
                <h3 className="font-semibold text-lg text-foreground">No records found</h3>
                <p className="text-muted-foreground text-sm max-w-sm mt-1">
                  You haven't logged any weights in this time window ({timeframeLabels[timeframe]}). Click "Log Weight" above to get started!
                </p>
              </div>
            ) : (
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                    <defs>
                      <linearGradient id="weightColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border) / 0.5)" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                      dy={8}
                    />
                    <YAxis
                      domain={['auto', 'auto']}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
                      dx={-8}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        color: 'hsl(var(--card-foreground))',
                        borderRadius: '12px',
                        border: '1px solid hsl(var(--border))',
                        boxShadow: '0 4px 12px hsl(var(--background) / 0.1)'
                      }}
                      labelStyle={{ color: 'hsl(var(--muted-foreground))', fontSize: '11px', fontWeight: 600 }}
                      itemStyle={{ color: 'hsl(var(--foreground))', fontSize: '13px', fontWeight: 600 }}
                      cursor={{ stroke: 'hsl(var(--muted-foreground) / 0.4)', strokeWidth: 1, strokeDasharray: '4 4' }}
                      labelFormatter={(label, payload) => {
                        if (payload && payload.length > 0) {
                          return payload[0].payload.fullDate;
                        }
                        return label;
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="weight"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#weightColor)"
                      activeDot={{ r: 6, strokeWidth: 0, fill: "hsl(var(--primary))" }}
                      dot={{ r: 4, strokeWidth: 0, fill: "hsl(var(--primary))" }}
                      name="Weight"
                      unit=" kg"
                    />
                    {targetWeight && (
                      <ReferenceLine
                        y={targetWeight}
                        stroke="hsl(var(--muted-foreground) / 0.5)"
                        strokeDasharray="3 3"
                        label={{
                          value: `Target: ${targetWeight} kg`,
                          fill: 'hsl(var(--muted-foreground))',
                          fontSize: 10,
                          position: 'top',
                          fontWeight: 500
                        }}
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weight Log Table */}
        <Card className="border border-border/50 shadow-md">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Weight History Entries
            </CardTitle>
            <CardDescription>
              All logged measurements and body statistics. Expand a row to see body measurements and custom notes.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-0 sm:px-6">
            {isLoadingLogs ? (
              <div className="space-y-3 p-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 w-full bg-muted/20 animate-pulse rounded-md"></div>
                ))}
              </div>
            ) : filteredLogs.length === 0 ? (
              <div className="p-6 text-center text-muted-foreground text-sm">
                No entries available.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[40px]"></TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold text-right">Weight</TableHead>
                      <TableHead className="font-semibold text-right">Body Fat</TableHead>
                      <TableHead className="font-semibold text-center hidden md:table-cell">Measurements Captured</TableHead>
                      <TableHead className="w-[80px] text-right font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => {
                      const isExpanded = expandedLogId === log.id;
                      const hasMeasurements = log.measurements && Object.values(log.measurements).some(v => v !== undefined && v !== null);

                      return (
                        <React.Fragment key={log.id}>
                          <TableRow className="hover:bg-muted/30 transition-colors group cursor-pointer" onClick={() => toggleRowExpand(log.id)}>
                            <TableCell className="p-3 text-center" onClick={(e) => e.stopPropagation()}>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 rounded-md"
                                onClick={() => toggleRowExpand(log.id)}
                              >
                                {isExpanded ? (
                                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                                ) : (
                                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                                )}
                              </Button>
                            </TableCell>
                            <TableCell className="font-medium p-3">
                              <div className="flex flex-col">
                                <span className="font-bold text-foreground">{format(new Date(log.timestamp), 'PPP')}</span>
                                <span className="text-[11px] text-muted-foreground">{format(new Date(log.timestamp), 'p')}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right font-bold text-foreground p-3">
                              {log.weight.toFixed(1)} kg
                            </TableCell>
                            <TableCell className="text-right p-3">
                              {log.bodyFat ? (
                                <Badge variant="secondary" className="bg-primary/10 text-primary border-none text-xs font-semibold py-0.5">
                                  {log.bodyFat.toFixed(1)}%
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground text-xs">—</span>
                              )}
                            </TableCell>
                            <TableCell className="text-center hidden md:table-cell p-3">
                              {hasMeasurements ? (
                                <Badge variant="outline" className="border-emerald-500/20 text-emerald-600 bg-emerald-50/50 dark:text-emerald-400 dark:bg-emerald-500/10">
                                  Yes
                                </Badge>
                              ) : (
                                <span className="text-muted-foreground text-xs">No</span>
                              )}
                            </TableCell>
                            <TableCell className="text-right p-3" onClick={(e) => e.stopPropagation()}>
                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Delete log</span>
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent className="sm:rounded-xl">
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                      This will permanently delete your weight record of <strong>{log.weight} kg</strong> on <strong>{format(new Date(log.timestamp), 'PPP')}</strong>. This action cannot be undone.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel className="rounded-md">Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() => handleDeleteLog(log.id)}
                                      className="bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-md"
                                    >
                                      Delete
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </TableCell>
                          </TableRow>

                          {/* Collapsible Details Row */}
                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <TableRow className="bg-muted/10 hover:bg-muted/10">
                                <TableCell colSpan={6} className="p-0">
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                                    className="overflow-hidden"
                                  >
                                    <div className="p-4 sm:p-6 border-l-4 border-primary bg-muted/20 space-y-4">
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Measurements Breakdown */}
                                        <div className="space-y-2">
                                          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Body Measurements</h4>
                                          {hasMeasurements ? (
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                              {Object.entries(log.measurements || {}).map(([key, val]) => {
                                                if (val === undefined || val === null) return null;
                                                // Convert camelCase key to normal text
                                                const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                                                return (
                                                  <div key={key} className="bg-background border rounded-lg p-2 flex flex-col shadow-sm">
                                                    <span className="text-[10px] text-muted-foreground font-medium">{label}</span>
                                                    <span className="text-sm font-bold text-foreground">{val} cm</span>
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          ) : (
                                            <p className="text-sm text-muted-foreground italic">No tape measurements logged for this entry.</p>
                                          )}
                                        </div>

                                        {/* Notes Section */}
                                        <div className="space-y-2">
                                          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Notes</h4>
                                          <div className="bg-background border rounded-lg p-3 min-h-[70px] shadow-sm">
                                            {log.notes ? (
                                              <p className="text-sm text-foreground whitespace-pre-wrap">{log.notes}</p>
                                            ) : (
                                              <p className="text-sm text-muted-foreground italic">No notes logged for this entry.</p>
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                </TableCell>
                              </TableRow>
                            )}
                          </AnimatePresence>
                        </React.Fragment>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

export default WeightHistory;
