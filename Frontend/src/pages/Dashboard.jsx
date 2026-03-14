import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home,
  BookOpen,
  CalendarDays,
  Compass,
  Bell,
  User,
  LogOut,
  Flame,
  Trophy,
  Medal,
  Crown,
  Target,
  Activity,
  Send,
  Star,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import EklavyaLogo from "@/components/EklavyaLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { clearAuthSession, getStoredUser } from "@/lib/auth";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const navItems = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "My Skills", url: "/dashboard/skills", icon: BookOpen },
  { title: "My Sessions", url: "/dashboard/sessions", icon: CalendarDays },
  { title: "Explore", url: "/explore", icon: Compass },
  { title: "Notifications", url: "/dashboard/notifications", icon: Bell },
  { title: "Profile", url: "/dashboard/profile", icon: User },
];

const initialsFromName = (name) =>
  String(name || "User")
    .split(" ")
    .map((chunk) => chunk[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const relativeTime = (value) => {
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  const seconds = Math.max(1, Math.floor(diff / 1000));

  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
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
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
                      activeClassName="bg-primary/10 text-primary"
                    >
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
            <Link to="/" onClick={clearAuthSession}>
              <LogOut className="h-4 w-4" /> Logout
            </Link>
          </Button>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}

const statCards = [
  { key: "sessionsHosted", label: "Sessions Hosted", icon: CalendarDays },
  { key: "sessionsAttended", label: "Sessions Attended", icon: BookOpen },
  { key: "avgRating", label: "Avg Rating", icon: Star },
  { key: "skillsListed", label: "Skills Listed", icon: Zap },
];

const DashboardHome = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState(null);
  const [postText, setPostText] = useState("");
  const [posting, setPosting] = useState(false);

  const loadOverview = async () => {
    setLoading(true);
    try {
      const payload = await api.getDashboardOverview();
      setOverview(payload);
    } catch (error) {
      toast({
        title: "Could not load dashboard",
        description: error.message || "Please refresh and try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const createPost = async () => {
    if (!postText.trim()) {
      return;
    }

    setPosting(true);
    try {
      await api.createCommunityPost(postText.trim());
      setPostText("");
      await loadOverview();
      toast({ title: "Posted", description: "Your update is now in community pulse." });
    } catch (error) {
      toast({
        title: "Post failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    } finally {
      setPosting(false);
    }
  };

  const awards = overview?.awards || [];
  const leaderboard = overview?.leaderboard || [];
  const pulse = overview?.communityPulse || [];

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading dashboard...</p>;
  }

  if (!overview) {
    return <p className="text-sm text-muted-foreground">Dashboard data unavailable.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="md:col-span-2 gradient-hero rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold">Welcome back, {overview.user.name}!</h1>
                <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-0">
                  Lvl {overview.levelMeta.level}
                </Badge>
              </div>
              <p className="text-white/80">Your progress now reflects real sessions, skills and activity.</p>
            </div>
            <div className="bg-black/20 backdrop-blur-md rounded-xl p-4 w-full sm:w-auto min-w-[220px]">
              <div className="flex justify-between items-end mb-2 text-sm">
                <span className="font-semibold">Level {overview.levelMeta.level}</span>
                <span className="text-white/80 text-xs text-right">
                  {overview.levelMeta.xp} / {overview.levelMeta.nextLevelXp} XP
                </span>
              </div>
              <Progress value={overview.levelMeta.levelProgress} className="h-2 bg-white/20 [&>div]:bg-white" />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-2xl p-6 flex flex-col justify-center items-center text-center hover-lift relative overflow-hidden">
          <div className="h-16 w-16 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-3">
            <Flame className="h-8 w-8" />
          </div>
          <h3 className="text-3xl font-bold text-foreground">{overview.user.learningStreak} Days</h3>
          <p className="text-muted-foreground text-sm">Learning Streak 🔥</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <motion.div key={card.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5 hover-lift hover:shadow-primary/5 transition-all group">
            <div className="p-2 bg-primary/10 rounded-lg w-fit mb-3">
              <card.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="text-3xl font-bold mb-1">
              {card.key === "avgRating" ? Number(overview.stats.avgRating).toFixed(1) : overview.stats[card.key] || 0}
            </div>
            <p className="text-sm font-medium text-foreground/80">{card.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> Weekly Goal
              </h2>
              <span className="text-sm font-bold text-primary">{overview.weeklyGoal.progress}% Completed</span>
            </div>
            <p className="text-sm text-muted-foreground font-medium mb-2">
              Host {overview.weeklyGoal.target} sessions this week ({overview.weeklyGoal.hostedThisWeek}/{overview.weeklyGoal.target})
            </p>
            <Progress value={overview.weeklyGoal.progress} className="h-3" />
          </div>

          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Medal className="h-5 w-5 text-accent" /> Achievements
            </h2>
            {awards.length === 0 ? (
              <p className="text-sm text-muted-foreground">No awards yet — complete sessions and stay active to unlock them.</p>
            ) : (
              <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-none snap-x">
                {awards.map((award) => (
                  <div key={award.key} className="min-w-[120px] snap-center shrink-0 flex flex-col items-center justify-center p-4 rounded-xl border bg-primary/5">
                    <span className="text-xs font-semibold text-center leading-tight">{award.title}</span>
                    <span className="text-[11px] text-muted-foreground text-center mt-1">{award.description}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-lg">Upcoming Sessions</h2>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard/sessions">View All</Link>
              </Button>
            </div>
            <div className="space-y-3">
              {overview.upcomingSessions.length === 0 ? (
                <p className="text-sm text-muted-foreground">No upcoming sessions.</p>
              ) : (
                overview.upcomingSessions.map((session) => (
                  <div key={session._id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                    <div>
                      <p className="font-semibold text-sm">{session.counterpartName || "Unknown"}</p>
                      <p className="text-xs text-muted-foreground">{session.skillTitle}</p>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span className="text-muted-foreground hidden sm:inline">{new Date(session.date).toLocaleString()}</span>
                      <Badge variant="secondary">{session.status}</Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" /> Leaderboard
            </h2>
            <div className="space-y-3">
              {leaderboard.slice(0, 5).map((entry) => (
                <div key={entry.userId} className={`flex items-center justify-between p-3 rounded-lg border ${entry.isCurrentUser ? "bg-primary/5 border-primary/20" : "bg-card border-border/50"}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-6 text-center font-bold text-muted-foreground">
                      {entry.rank === 1 ? <Crown className="h-5 w-5 text-amber-500 mx-auto" /> : `#${entry.rank}`}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${entry.isCurrentUser ? "text-primary" : ""}`}>
                        {entry.name} {entry.isCurrentUser && "(You)"}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 bg-muted rounded-md">{entry.xp} XP</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-6">
            <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5 text-accent" /> Community Pulse
            </h2>
            <div className="space-y-3 mb-4">
              <Textarea
                placeholder="Share an update with the community..."
                value={postText}
                onChange={(event) => setPostText(event.target.value)}
                className="min-h-[90px]"
              />
              <Button onClick={createPost} disabled={posting || !postText.trim()} className="w-full gap-2">
                <Send className="h-4 w-4" /> {posting ? "Posting..." : "Post Update"}
              </Button>
            </div>
            <div className="space-y-3 max-h-80 overflow-auto pr-1">
              {pulse.length === 0 ? (
                <p className="text-sm text-muted-foreground">No community updates yet.</p>
              ) : (
                pulse.map((item) => (
                  <div key={item._id} className="p-3 rounded-lg border bg-card/50">
                    <p className="text-sm font-medium">{item.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {item.authorName} • {relativeTime(item.createdAt)}
                    </p>
                  </div>
                ))
              )}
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
  const [userName, setUserName] = useState(getStoredUser()?.name || "User");

  useEffect(() => {
    const cached = getStoredUser();
    if (cached?.name) {
      setUserName(cached.name);
    }
  }, [location.pathname]);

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
                </Link>
              </Button>
              <Link to="/dashboard/profile">
                <Avatar className="h-8 w-8 hover:ring-2 ring-primary/50 transition-all cursor-pointer">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                    {initialsFromName(userName)}
                  </AvatarFallback>
                </Avatar>
              </Link>
            </div>
          </header>
          <div className="p-6 max-w-6xl mx-auto">{isHome ? <DashboardHome /> : <Outlet />}</div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;