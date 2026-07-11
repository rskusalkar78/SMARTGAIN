import { useQuery } from '@tanstack/react-query';
import { nutritionApi } from '@/api/endpoints/nutrition';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { format, subDays, startOfDay, isSameDay } from 'date-fns';

interface WeeklyCaloriesProps {
  dailyCalorieTarget: number;
}

export const WeeklyCalories = ({ dailyCalorieTarget }: WeeklyCaloriesProps) => {
  const today = startOfDay(new Date());

  // Generate date array for the last 7 days (6 days ago to today)
  const dateArray = Array.from({ length: 7 }, (_, i) => subDays(today, 6 - i));

  // Fetch meal logs for the date range
  const { data: mealLogs = [], isLoading } = useQuery({
    queryKey: ['mealLogs', '7d'],
    queryFn: () => nutritionApi.getMealLogs({ range: '7d' }),
    staleTime: 1000 * 60, // 1 minute
  });

  // Calculate actual daily calories from logs
  const actualDailyCalories = dateArray.map((date) => {
    const dayLogs = mealLogs.filter((log) => isSameDay(new Date(log.timestamp), date));
    const totalCalories = dayLogs.reduce((sum, log) => sum + log.calories, 0);
    return {
      date,
      calories: totalCalories,
      hasLogs: dayLogs.length > 0,
    };
  });

  // Determine if we have any user logs for the week
  const totalCaloriesLogged = actualDailyCalories.reduce((sum, d) => sum + d.calories, 0);
  const hasUserLogs = totalCaloriesLogged > 0;

  // Build chart data: use actual logs if available, otherwise generate mock data
  const chartData = actualDailyCalories.map((d, index) => {
    let calories = d.calories;

    if (!hasUserLogs) {
      // Generate deterministic mock calorie values centered around target (with minor fluctuations)
      const mockFactors = [0.92, 1.05, 0.88, 1.02, 0.95, 1.08, 0.97];
      calories = Math.round(dailyCalorieTarget * mockFactors[index]);
    }

    return {
      displayDate: format(d.date, 'EEE'), // Mon, Tue, etc.
      fullDate: format(d.date, 'MMMM d, yyyy'),
      calories: calories,
    };
  });

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Calorie Intake</CardTitle>
          <CardDescription>Intake history for the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[200px] flex items-center justify-center animate-pulse">
            <Skeleton className="h-full w-full bg-muted/60" />
          </div>
        </CardContent>
      </Card>
    );
  }

  // Find max calorie value to scale chart domain nicely
  const maxCalories = Math.max(...chartData.map((d) => d.calories), dailyCalorieTarget);
  const domainMax = Math.ceil((maxCalories + 200) / 500) * 500; // round up to nearest 500

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calorie Intake</CardTitle>
        <CardDescription>
          {hasUserLogs ? 'Your actual logged intake' : 'Typical weekly intake'} (Last 7 Days)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
            <XAxis
              dataKey="displayDate"
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              domain={[0, domainMax]}
              axisLine={false}
              tickLine={false}
              unit=" kcal"
              width={70}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="rounded-lg border bg-background p-3 shadow-sm text-xs space-y-1">
                      <p className="font-semibold text-muted-foreground">{data.fullDate}</p>
                      <div className="flex gap-4">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                          <span>Intake: <strong>{data.calories} kcal</strong></span>
                        </span>
                      </div>
                      <div className="flex gap-4">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                          <span>Target: <strong>{dailyCalorieTarget} kcal</strong></span>
                        </span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            {dailyCalorieTarget && (
              <ReferenceLine
                y={dailyCalorieTarget}
                stroke="hsl(var(--primary))"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{
                  position: 'insideTopLeft',
                  value: `Target: ${dailyCalorieTarget} kcal`,
                  fill: 'hsl(var(--primary))',
                  fontSize: 10,
                  offset: 5,
                }}
              />
            )}
            <Bar
              dataKey="calories"
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default WeeklyCalories;
