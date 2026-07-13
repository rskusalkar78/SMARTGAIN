import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi } from '@/api/endpoints/user';
import { UpdateProfileData, ActivityLevel, MeasurementUnit } from '@/api/types';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Form,
    FormControl,
    FormDescription, // Fix: Import FormDescription as FormDescription
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/components/ui/use-toast';
import { AlertCircle, Save, User, Target, Settings, CreditCard, Zap, Crown, Dumbbell, CheckCircle, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { subscriptionApi } from '@/api/endpoints/subscription';

// ============================================================================
// Validation Schemas
// ============================================================================

const profileSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    currentWeight: z.coerce.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be under 300kg'),
    targetWeight: z.coerce.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be under 300kg'),
    weeklyGainGoal: z.coerce.number().min(-1, 'Invalid goal').max(1, 'Invalid goal'),
    activityLevel: z.enum(['sedentary', 'light', 'moderate', 'very', 'extreme']),
    measurementUnit: z.enum(['metric', 'imperial']),
    age: z.coerce.number().min(8, 'Age must be at least 8').max(120, 'Age must be under 120'),
    height: z.coerce.number().min(50, 'Height must be at least 50cm').max(300, 'Height must be under 300cm'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

// ============================================================================
// Profile Component
// ============================================================================

export const Profile = () => {
    const { toast } = useToast();
    const queryClient = useQueryClient();
    const { subscription, userPlan, isPro, isPremium, updateSubscription } = useAuth();
    const [cancellingSubscription, setCancellingSubscription] = useState(false);

    // Fetch user profile
    const { data: user, isLoading, isError, error } = useQuery({
        queryKey: ['user', 'profile'],
        queryFn: userApi.getProfile,
    });

    // Update profile mutation
    const updateProfileMutation = useMutation({
        mutationFn: userApi.updateProfile,
        onSuccess: (data) => {
            queryClient.setQueryData(['user', 'profile'], data);
            toast({
                title: 'Profile updated',
                description: 'Your changes have been saved successfully.',
            });
        },
        onError: (err) => {
            toast({
                title: 'Update failed',
                description: err instanceof Error ? err.message : 'Failed to update profile',
                variant: 'destructive',
            });
        },
    });

    // Form setup
    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: '',
            email: '',
            currentWeight: 0,
            targetWeight: 0,
            weeklyGainGoal: 0,
            activityLevel: 'sedentary',
            measurementUnit: 'metric',
            age: 0,
            height: 0,
        },
    });

    // Update form values when user data is loaded
    useEffect(() => {
        if (user) {
            form.reset({
                name: user.name,
                email: user.email,
                currentWeight: user.goals.currentWeight,
                targetWeight: user.goals.targetWeight,
                weeklyGainGoal: user.goals.weeklyGainGoal,
                activityLevel: user.preferences.activityLevel,
                measurementUnit: user.preferences.measurementUnit,
                age: user.preferences.age || 0,
                height: user.preferences.height || 0,
            });
        }
    }, [user, form]);

    const onSubmit = (data: ProfileFormValues) => {
        const updateData: UpdateProfileData = {
            name: data.name,
            email: data.email,
            goals: {
                currentWeight: data.currentWeight,
                targetWeight: data.targetWeight,
                weeklyGainGoal: data.weeklyGainGoal,
            },
            preferences: {
                activityLevel: data.activityLevel as ActivityLevel,
                measurementUnit: data.measurementUnit as MeasurementUnit,
                age: data.age,
                height: data.height,
            },
        };
        updateProfileMutation.mutate(updateData);
    };

    if (isLoading) {
        return (
            <AppLayout>
                <div className="space-y-6 max-w-4xl mx-auto animate-pulse">
                    {/* Header Skeletons */}
                    <div className="space-y-2">
                        <Skeleton className="h-9 w-48 bg-muted/60" />
                        <Skeleton className="h-4 w-96 bg-muted/60" />
                    </div>

                    {/* Tabs Skeletons */}
                    <div className="grid w-full grid-cols-3 gap-2 bg-muted/20 p-1 rounded-lg">
                        {[1, 2, 3].map((i) => (
                            <Skeleton key={i} className="h-9 w-full bg-muted/60 rounded-md" />
                        ))}
                    </div>

                    {/* Active Tab Card Skeleton */}
                    <Card className="border border-border/50">
                        <CardHeader className="space-y-2">
                            <CardTitle><Skeleton className="h-6 w-40 bg-muted/60" /></CardTitle>
                            <Skeleton className="h-4 w-72 bg-muted/60" />
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Input Skeletons */}
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-12 bg-muted/60" />
                                <Skeleton className="h-10 w-full bg-muted/60" />
                            </div>
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-12 bg-muted/60" />
                                <Skeleton className="h-10 w-full bg-muted/60" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-12 bg-muted/60" />
                                    <Skeleton className="h-10 w-full bg-muted/60" />
                                </div>
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-20 bg-muted/60" />
                                    <Skeleton className="h-10 w-full bg-muted/60" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit Button Skeleton */}
                    <div className="flex justify-end">
                        <Skeleton className="h-10 w-36 bg-muted/60" />
                    </div>
                </div>
            </AppLayout>
        );
    }

    if (isError) {
        return (
            <AppLayout>
                <div className="space-y-6 max-w-4xl mx-auto">
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertTitle>Error loading profile</AlertTitle>
                        <AlertDescription>
                            {error instanceof Error ? error.message : 'Failed to load profile data'}
                        </AlertDescription>
                    </Alert>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <div className="space-y-6 max-w-4xl mx-auto">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
                    <p className="text-muted-foreground">
                        Manage your account settings and preferences.
                    </p>
                </div>

                <Tabs defaultValue="personal" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                        <TabsTrigger value="personal" className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span className="hidden sm:inline">Personal Info</span>
                        </TabsTrigger>
                        <TabsTrigger value="goals" className="flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            <span className="hidden sm:inline">Goals</span>
                        </TabsTrigger>
                        <TabsTrigger value="preferences" className="flex items-center gap-2">
                            <Settings className="h-4 w-4" />
                            <span className="hidden sm:inline">Preferences</span>
                        </TabsTrigger>
                        <TabsTrigger value="subscription" className="flex items-center gap-2">
                            <CreditCard className="h-4 w-4" />
                            <span className="hidden sm:inline">Subscription</span>
                        </TabsTrigger>
                    </TabsList>

                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-6">

                            {/* Personal Info Tab */}
                            <TabsContent value="personal">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Personal Information</CardTitle>
                                        <CardDescription>
                                            Update your personal details here.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Your name" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="email"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Email</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Your email" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                            <FormField
                                                control={form.control}
                                                name="age"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Age</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" placeholder="Your age" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="height"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Height (cm)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" placeholder="Your height in cm" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Goals Tab */}
                            <TabsContent value="goals">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Fitness Goals</CardTitle>
                                        <CardDescription>
                                            Adjust your physical stats and targets.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="currentWeight"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Current Weight (kg)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" step="0.1" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="targetWeight"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Target Weight (kg)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" step="0.1" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={form.control}
                                            name="weeklyGainGoal"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Weekly Goal (kg/week)</FormLabel>
                                                    <Select
                                                        onValueChange={(value) => field.onChange(parseFloat(value))}
                                                        value={field.value?.toString()}
                                                    >
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select a goal" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="-0.5">Lose 0.5 kg</SelectItem>
                                                            <SelectItem value="-0.25">Lose 0.25 kg</SelectItem>
                                                            <SelectItem value="0">Maintain Weight</SelectItem>
                                                            <SelectItem value="0.25">Gain 0.25 kg</SelectItem>
                                                            <SelectItem value="0.5">Gain 0.5 kg</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Preferences Tab */}
                            <TabsContent value="preferences">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Preferences</CardTitle>
                                        <CardDescription>
                                            Customize your app experience.
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="activityLevel"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Activity Level</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select activity level" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="sedentary">Sedentary (Office job)</SelectItem>
                                                            <SelectItem value="light">Light (1-2 days/week)</SelectItem>
                                                            <SelectItem value="moderate">Moderate (3-5 days/week)</SelectItem>
                                                            <SelectItem value="very">Very Active (6-7 days/week)</SelectItem>
                                                            <SelectItem value="extreme">Extreme (Physical job + training)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="measurementUnit"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Measurement Unit</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select unit" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="metric">Metric (kg/cm)</SelectItem>
                                                            <SelectItem value="imperial">Imperial (lbs/in)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            <div className="flex justify-end">
                                <Button type="submit" disabled={updateProfileMutation.isPending}>
                                    {updateProfileMutation.isPending ? (
                                        <>
                                            <span className="animate-spin mr-2">⏳</span> Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="mr-2 h-4 w-4" /> Save Changes
                                        </>
                                    )}
                                </Button>
                            </div>

                        </form>
                    </Form>

                    {/* ======================================================
                        SUBSCRIPTION TAB
                    ====================================================== */}
                    <TabsContent value="subscription" className="mt-6 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Current Plan</CardTitle>
                                <CardDescription>Manage your SmartGain subscription</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Plan Badge */}
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 border border-border/50">
                                    <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${
                                        isPremium ? 'bg-gradient-to-br from-violet-500 to-purple-600' :
                                        isPro ? 'bg-gradient-to-br from-orange-500 to-amber-500' :
                                        'bg-muted'
                                    }`}>
                                        {isPremium ? <Crown className="h-6 w-6 text-white" /> :
                                         isPro ? <Zap className="h-6 w-6 text-white" /> :
                                         <Dumbbell className="h-6 w-6 text-muted-foreground" />}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold capitalize">
                                            {isPremium ? 'SmartGain Premium' : isPro ? 'SmartGain Pro' : 'Free Plan'}
                                        </p>
                                        <p className="text-sm text-muted-foreground capitalize">
                                            Status: <span className={`font-medium ${
                                                subscription?.subscriptionStatus === 'active' ? 'text-green-600 dark:text-green-400' :
                                                subscription?.subscriptionStatus === 'cancelled' ? 'text-amber-600 dark:text-amber-400' :
                                                'text-muted-foreground'
                                            }`}>{subscription?.subscriptionStatus || 'inactive'}</span>
                                        </p>
                                    </div>
                                    {!isPro && (
                                        <Link to="/pricing">
                                            <Button size="sm" className="bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 hover:opacity-90">
                                                Upgrade
                                            </Button>
                                        </Link>
                                    )}
                                </div>

                                {/* Billing Details (only for paid plans) */}
                                {isPro && subscription && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                                            <p className="text-xs text-muted-foreground">Billing Cycle</p>
                                            <p className="font-semibold capitalize mt-1">{subscription.billingCycle || 'Monthly'}</p>
                                        </div>
                                        <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                                            <p className="text-xs text-muted-foreground">Auto-Renew</p>
                                            <p className="font-semibold mt-1">{subscription.autoRenew ? 'Yes' : 'No'}</p>
                                        </div>
                                        {subscription.subscriptionStart && (
                                            <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                                                <p className="text-xs text-muted-foreground">Started</p>
                                                <p className="font-semibold mt-1">
                                                    {new Date(subscription.subscriptionStart).toLocaleDateString('en-IN')}
                                                </p>
                                            </div>
                                        )}
                                        {subscription.subscriptionEnd && (
                                            <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                                                <p className="text-xs text-muted-foreground">
                                                    {subscription.subscriptionStatus === 'cancelled' ? 'Access Until' : 'Renews On'}
                                                </p>
                                                <p className="font-semibold mt-1">
                                                    {new Date(subscription.subscriptionEnd).toLocaleDateString('en-IN')}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                    {!isPro ? (
                                        <Link to="/pricing" className="flex-1">
                                            <Button className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 hover:opacity-90">
                                                <Zap className="h-4 w-4 mr-2" />
                                                Upgrade to Pro — ₹199/month
                                            </Button>
                                        </Link>
                                    ) : userPlan !== 'premium' ? (
                                        <Link to="/pricing" className="flex-1">
                                            <Button variant="outline" className="w-full">
                                                <Crown className="h-4 w-4 mr-2" />
                                                Upgrade to Premium
                                            </Button>
                                        </Link>
                                    ) : null}

                                    {isPro && subscription?.subscriptionStatus === 'active' && (
                                        <Button
                                            variant="outline"
                                            className="text-destructive hover:text-destructive"
                                            disabled={cancellingSubscription}
                                            onClick={async () => {
                                                if (!confirm('Are you sure you want to cancel your subscription? You will retain access until the end of your billing period.')) return;
                                                setCancellingSubscription(true);
                                                try {
                                                    await subscriptionApi.cancelSubscription();
                                                    updateSubscription({ ...subscription!, subscriptionStatus: 'cancelled', autoRenew: false });
                                                    toast({ title: 'Subscription cancelled', description: 'You retain access until the end of your billing period.' });
                                                } catch (err) {
                                                    toast({ title: 'Error', description: 'Failed to cancel subscription. Please try again.', variant: 'destructive' });
                                                } finally {
                                                    setCancellingSubscription(false);
                                                }
                                            }}
                                        >
                                            {cancellingSubscription ? 'Cancelling...' : 'Cancel Subscription'}
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Payment History */}
                        <PaymentHistorySection />
                    </TabsContent>

                </Tabs>
            </div>
        </AppLayout>
    );
};

export default Profile;

// ============================================================================
// Payment History Section (sub-component used in Subscription tab)
// ============================================================================

function PaymentHistorySection() {
    const { data, isLoading } = useQuery({
        queryKey: ['paymentHistory'],
        queryFn: subscriptionApi.getPaymentHistory,
    });

    const payments = data?.payments || [];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>Your billing receipts and transaction history</CardDescription>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-2">
                        {[1, 2].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : payments.length === 0 ? (
                    <div className="text-center py-8">
                        <CreditCard className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">No payment history yet</p>
                        <Link to="/pricing" className="text-xs text-primary hover:underline mt-1 inline-block">
                            View plans →
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y divide-border/40">
                        {payments.map((payment: any, i: number) => (
                            <div key={payment._id || i} className="flex items-center justify-between py-3">
                                <div>
                                    <p className="text-sm font-medium capitalize">{payment.plan} Plan — {payment.billingCycle}</p>
                                    <p className="text-xs text-muted-foreground">
                                        {new Date(payment.paidAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        {' · '}{payment.paymentId?.slice(-8) || 'N/A'}
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold">₹{(payment.amount / 100).toLocaleString('en-IN')}</span>
                                    {payment.status === 'success' ? (
                                        <CheckCircle className="h-4 w-4 text-green-500" />
                                    ) : (
                                        <XCircle className="h-4 w-4 text-destructive" />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

