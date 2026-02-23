import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home, BookOpen, CalendarDays, Compass, Bell, User, Plus, Star, Edit, Trash2, LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavLink } from "@/components/NavLink";
import EklavyaLogo from "@/components/EklavyaLogo";

const navItems = [
  { title: "Home", url: "/dashboard", icon: Home },
  { title: "My Skills", url: "/dashboard/skills", icon: BookOpen },
  { title: "My Sessions", url: "/dashboard/sessions", icon: CalendarDays },
  { title: "Explore", url: "/explore", icon: Compass },
  { title: "Notifications", url: "/dashboard/notifications", icon: Bell },
  { title: "Profile", url: "/dashboard/profile", icon: User },
];

function CountUp({ target, duration = 1500 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{count}</span>;
}

const stats = [
  { label: "Sessions Hosted", value: 24, icon: CalendarDays },
  { label: "Sessions Attended", value: 18, icon: BookOpen },
  { label: "Avg Rating", value: 4.8, icon: Star },
  { label: "Skills Listed", value: 5, icon: Compass },
];

const sessions = [
  { name: "Arjun K.", skill: "Public Speaking", date: "Feb 25, 2026", status: "Confirmed" },
  { name: "Maya R.", skill: "UI/UX Basics", date: "Feb 27, 2026", status: "Pending" },
  { name: "Rohan D.", skill: "Guitar Intro", date: "Mar 1, 2026", status: "Completed" },
];

const mySkills = [
  { name: "Machine Learning", level: "Expert" },
  { name: "Python Programming", level: "Expert" },
  { name: "Data Visualization", level: "Advanced" },
];

const reviews = [
  { name: "Rahul M.", text: "Amazing mentor! Made ML concepts crystal clear.", rating: 5 },
  { name: "Anita K.", text: "Very patient and knowledgeable. Will book again.", rating: 5 },
];

const statusColor: Record<string, string> = {
  Confirmed: "bg-primary/10 text-primary",
  Pending: "bg-accent/10 text-accent",
  Completed: "bg-muted text-muted-foreground",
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
                    <NavLink to={item.url} end className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-muted transition-colors"
                      activeClassName="bg-primary/10 text-primary">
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

const DashboardHome = () => (
  <div className="space-y-8">
    {/* Welcome */}
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      className="gradient-hero rounded-2xl p-8 text-white">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back, Priya! 👋</h1>
      <p className="text-white/80">Keep sharing your knowledge and inspiring others on campus.</p>
    </motion.div>

    {/* Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s, i) => (
        <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }} className="glass-card p-5 text-center hover-lift">
          <s.icon className="h-6 w-6 text-primary mx-auto mb-2" />
          <div className="text-2xl font-bold">
            {typeof s.value === "number" && s.value % 1 === 0 ? <CountUp target={s.value} /> : s.value}
          </div>
          <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
        </motion.div>
      ))}
    </div>

    {/* Upcoming Sessions */}
    <div className="glass-card p-6">
      <h2 className="font-semibold text-lg mb-4">Upcoming Sessions</h2>
      <div className="space-y-3">
        {sessions.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">{s.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.skill}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-muted-foreground hidden sm:inline">{s.date}</span>
              <Badge className={statusColor[s.status]} variant="secondary">{s.status}</Badge>
            </div>
          </motion.div>
        ))}
      </div>
    </div>

    {/* My Skills */}
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-lg">My Listed Skills</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mySkills.map((s) => (
          <div key={s.name} className="flex items-center justify-between p-4 rounded-lg border bg-card hover-lift">
            <div>
              <p className="font-medium text-sm">{s.name}</p>
              <Badge variant="secondary" className="text-xs mt-1">{s.level}</Badge>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-3.5 w-3.5" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Reviews */}
    <div className="glass-card p-6">
      <h2 className="font-semibold text-lg mb-4">Recent Reviews</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {reviews.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="p-4 rounded-lg border bg-card">
            <div className="flex gap-1 mb-2">
              {Array.from({ length: r.rating }).map((_, j) => (
                <Star key={j} className="h-3.5 w-3.5 fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic mb-2">"{r.text}"</p>
            <p className="text-xs font-semibold">— {r.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const location = useLocation();
  const isHome = location.pathname === "/dashboard";

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full font-poppins">
        <DashboardSidebar />
        <main className="flex-1 relative">
          <header className="sticky top-0 z-40 glass-card border-b px-6 py-3 flex items-center justify-between">
            <SidebarTrigger />
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-accent rounded-full" />
              </Button>
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">PS</AvatarFallback>
              </Avatar>
            </div>
          </header>
          <div className="p-6 max-w-5xl mx-auto">
            {isHome ? <DashboardHome /> : <Outlet />}
          </div>
          {/* FAB */}
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50">
            <Button size="lg" className="rounded-full h-14 w-14 shadow-xl shadow-primary/30">
              <Plus className="h-6 w-6" />
            </Button>
          </motion.div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
