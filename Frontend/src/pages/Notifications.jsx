import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Bell,
    Trophy,
    MessageSquare,
    Check,
    X,
    Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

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

const Notifications = () => {
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState("all");
    const [loading, setLoading] = useState(true);
    const [notifications, setNotifications] = useState([]);
    const [updating, setUpdating] = useState("");

    const loadNotifications = async () => {
        setLoading(true);
        try {
            const payload = await api.getNotifications();
            setNotifications(payload.notifications || []);
        } catch (error) {
            toast({
                title: "Failed to load notifications",
                description: error.message || "Please refresh and try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadNotifications();
    }, []);

    const filteredNotifications = useMemo(() => {
        if (activeTab === "all") {
            return notifications;
        }

        return notifications.filter((notification) => notification.type === activeTab);
    }, [activeTab, notifications]);

    const unreadCount = notifications.filter((notification) => !notification.read).length;

    const markAllAsRead = async () => {
        try {
            await api.markAllNotificationsRead();
            await loadNotifications();
        } catch (error) {
            toast({
                title: "Could not mark all as read",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        }
    };

    const markAsRead = async (notificationId) => {
        setUpdating(notificationId);
        try {
            await api.markNotificationRead(notificationId);
            setNotifications((current) =>
                current.map((notification) =>
                    notification._id === notificationId ? { ...notification, read: true } : notification,
                ),
            );
        } catch (error) {
            toast({
                title: "Could not mark notification",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setUpdating("");
        }
    };

    const handleAction = async (notification, status) => {
        const sessionId = notification.actionMeta?.sessionId;

        if (!sessionId) {
            return;
        }

        setUpdating(notification._id);
        try {
            await api.updateSessionStatus(sessionId, status);
            await api.markNotificationRead(notification._id);
            await loadNotifications();
            toast({
                title: "Session updated",
                description: `Request ${status}.`,
            });
        } catch (error) {
            toast({
                title: "Action failed",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setUpdating("");
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-xl">
                            <Bell className="h-7 w-7 text-primary" />
                        </div>
                        Notifications
                        {unreadCount > 0 && <Badge className="ml-2 h-6 px-2 rounded-full">{unreadCount} New</Badge>}
                    </h1>
                </div>

                {unreadCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                        <Check className="h-4 w-4 mr-2" /> Mark all as read
                    </Button>
                )}
            </div>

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
                        <Trophy className="h-4 w-4 mr-2 hidden sm:inline" /> System
                    </TabsTrigger>
                </TabsList>

                <TabsContent value={activeTab} className="mt-0 outline-none">
                    <div className="flex flex-col gap-3">
                        {loading ? (
                            <p className="text-sm text-muted-foreground">Loading notifications...</p>
                        ) : (
                            <AnimatePresence mode="popLayout">
                                {filteredNotifications.length > 0 ? (
                                    filteredNotifications.map((notification) => (
                                        <motion.div
                                            key={notification._id}
                                            layout
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className={`p-4 rounded-xl border transition-all ${
                                                notification.read ? "bg-muted/30 border-transparent opacity-80" : "bg-card border-border shadow-sm"
                                            }`}
                                        >
                                            <div className="flex items-start justify-between gap-3 mb-1">
                                                <h3 className="font-semibold">{notification.title}</h3>
                                                <span className="text-xs text-muted-foreground">{relativeTime(notification.createdAt)}</span>
                                            </div>
                                            <p className="text-sm text-muted-foreground">{notification.message}</p>

                                            <div className="flex gap-2 mt-3">
                                                {notification.actionRequired && notification.type === "session" ? (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            className="h-8 gap-1 shadow-sm px-4"
                                                            disabled={updating === notification._id}
                                                            onClick={() => handleAction(notification, "accepted")}
                                                        >
                                                            <Check className="h-3.5 w-3.5" /> Accept
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 gap-1 border-destructive/30 text-destructive hover:bg-destructive/10"
                                                            disabled={updating === notification._id}
                                                            onClick={() => handleAction(notification, "cancelled")}
                                                        >
                                                            <X className="h-3.5 w-3.5" /> Decline
                                                        </Button>
                                                    </>
                                                ) : !notification.read ? (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        disabled={updating === notification._id}
                                                        onClick={() => markAsRead(notification._id)}
                                                    >
                                                        Mark as read
                                                    </Button>
                                                ) : null}
                                            </div>
                                        </motion.div>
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
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default Notifications;
