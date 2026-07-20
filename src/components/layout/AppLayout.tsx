import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Menu, Home, TrendingUp, Utensils, Dumbbell, User, Scale, Sparkles, Zap,
  Flame, Activity, Calculator, BarChart3, Bot, Crown, Droplets
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/hooks/useAuth';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';
import { useModule } from '@/contexts/ModuleContext';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, userPlan, isPro } = useAuth();
  const { module, setModule, isWeightLoss } = useModule();

  // Detect if current URL is under weight-loss scope
  const isLossRoute = location.pathname.includes('weight-loss');
  const activeMode = isLossRoute ? 'weight-loss' : module;

  const gainNavigation = [
    { name: 'Dashboard', href: '/app/dashboard', icon: Home },
    { name: 'Progress', href: '/app/progress', icon: TrendingUp },
    { name: 'Weight History', href: '/app/weight-history', icon: Scale },
    { name: 'Log Meal', href: '/app/nutrition/log', icon: Utensils },
    { name: 'Meal Plan', href: '/app/nutrition/plan', icon: Utensils },
    { name: 'Log Workout', href: '/app/workout/log', icon: Dumbbell },
    { name: 'Workout Plan', href: '/app/workout/plan', icon: Dumbbell },
    { name: 'Profile', href: '/app/profile', icon: User },
  ];

  const lossNavigation = [
    { name: 'Loss Dashboard', href: '/app/weight-loss/dashboard', icon: Home },
    { name: 'Calculators', href: '/weight-loss/calculators', icon: Calculator },
    { name: 'Meal Planner', href: '/app/weight-loss/nutrition/plan', icon: Utensils },
    { name: 'Log Meal', href: '/app/weight-loss/nutrition/log', icon: Utensils },
    { name: 'Workout Planner', href: '/app/weight-loss/workout/plan', icon: Dumbbell },
    { name: 'Log Workout', href: '/app/weight-loss/workout/log', icon: Dumbbell },
    { name: '6-in-1 Trackers', href: '/app/weight-loss/trackers', icon: Droplets },
    { name: 'Progress Logs', href: '/app/weight-loss/progress', icon: Scale },
    { name: 'Analytics', href: '/app/weight-loss/analytics', icon: BarChart3 },
    { name: 'AI Features (Pro)', href: '/app/weight-loss/ai-hub', icon: Bot },
    { name: 'Premium Hub', href: '/app/weight-loss/premium-hub', icon: Crown },
    { name: 'Profile & Badges', href: '/app/weight-loss/profile', icon: User },
  ];

  const navigation = activeMode === 'weight-loss' ? lossNavigation : gainNavigation;

  const handleModuleSwitch = (target: 'weight-gain' | 'weight-loss') => {
    setModule(target);
    if (target === 'weight-loss') {
      navigate('/app/weight-loss/dashboard');
    } else {
      navigate('/app/dashboard');
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const NavLinks = () => (
    <>
      {navigation.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
          <Link
            key={item.name}
            to={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              active
                ? activeMode === 'weight-loss'
                  ? 'bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-400 border border-teal-500/30'
                  : 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            }`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <Icon className={`h-4 w-4 ${active && activeMode === 'weight-loss' ? 'text-teal-400' : ''}`} />
            <span>{item.name}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Mobile menu button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64 p-0">
                <div className="flex h-full flex-col">
                  <div className="border-b p-4 flex items-center justify-between">
                    <h2 className="text-lg font-bold">SmartGain</h2>
                    <span className={`text-xs px-2 py-0.5 rounded font-semibold ${activeMode === 'weight-loss' ? 'bg-teal-500/20 text-teal-400' : 'bg-orange-500/20 text-orange-400'}`}>
                      {activeMode === 'weight-loss' ? 'Weight Loss' : 'Weight Gain'}
                    </span>
                  </div>

                  {/* Module Switcher in Mobile Drawer */}
                  <div className="p-3 bg-muted/40 border-b flex gap-1">
                    <button
                      onClick={() => { handleModuleSwitch('weight-gain'); setMobileMenuOpen(false); }}
                      className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1 transition-all ${
                        activeMode === 'weight-gain' ? 'bg-orange-500 text-white shadow' : 'text-muted-foreground hover:bg-background'
                      }`}
                    >
                      <Flame className="h-3.5 w-3.5" /> Gain
                    </button>
                    <button
                      onClick={() => { handleModuleSwitch('weight-loss'); setMobileMenuOpen(false); }}
                      className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md flex items-center justify-center gap-1 transition-all ${
                        activeMode === 'weight-loss' ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow' : 'text-muted-foreground hover:bg-background'
                      }`}
                    >
                      <Activity className="h-3.5 w-3.5" /> Loss
                    </button>
                  </div>

                  <nav className="flex-1 space-y-1 p-4 overflow-y-auto">
                    <NavLinks />
                  </nav>

                  {!isPro && (
                    <div className="px-4 pb-2">
                      <Link to={activeMode === 'weight-loss' ? "/weight-loss/pricing" : "/pricing"} onClick={() => setMobileMenuOpen(false)}>
                        <button className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-white text-sm font-semibold transition-opacity hover:opacity-90 ${
                          activeMode === 'weight-loss' ? 'bg-gradient-to-r from-teal-500 to-cyan-500' : 'bg-gradient-to-r from-orange-500 to-amber-500'
                        }`}>
                          <Sparkles className="h-4 w-4" />
                          Upgrade Plan
                        </button>
                      </Link>
                    </div>
                  )}
                  <div className="border-t p-4">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                    >
                      Logout
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Link to={activeMode === 'weight-loss' ? "/app/weight-loss/dashboard" : "/app/dashboard"} className="flex items-center space-x-2">
              <span className="text-xl font-bold">SmartGain</span>
              <span className={`hidden sm:inline-block text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                activeMode === 'weight-loss' ? 'bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-400 border border-teal-500/30' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'
              }`}>
                {activeMode === 'weight-loss' ? 'Weight Loss' : 'Weight Gain'}
              </span>
            </Link>

            {/* Desktop Module Switcher Pill */}
            <div className="hidden md:flex items-center bg-muted/60 p-1 rounded-full border border-border/50 text-xs">
              <button
                onClick={() => handleModuleSwitch('weight-gain')}
                className={`px-3 py-1 rounded-full font-semibold flex items-center gap-1.5 transition-all ${
                  activeMode === 'weight-gain'
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Flame className="h-3 w-3" />
                Weight Gain
              </button>
              <button
                onClick={() => handleModuleSwitch('weight-loss')}
                className={`px-3 py-1 rounded-full font-semibold flex items-center gap-1.5 transition-all ${
                  activeMode === 'weight-loss'
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Activity className="h-3 w-3" />
                Weight Loss
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <ThemeToggle />
            {isPro && (
              <span className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold text-white shadow-sm ${
                activeMode === 'weight-loss' ? 'bg-gradient-to-r from-teal-500 to-cyan-500' : 'bg-gradient-to-r from-orange-500 to-amber-500'
              }`}>
                <Zap className="h-2.5 w-2.5" />
                {userPlan === 'premium' ? 'PREMIUM' : 'PRO'}
              </span>
            )}
            <span className="hidden text-sm font-medium text-muted-foreground sm:inline-block">
              {user?.name}
            </span>
            {!isPro && (
              <Link to={activeMode === 'weight-loss' ? "/weight-loss/pricing" : "/pricing"} className="hidden md:inline-flex">
                <Button size="sm" className={`border-0 text-white text-xs ${
                  activeMode === 'weight-loss' ? 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:opacity-90' : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90'
                }`}>
                  <Sparkles className="h-3 w-3 mr-1" />
                  Upgrade
                </Button>
              </Link>
            )}
            <Button variant="outline" size="sm" onClick={logout} className="hidden md:inline-flex">
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container flex">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 md:block">
          <nav className="sticky top-20 space-y-1 p-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <div className="mb-3 px-3 py-2 rounded-lg bg-muted/30 border text-xs font-semibold text-muted-foreground flex items-center justify-between">
              <span>ACTIVE MODULE</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${activeMode === 'weight-loss' ? 'bg-teal-500/20 text-teal-400' : 'bg-orange-500/20 text-orange-400'}`}>
                {activeMode === 'weight-loss' ? 'Loss' : 'Gain'}
              </span>
            </div>
            <NavLinks />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 px-0 py-4 sm:p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;

