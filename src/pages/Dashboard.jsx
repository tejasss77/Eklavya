import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home, BookOpen, CalendarDays, Compass, Bell, User, Plus, Star, Edit, Trash2, LogOut,
  Flame, TrendingUp, Trophy, Medal, Crown, Shield, Zap, Target, Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import EklavyaLogo from "@/components/EklavyaLogo";
import { ThemeToggle } from "@/components/ThemeToggle";

const navItems = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "My Skills", url: "/dashboard/skills", icon: BookOpen },
  { title: "My Sessions", url: "/dashboard/sessions", icon: CalendarDays },
  { title: "Explore", url: "/explore", icon: Compass },
  { title: "Notifications", url: "/dashboard/notifications", icon: Bell },
  { title: "Profile", url: "/dashboard/profile", icon: User }
];

function CountUp({ target, duration = 1500 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count}{target % 1 !== 0 ? (target % 1).toFixed(1).substring(1) : ""}</span>;
}

const stats = [
  { label: "Sessions Hosted", value: 24, growth: "+3 this week", icon: CalendarDays },
  { label: "Sessions Attended", value: 18, growth: "+1 this week", icon: BookOpen },
  { label: "Avg Rating", value: 4.8, growth: "+0.2 improvement", icon: Star },
  { label: "Skills Listed", value: 5, growth: "Top 10% listed", icon: Zap }
];

const sessions = [
  { name: "Arjun K.", skill: "Public Speaking", date: "Feb 25, 2026", status: "Confirmed" },
  { name: "Maya R.", skill: "UI/UX Basics", date: "Feb 27, 2026", status: "Pending" }
];

const achievements = [
  { icon: Shield, title: "First Session", description: "Hosted your first learning session", color: "text-blue-500", bg: "bg-blue-500/10" },
  { icon: Star, title: "Top Rated", description: "Maintained a 4.5+ rating for a month", color: "text-amber-500", bg: "bg-amber-500/10" },
  { icon: Flame, title: "7 Day Streak", description: "Logged in and interacted for 7 days straight", color: "text-orange-500", bg: "bg-orange-500/10" },
  { icon: BookOpen, title: "10 Skills", description: "Completed 10 different skills", color: "text-green-500", bg: "bg-green-500/10" },
  { icon: Trophy, title: "Campus Leader", description: "Reached top 3 on the campus leaderboard", color: "text-purple-500", bg: "bg-purple-500/10" },
];

const leaderboard = [
  { rank: 1, name: "Maya Rao", xp: 2450, isUser: false },
  { rank: 2, name: "Priya Sharma", xp: 1800, isUser: true },
  { rank: 3, name: "Arjun Kumar", xp: 1650, isUser: false },
];

const activities = [
  { id: 1, text: "Arjun just hosted a session on Public Speaking.", time: "2m ago" },
  { id: 2, text: "Maya rated you 5⭐ for Machine Learning.", time: "1h ago" },
  { id: 3, text: "New popular skill added: Advanced UI Design.", time: "3h ago" },
  { id: 4, text: "Vikram reached Level 5.", time: "5h ago" }
];

const statusColor = {
  Confirmed: "bg-primary/10 text-primary",
  Pending: "bg-accent/10 text-accent",
  Completed: "bg-muted text-muted-foreground"
};

function DashboardSidebar() {
  return (
    <Sidebar className="border-r">
      <SidebarContent className="pt-4">
        <div className="px-4 mb-6">
          <EklavyaLogo />
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors" activeClassName="bg-primary/10 text-primary">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="mt-auto px-4 pb-4">
          <Button variant="ghost" className="w-full justify-start gap-2 text-muted-foreground" asChild>
            <Link to="/"><LogOut className="h-4 w-4" /> Logout</Link>
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

const DashboardHome = () => {
  const [goalProgress, setGoalProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar on load
    const timer = setTimeout(() => setGoalProgress(66), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">

      {/* 1. Gamification Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2 gradient-hero rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, Priya!</h1>
                <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">Lvl 3</Badge>
              </div>
              <p className="text-white/80">Keep sharing your knowledge and inspiring others on campus.</p>
            </div>
            {/* Level & XP Bar Area */}
            <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 w-full sm:w-auto min-w-[200px]">
              <div className="flex justify-between items-end mb-2 text-sm">
                <span className="font-semibold">Level 3</span>
                <span className="text-white/80 text-xs text-right">450 / 600 XP</span>
              </div>
              <Progress value={75} className="h-2 bg-white/20 [&>div]:bg-white" />
            </div>
          </div>
        </motion.div>

        {/* Learning Streak Card */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-6 flex flex-col justify-center items-center text-center hover-lift relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <div className="h-16 w-16 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-3">
            <Flame className="h-8 w-8" />
          </div>
          <h3 className="text-3xl font-bold text-foreground">5 Days</h3>
          <p className="text-muted-foreground text-sm">Learning Streak 🔥</p>
        </motion.div>
      </div>

      {/* 2. Animated Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 hover-lift hover:shadow-primary/5 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">
              <CountUp target={s.value} />
            </div>
            <p className="text-sm font-medium text-foreground/80">{s.label}</p>
            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-green-500">
              <TrendingUp className="h-3 w-3" />
              <span>{s.growth} 🚀</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Left Column: Feed + Goals */}
        <div className="lg:col-span-2 space-y-6">

          {/* 3. Weekly Goal Widget */}
          <div className="glass-card p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary/10 transition-colors" />
            <div className="flex justify-between items-center mb-4 relative z-10">
              <div className="flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-lg">Weekly Goal</h2>
              </div>
              <span className="text-sm font-bold text-primary">{goalProgress}% Completed</span>
            </div>
            <div className="relative z-10 space-y-3">
              <p className="text-sm text-muted-foreground font-medium">Host 3 sessions this week (2/3)</p>
              <Progress value={goalProgress} className="h-3" />
            </div>
          </div>

          {/* 4. Achievements Row */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Medal className="h-5 w-5 text-accent" /> Achievements
            </h2>
            <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-none snap-x">
              <TooltipProvider delayDuration={200}>
                {achievements.map((a, i) => (
                  <Tooltip key={i}>
                    <TooltipTrigger asChild>
                      <motion.div whileHover={{ scale: 1.05, y: -2 }} className={`min-w-[100px] snap-center shrink-0 flex flex-col items-center justify-center p-4 rounded-xl border ${a.bg} cursor-pointer`}>
                        <a.icon className={`h-8 w-8 mb-2 ${a.color}`} />
                        <span className="text-xs font-semibold text-center leading-tight max-w-[80px]">{a.title}</span>
                      </motion.div>
                    </TooltipTrigger>
                    <TooltipContent side="bottom" className="max-w-[200px] text-center">
                      <p className="font-semibold">{a.title}</p>
                      <p className="text-xs text-muted-foreground">{a.description}</p>
                    </TooltipContent>
                  </Tooltip>
                ))}
              </TooltipProvider>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg">Upcoming Sessions</h2>
              <Button variant="ghost" size="sm" asChild><Link to="/dashboard/sessions">View All</Link></Button>
            </div>
            <div className="space-y-3">
              {sessions.map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{s.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.skill}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="text-muted-foreground hidden sm:inline">{s.date}</span>
                    <Badge className={statusColor[s.status]} variant="secondary">{s.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Leaderboard + Activity Feed */}
        <div className="space-y-6">

          {/* 5. Campus Leaderboard */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" /> Leaderboard
            </h2>
            <div className="space-y-3">
              {leaderboard.map((user) => (
                <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg border ${user.isUser ? 'bg-primary/5 border-primary/20' : 'bg-card border-border/50'} relative overflow-hidden`}>
                  {user.isUser && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}
                  <div className="flex items-center gap-3">
                    <div className="w-6 text-center font-bold text-muted-foreground">
                      {user.rank === 1 ? <Crown className="h-5 w-5 text-amber-500 mx-auto" /> : `#${user.rank}`}
                    </div>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">{user.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className={`text-sm font-semibold ${user.isUser ? 'text-primary' : ''}`}>
                        {user.name} {user.isUser && "(You)"}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-muted rounded-md">{user.xp} XP</span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-xs text-muted-foreground">View Full Ranking</Button>
          </div>

          {/* 6. Activity Feed */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent" /> Community Pulse
            </h2>
            <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border/50 before:to-transparent">
              <AnimatePresence>
                {activities.map((activity, i) => (
                  <motion.div key={activity.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center gap-3 z-10 bg-card pl-4">
                      <div className="w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20" />
                      <div>
                        <p className="text-sm font-medium">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const location = useLocation();
  const isHome = location.pathname === "/dashboard";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full font-poppins">
        <DashboardSidebar />
        <main className="flex-1 relative bg-muted/10">
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b px-6 py-3 flex items-center justify-between">
            <SidebarTrigger />
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link to="/dashboard/notifications">
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full" />
                </Link>
              </Button>
              <Link to="/dashboard/profile">
                <Avatar className="h-8 w-8 hover:ring-2 ring-primary/50 transition-all cursor-pointer">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">PS</AvatarFallback>
                </Avatar>
              </Link>
            </div>
          </header>
          <div className="p-6 max-w-6xl mx-auto">
            {isHome ? <DashboardHome /> : <Outlet />}
          </div>

        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;