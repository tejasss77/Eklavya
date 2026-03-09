import { useState } from "react";
import { motion } from "framer-motion";
import {
    User, Award, Star, Flame, MapPin, Link as LinkIcon,
    CalendarDays, Target, Shield, Zap, Edit, Trophy, BookOpen, Clock, Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

// Mock Profile Data
const userProfile = {
    name: "Priya Sharma",
    username: "@priya_codes",
    bio: "Full-stack developer & UI/UX enthusiast. Love building communities and mentoring juniors in React & Node.js.",
    campus: "Vellore Institute of Technology",
    joined: "Aug 2025",
    level: 5,
    xp: 3450,
    nextLevelXp: 5000,
    socials: {
        github: "github.com/priyas",
        linkedin: "linkedin.com/in/priyasharma"
    },
    stats: {
        sessionsHosted: 42,
        sessionsAttended: 18,
        avgRating: 4.8,
        totalHours: 120
    }
};

const badges = [
    { id: 1, name: "Top 1% Mentor", icon: Trophy, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20", description: "Consistently rated 5 stars by learners." },
    { id: 2, name: "7 Day Streak", icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20", description: "Logged in and learned for 7 consecutive days." },
    { id: 3, name: "First Session", icon: Shield, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20", description: "Successfully hosted your first session." },
    { id: 4, name: "Fast Learner", icon: Zap, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20", description: "Completed 5 skills in one month." },
    { id: 5, name: "Early Adopter", icon: Star, color: "text-primary", bg: "bg-primary/10", border: "border-primary/20", description: "Joined during the platform's beta phase." },
];

const recentActivity = [
    { id: 1, text: "Hosted a session on Advanced React Hooks.", time: "2 hours ago", type: "teach" },
    { id: 2, text: "Earned the '7 Day Streak' badge.", time: "1 day ago", type: "badge" },
    { id: 3, text: "Received a 5-star rating from Amit Kumar.", time: "2 days ago", type: "review" },
    { id: 4, text: "Attended 'Introduction to Go' by Sarah Chen.", time: "3 days ago", type: "learn" },
];

const reviews = [
    { id: 1, author: "Rahul Davis", rating: 5, text: "Priya explains complex topics so clearly! The React session was amazing.", date: "Oct 24, 2026" },
    { id: 2, author: "Amit Kumar", rating: 5, text: "Very patient mentor. Helped me fix a stubborn bug in my project.", date: "Oct 22, 2026" },
];

const Profile = () => {
    const xpProgress = (userProfile.xp / userProfile.nextLevelXp) * 100;

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">

            {/* 1. Player Card Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="gradient-hero rounded-2xl p-1 text-white relative overflow-hidden shadow-xl shadow-primary/10"
            >
                {/* Inner Glass Container */}
                <div className="bg-background/95 backdrop-blur-3xl rounded-xl p-6 md:p-10 relative">
                    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">

                        {/* Avatar & Level Ring */}
                        <div className="relative shrink-0 group">
                            <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                            <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-amber-500 via-primary to-blue-500">
                                <Avatar className="h-32 w-32 border-4 border-background">
                                    <AvatarFallback className="text-4xl font-bold bg-muted text-foreground">
                                        {userProfile.name.slice(0, 2)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-background border-2 border-primary text-primary font-bold px-4 py-1 rounded-full text-sm shadow-lg whitespace-nowrap">
                                Lvl {userProfile.level}
                            </div>
                        </div>

                        {/* Name & Bio */}
                        <div className="flex-1 space-y-4">
                            <div>
                                <h1 className="text-3xl font-bold text-foreground">{userProfile.name}</h1>
                                <p className="text-muted-foreground font-medium">{userProfile.username}</p>
                            </div>

                            <p className="text-foreground/80 max-w-2xl text-sm md:text-base leading-relaxed">
                                {userProfile.bio}
                            </p>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" /> {userProfile.campus}</span>
                                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> Joined {userProfile.joined}</span>
                                <a href="#" className="flex items-center gap-1.5 text-primary hover:underline"><LinkIcon className="h-4 w-4" /> GitHub</a>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
                            <Button className="w-full gap-2 rounded-xl shadow-md"><Edit className="h-4 w-4" /> Edit Profile</Button>
                            <Button variant="outline" className="w-full gap-2 rounded-xl"><Settings className="h-4 w-4" /> Settings</Button>
                        </div>
                    </div>

                    {/* XP Progress Bar beneath the header info */}
                    <div className="mt-10 pt-6 border-t border-border/50">
                        <div className="flex justify-between items-end mb-2 text-sm text-foreground">
                            <span className="font-semibold text-primary flex items-center gap-2">
                                <Target className="h-4 w-4" /> Journey to Level {userProfile.level + 1}
                            </span>
                            <span className="text-muted-foreground font-medium">{userProfile.xp} / {userProfile.nextLevelXp} XP</span>
                        </div>
                        <Progress value={xpProgress} className="h-3 rounded-full bg-primary/10" />
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT COLUMN: Stats & Trophy Cabinet */}
                <div className="space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                            <div className="text-2xl font-bold">{userProfile.stats.sessionsHosted}</div>
                            <div className="text-xs text-muted-foreground font-medium">Sessions Hosted</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <BookOpen className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold">{userProfile.stats.sessionsAttended}</div>
                            <div className="text-xs text-muted-foreground font-medium">Sessions Attended</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Star className="h-6 w-6 text-amber-500 mx-auto mb-2 fill-amber-500" />
                            <div className="text-2xl font-bold">{userProfile.stats.avgRating}</div>
                            <div className="text-xs text-muted-foreground font-medium">Average Rating</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Clock className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold">{userProfile.stats.totalHours}h</div>
                            <div className="text-xs text-muted-foreground font-medium">Total Commt. Time</div>
                        </motion.div>
                    </div>

                    {/* Trophy Cabinet */}
                    <div className="glass-card p-6 rounded-2xl border border-border/50">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-bold text-lg flex items-center gap-2">
                                <Trophy className="h-5 w-5 text-amber-500" /> Trophy Cabinet
                            </h2>
                            <Button variant="link" className="text-xs h-auto p-0">View All</Button>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {badges.map((badge, i) => (
                                <motion.div
                                    key={badge.id}
                                    whileHover={{ scale: 1.05 }}
                                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-help ${badge.bg} ${badge.border} flex-1 min-w-[140px]`}
                                    title={badge.description}
                                >
                                    <div className={`p-2 rounded-lg bg-background/50 ${badge.color}`}>
                                        <badge.icon className="h-5 w-5" />
                                    </div>
                                    <span className="text-sm font-bold leading-tight">{badge.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: Tabs (Activity & Reviews) */}
                <div className="lg:col-span-2 space-y-6">
                    <Tabs defaultValue="activity" className="w-full">
                        <TabsList className="bg-muted/50 p-1 rounded-xl border mb-6 inline-flex w-full md:w-auto h-auto">
                            <TabsTrigger value="activity" className="rounded-lg px-6 py-2.5 flex-1 md:flex-none">Timeline</TabsTrigger>
                            <TabsTrigger value="reviews" className="rounded-lg px-6 py-2.5 flex-1 md:flex-none">Wall of Love</TabsTrigger>
                        </TabsList>

                        <TabsContent value="activity" className="space-y-4 outline-none">
                            <div className="glass-card p-6 rounded-2xl border border-border/50">
                                <h2 className="font-bold text-lg mb-6 flex items-center gap-2">Recent Activity</h2>
                                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-border before:via-border/50 before:to-transparent">
                                    {recentActivity.map((item, i) => (
                                        <div key={item.id} className="relative flex items-center justify-between group pl-12 pr-4">
                                            {/* Timeline dot */}
                                            <div className="absolute left-0 w-10 h-10 flex items-center justify-center">
                                                <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-background z-10" />
                                            </div>

                                            <div className="bg-background/50 p-4 rounded-xl border w-full hover:shadow-md transition-shadow">
                                                <p className="text-sm font-medium text-foreground mb-1">{item.text}</p>
                                                <p className="text-xs text-muted-foreground">{item.time}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>

                        <TabsContent value="reviews" className="space-y-4 outline-none">
                            <div className="glass-card p-6 rounded-2xl border border-border/50">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="font-bold text-lg flex items-center gap-2">
                                        <Star className="h-5 w-5 text-amber-500" /> Learner Reviews
                                    </h2>
                                    <Badge variant="secondary" className="font-bold"><Star className="h-3 w-3 mr-1 fill-amber-500 text-amber-500" /> {userProfile.stats.avgRating} / 5</Badge>
                                </div>

                                <div className="grid gap-4">
                                    {reviews.map(review => (
                                        <div key={review.id} className="bg-background/50 p-5 rounded-xl border space-y-3">
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-2">
                                                    <Avatar className="h-8 w-8">
                                                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{review.author.slice(0, 2)}</AvatarFallback>
                                                    </Avatar>
                                                    <div>
                                                        <div className="font-semibold text-sm">{review.author}</div>
                                                        <div className="text-xs text-muted-foreground">{review.date}</div>
                                                    </div>
                                                </div>
                                                <div className="flex gap-0.5 text-amber-500">
                                                    {Array(review.rating).fill(0).map((_, i) => (
                                                        <Star key={i} className="h-4 w-4 fill-amber-500" />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className="text-sm text-foreground/80 italic">"{review.text}"</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>

            </div>
        </div>
    );
};

export default Profile;
