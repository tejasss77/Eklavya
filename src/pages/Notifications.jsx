import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell, CalendarDays, Star, Trophy, MessageSquare,
    UserPlus, Shield, Check, X, Settings, ArrowRight, Video
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data for notifications
const initialNotifications = [
    {
        id: 1,
        type: "session",
        title: "Session Request",
        message: "Amit Kumar requested a session on 'Python for Beginners'.",
        time: "10 mins ago",
        unread: true,
        actionRequired: true,
        icon: Video,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20"
    },
    {
        id: 2,
        type: "system",
        title: "Achievement Unlocked! 🏆",
        message: "You unlocked the '7 Day Streak' badge. Keep it up!",
        time: "1 hour ago",
        unread: true,
        actionRequired: false,
        icon: Trophy,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20"
    },
    {
        id: 3,
        type: "community",
        title: "New Rating Received",
        message: "Priya S. rated your 'JavaScript Basics' session 5 stars.",
        time: "3 hours ago",
        unread: false,
        actionRequired: false,
        icon: Star,
        color: "text-orange-500",
        bg: "bg-orange-500/10",
        border: "border-orange-500/20"
    },
    {
        id: 4,
        type: "session",
        title: "Session Reminder",
        message: "Your session with Sarah Chen starts in 30 minutes.",
        time: "5 hours ago",
        unread: false,
        actionRequired: false,
        icon: CalendarDays,
        color: "text-primary",
        bg: "bg-primary/10",
        border: "border-primary/20"
    },
    {
        id: 5,
        type: "community",
        title: "New Follower",
        message: "Rahul Davis started following you.",
        time: "1 day ago",
        unread: false,
        actionRequired: false,
        icon: UserPlus,
        color: "text-green-500",
        bg: "bg-green-500/10",
        border: "border-green-500/20"
    }
];

const Notifications = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [activeTab, setActiveTab] = useState("all");

    // Filter logic
    const filteredNotifications = notifications.filter(notif => {
        if (activeTab === "all") return true;
        return notif.type === activeTab;
    });

    const unreadCount = notifications.filter(n => n.unread).length;

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, unread: false } : n));
    };

    const removeNotification = (id) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    const NotificationCard = ({ notification }) => {
        const Icon = notification.icon;

        return (
            <motion.div
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-4 rounded-xl border relative overflow-hidden transition-all hover:shadow-md ${notification.unread
                        ? `bg-card border-border shadow-sm`
                        : `bg-muted/30 border-transparent opacity-80 hover:opacity-100`
                    }`}
            >
                {notification.unread && (
                    <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/20" />
                )}

                <div className="flex gap-4">
                    <div className={`mt-1 h-10 w-10 shrink-0 rounded-full flex items-center justify-center ${notification.bg} ${notification.color}`}>
                        <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex-1 pr-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                            <h3 className={`font-semibold ${notification.unread ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {notification.title}
                            </h3>
                            <span className="text-xs font-medium text-muted-foreground">{notification.time}</span>
                        </div>

                        <p className={`text-sm mb-3 ${notification.unread ? 'text-muted-foreground' : 'text-muted-foreground/80'}`}>
                            {notification.message}
                        </p>

                        {notification.actionRequired && (
                            <div className="flex gap-2 mt-3">
                                <Button size="sm" className="h-8 gap-1 shadow-sm px-4" onClick={() => removeNotification(notification.id)}>
                                    <Check className="h-3.5 w-3.5" /> Accept
                                </Button>
                                <Button variant="outline" size="sm" className="h-8 gap-1 border-destructive/30 text-destructive hover:bg-destructive/10" onClick={() => removeNotification(notification.id)}>
                                    <X className="h-3.5 w-3.5" /> Decline
                                </Button>
                            </div>
                        )}

                        {!notification.actionRequired && notification.type === "system" && (
                            <Button variant="link" className="h-auto p-0 text-sm text-primary font-semibold gap-1">
                                View Details <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                        )}
                    </div>
                </div>

                {/* Mark as read overlay button for unread notifications */}
                {notification.unread && (
                    <button
                        onClick={() => markAsRead(notification.id)}
                        className="absolute inset-0 w-full h-full opacity-0 hover:opacity-100 bg-background/5 backdrop-blur-[1px] flex items-center justify-center transition-opacity z-10"
                    >
                        <Badge variant="secondary" className="bg-background/80 shadow-sm backdrop-blur-md">Mark as Read</Badge>
                    </button>
                )}
            </motion.div>
        );
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <Bell className="h-7 w-7 text-primary" />
                        </div>
                        Notifications
                        {unreadCount > 0 && (
                            <Badge className="ml-2 h-6 px-2 rounded-full">{unreadCount} New</Badge>
                        )}
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                        <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-muted-foreground hover:text-foreground">
                            <Check className="h-4 w-4 mr-2" />
                            Mark all as read
                        </Button>
                    )}
                    <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                        <Settings className="h-4 w-4 text-muted-foreground" />
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-muted/50 p-1 w-full sm:w-auto overflow-x-auto flex-nowrap justify-start sm:justify-center rounded-xl border mb-6">
                    <TabsTrigger value="all" className="rounded-lg px-4 flex-1">
                        All
                    </TabsTrigger>
                    <TabsTrigger value="session" className="rounded-lg px-4 flex-1 whitespace-nowrap">
                        <Video className="h-4 w-4 mr-2 hidden sm:inline" /> Sessions
                    </TabsTrigger>
                    <TabsTrigger value="community" className="rounded-lg px-4 flex-1 whitespace-nowrap">
                        <MessageSquare className="h-4 w-4 mr-2 hidden sm:inline" /> Community
                    </TabsTrigger>
                    <TabsTrigger value="system" className="rounded-lg px-4 flex-1 whitespace-nowrap">
                        <Trophy className="h-4 w-4 mr-2 hidden sm:inline" /> Gamification
                    </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="mt-0 outline-none">
                    <div className="flex flex-col gap-3">
                        <AnimatePresence mode="popLayout">
                            {filteredNotifications.length > 0 ? (
                                filteredNotifications.map(notification => (
                                    <NotificationCard key={notification.id} notification={notification} />
                                ))
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-center py-16 border-2 border-dashed rounded-xl bg-card/30"
                                >
                                    <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                    <h3 className="text-xl font-semibold mb-2">All caught up!</h3>
                                    <p className="text-muted-foreground">You don't have any notifications in this category.</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default Notifications;
