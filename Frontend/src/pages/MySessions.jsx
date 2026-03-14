import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, BookOpen, Clock, Video, User, Star, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { getStoredUser } from "@/lib/auth";

const formatDate = (value) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Invalid date";
  }

  return date.toLocaleString();
};

const MySessions = () => {
    const { toast } = useToast();
    const [activePerspective, setActivePerspective] = useState("learner");
    const [activeTab, setActiveTab] = useState("upcoming");
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState("");

    const currentUserId = getStoredUser()?._id;

    const fetchSessions = async () => {
        setLoading(true);
        try {
            const payload = await api.getSessions({ role: activePerspective });
            setSessions(payload.sessions || []);
        } catch (error) {
            toast({
                title: "Failed to load sessions",
                description: error.message || "Please refresh and try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSessions();
    }, [activePerspective]);

    const sessionsForPerspective = useMemo(() =>
        sessions.filter((session) => {
            if (activePerspective === "learner") {
                return String(session.learnerId?._id || session.learnerId) === String(currentUserId);
            }

            return String(session.teacherId?._id || session.teacherId) === String(currentUserId);
        }),
    [activePerspective, currentUserId, sessions]);

    const upcomingFiltered = useMemo(() =>
        sessionsForPerspective.filter(
            (session) => ["pending", "accepted"].includes(session.status),
        ),
    [sessionsForPerspective]);

    const pendingFiltered = useMemo(() =>
        sessionsForPerspective.filter((session) => session.status === "pending"),
    [sessionsForPerspective]);

    const pastFiltered = useMemo(() =>
        sessionsForPerspective.filter((session) => ["completed", "cancelled"].includes(session.status)),
    [sessionsForPerspective]);

    const updateStatus = async (sessionId, status) => {
        setUpdatingId(sessionId);
        try {
            await api.updateSessionStatus(sessionId, status);
            toast({ title: "Session updated", description: `Session marked as ${status}.` });
            await fetchSessions();
        } catch (error) {
            toast({
                title: "Update failed",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setUpdatingId("");
        }
    };

    const renderEmptyState = (icon, title, description) => (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed rounded-xl bg-card/50 mt-6"
        >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground max-w-sm mb-6">{description}</p>
            <Button>Explore Mentors</Button>
        </motion.div>
    );

    const SessionCard = ({ session, isUpcoming = false, isPast = false, isPending = false }) => {
        const isTeaching = activePerspective === "teacher";
        const person = isTeaching ? session.learnerId : session.teacherId;
        const personName = person?.name || "Unknown user";
        const personRole = isTeaching ? "Learner" : "Mentor";
        const themeColor = isTeaching ? "text-amber-500 bg-amber-500/10 border-amber-500/20" : "text-blue-500 bg-blue-500/10 border-blue-500/20";

        return (
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass-card p-5 group hover-lift border border-border/50 relative overflow-hidden"
            >
                {/* Background glow indicating role context */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:scale-110 ${isTeaching ? 'bg-amber-500/5' : 'bg-blue-500/5'}`} />

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12 border-2 border-background shadow-sm">
                                <AvatarFallback className={`${themeColor} font-bold`}>{personName.slice(0, 2).toUpperCase()}</AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="font-bold text-lg">{session.skillId?.title || "Skill Session"}</h3>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-0.5">
                                    <User className="h-3 w-3" />
                                    <span>with <span className="font-medium text-foreground">{personName}</span> ({personRole})</span>
                                </div>
                            </div>
                        </div>
                        {isUpcoming && <Badge className={`${themeColor} hover:${themeColor}`}>{session.status}</Badge>}
                        {isPast && <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">{session.status}</Badge>}
                        {isPending && <Badge variant="outline" className="bg-orange-500/10 text-orange-500 border-orange-500/20">Pending</Badge>}
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
                        <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 text-sm font-medium">
                                <CalendarDays className="h-4 w-4 text-primary" />
                                {formatDate(session.date)}
                            </div>
                            {!!session.meetingLink && (
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <Clock className="h-3.5 w-3.5" />
                                    Meeting link available
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2">
                            {isUpcoming && !!session.meetingLink && (
                                <Button size="sm" className="gap-2 shadow-md shadow-primary/20 rounded-lg" asChild>
                                    <a href={session.meetingLink} target="_blank" rel="noreferrer">
                                        <Video className="h-4 w-4" /> Join
                                    </a>
                                </Button>
                            )}

                            {isPending && activePerspective === "teacher" && (
                                <>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="border-destructive/50 text-destructive hover:bg-destructive/10 rounded-lg"
                                        disabled={updatingId === session._id}
                                        onClick={() => updateStatus(session._id, "cancelled")}
                                    >
                                        Decline
                                    </Button>
                                    <Button
                                        size="sm"
                                        className="rounded-lg shadow-md shadow-primary/20"
                                        disabled={updatingId === session._id}
                                        onClick={() => updateStatus(session._id, "accepted")}
                                    >
                                        Accept
                                    </Button>
                                </>
                            )}

                            {isPast && (
                                <div className="flex items-center gap-1 bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-lg text-sm font-bold">
                                    <Star className="h-4 w-4 fill-amber-500" /> {person?.rating || 0}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <CalendarDays className="h-8 w-8 text-primary" />
                        My Sessions
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage your upcoming schedules and learning journey.</p>
                </div>
            </div>

            {/* Master Toggle: Learning vs Teaching */}
            <div className="bg-card border p-1.5 rounded-xl inline-flex gap-1 w-full sm:w-auto shadow-sm">
                <button
                    onClick={() => setActivePerspective("learner")}
                    className={`flex-1 sm:w-40 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all ${activePerspective === "learner"
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "text-muted-foreground hover:bg-muted"
                        }`}
                >
                    <BookOpen className="h-4 w-4" />
                    As a Learner
                </button>
                <button
                    onClick={() => setActivePerspective("teacher")}
                    className={`flex-1 sm:w-40 flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all ${activePerspective === "teacher"
                            ? "bg-primary text-primary-foreground shadow-md"
                            : "text-muted-foreground hover:bg-muted"
                        }`}
                >
                    <Award className="h-4 w-4" />
                    As a Mentor
                </button>
            </div>

            {/* Sub-Tabs: Upcoming, Pending, Past */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="bg-transparent border-b w-full justify-start h-auto p-0 rounded-none space-x-6">
                    <TabsTrigger
                        value="upcoming"
                        className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-2 py-3"
                    >
                        Upcoming <Badge variant="secondary" className="ml-2 rounded-full h-5 px-1.5">{upcomingFiltered.length}</Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value="pending"
                        className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-2 py-3"
                    >
                        Pending Requests <Badge variant="secondary" className="ml-2 rounded-full h-5 px-1.5 bg-orange-500/10 text-orange-500 hover:bg-orange-500/20">{pendingFiltered.length}</Badge>
                    </TabsTrigger>
                    <TabsTrigger
                        value="past"
                        className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-2 py-3"
                    >
                        Past Sessions
                    </TabsTrigger>
                </TabsList>

                {/* UPCOMING CONTENT */}
                <TabsContent value="upcoming" className="mt-6 focus-visible:outline-none">
                    {loading ? (
                        <p className="text-sm text-muted-foreground">Loading sessions...</p>
                    ) : upcomingFiltered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {upcomingFiltered.map((session) => (
                                <SessionCard key={session._id} session={session} isUpcoming />
                            ))}
                        </div>
                    ) : (
                        renderEmptyState(
                            <CalendarDays className="h-8 w-8 text-muted-foreground" />,
                            "No upcoming sessions",
                            activePerspective === "learner"
                                ? "You haven't booked any learning sessions yet. Find a mentor and start accelerating your progress!"
                                : "No upcoming teaching sessions. Keep your availability updated to attract more learners.",
                        )
                    )}
                </TabsContent>

                {/* PENDING CONTENT */}
                <TabsContent value="pending" className="mt-6 focus-visible:outline-none">
                    {loading ? (
                        <p className="text-sm text-muted-foreground">Loading sessions...</p>
                    ) : pendingFiltered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {pendingFiltered.map((session) => (
                                <SessionCard key={session._id} session={session} isPending />
                            ))}
                        </div>
                    ) : (
                        renderEmptyState(
                            <Clock className="h-8 w-8 text-muted-foreground" />,
                            "No pending requests",
                            activePerspective === "learner"
                                ? "All your session requests have been resolved."
                                : "You have no outstanding requests from learners at the moment.",
                        )
                    )}
                </TabsContent>

                {/* PAST CONTENT */}
                <TabsContent value="past" className="mt-6 focus-visible:outline-none">
                    {loading ? (
                        <p className="text-sm text-muted-foreground">Loading sessions...</p>
                    ) : pastFiltered.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {pastFiltered.map((session) => (
                                <SessionCard key={session._id} session={session} isPast />
                            ))}
                        </div>
                    ) : (
                        renderEmptyState(
                            <CheckCircle className="h-8 w-8 text-muted-foreground" />,
                            "No past sessions",
                            "Completed sessions will appear here, along with the XP earned and ratings received.",
                        )
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MySessions;
