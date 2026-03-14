import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Award, Star, CalendarDays, Edit, BookOpen, Clock, Settings, MessageSquarePlus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const Profile = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [profile, setProfile] = useState(null);
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState({ name: "", bio: "" });
    const [testimonialText, setTestimonialText] = useState("");
    const [testimonialRating, setTestimonialRating] = useState(5);
    const [submittingTestimonial, setSubmittingTestimonial] = useState(false);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const payload = await api.getMyProfile();
            setProfile(payload.user);
            setForm({ name: payload.user?.name || "", bio: payload.user?.bio || "" });
        } catch (error) {
            toast({
                title: "Failed to load profile",
                description: error.message || "Please refresh and try again.",
                variant: "destructive",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const stats = useMemo(() => ({
        sessionsCompleted: Number(profile?.sessionsCompleted) || 0,
        rating: Number(profile?.rating) || 0,
        skillsOffered: profile?.skillsOffered?.length || 0,
        skillsWanted: profile?.skillsWanted?.length || 0,
    }), [profile]);

    const saveProfile = async () => {
        if (!form.name.trim()) {
            toast({
                title: "Invalid profile",
                description: "Name is required.",
                variant: "destructive",
            });
            return;
        }

        setSaving(true);
        try {
            const payload = await api.editProfile({
                name: form.name.trim(),
                bio: form.bio,
            });
            setProfile(payload.user);
            setEditMode(false);
            toast({ title: "Profile updated", description: "Your changes have been saved." });
        } catch (error) {
            toast({
                title: "Update failed",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setSaving(false);
        }
    };

    const submitTestimonial = async () => {
        if (!testimonialText.trim()) {
            toast({
                title: "Testimonial required",
                description: "Please add a short testimonial before submitting.",
                variant: "destructive",
            });
            return;
        }

        setSubmittingTestimonial(true);
        try {
            await api.createTestimonial({
                text: testimonialText.trim(),
                rating: testimonialRating,
            });

            setTestimonialText("");
            setTestimonialRating(5);
            toast({
                title: "Thanks for your feedback",
                description: "Your testimonial was submitted successfully.",
            });
        } catch (error) {
            toast({
                title: "Could not submit testimonial",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setSubmittingTestimonial(false);
        }
    };

    if (loading) {
        return <p className="text-sm text-muted-foreground">Loading profile...</p>;
    }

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
                                        {(profile?.name || "US").slice(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                        </div>

                        {/* Name & Bio */}
                        <div className="flex-1 space-y-4">
                            <div>
                                <h1 className="text-3xl font-bold text-foreground">{profile?.name}</h1>
                                <p className="text-muted-foreground font-medium">{profile?.email}</p>
                            </div>

                            <p className="text-foreground/80 max-w-2xl text-sm md:text-base leading-relaxed">
                                {profile?.bio || "No bio added yet."}
                            </p>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" /> Joined {new Date(profile?.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="shrink-0 flex flex-col gap-3 w-full md:w-auto mt-4 md:mt-0">
                            <Button className="w-full gap-2 rounded-xl shadow-md" onClick={() => setEditMode((prev) => !prev)}><Edit className="h-4 w-4" /> {editMode ? "Close Edit" : "Edit Profile"}</Button>
                            <Button variant="outline" className="w-full gap-2 rounded-xl"><Settings className="h-4 w-4" /> Settings</Button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {editMode && (
                <div className="glass-card p-6 rounded-2xl border border-border/50">
                    <h2 className="font-bold text-lg mb-4">Edit Profile</h2>
                    <div className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Input id="bio" value={form.bio} onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))} />
                        </div>
                        <Button onClick={saveProfile} disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT COLUMN: Stats & Trophy Cabinet */}
                <div className="space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Award className="h-6 w-6 text-primary mx-auto mb-2" />
                            <div className="text-2xl font-bold">{stats.sessionsCompleted}</div>
                            <div className="text-xs text-muted-foreground font-medium">Sessions Completed</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <BookOpen className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold">{stats.skillsOffered}</div>
                            <div className="text-xs text-muted-foreground font-medium">Skills Offered</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Star className="h-6 w-6 text-amber-500 mx-auto mb-2 fill-amber-500" />
                            <div className="text-2xl font-bold">{stats.rating}</div>
                            <div className="text-xs text-muted-foreground font-medium">Average Rating</div>
                        </motion.div>
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5 text-center px-4 rounded-xl border border-border/50">
                            <Clock className="h-6 w-6 text-orange-500 mx-auto mb-2" />
                            <div className="text-2xl font-bold">{stats.skillsWanted}</div>
                            <div className="text-xs text-muted-foreground font-medium">Skills Wanted</div>
                        </motion.div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-6 rounded-2xl border border-border/50">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="font-bold text-lg flex items-center gap-2">
                                <Star className="h-5 w-5 text-amber-500" /> Profile Summary
                            </h2>
                            <Badge variant="secondary" className="font-bold"><Star className="h-3 w-3 mr-1 fill-amber-500 text-amber-500" /> {stats.rating} / 5</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            This profile is now connected to live backend data. As you complete more sessions and add skills, these values will update automatically.
                        </p>
                    </div>

                    <div className="glass-card p-6 rounded-2xl border border-border/50">
                        <div className="flex items-center gap-2 mb-4">
                            <MessageSquarePlus className="h-5 w-5 text-primary" />
                            <h2 className="font-bold text-lg">Submit a Testimonial</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label>Your Rating</Label>
                                <div className="flex items-center gap-2">
                                    {[1, 2, 3, 4, 5].map((value) => (
                                        <button
                                            key={value}
                                            type="button"
                                            onClick={() => setTestimonialRating(value)}
                                            className="rounded-md p-1.5 hover:bg-muted transition-colors"
                                            aria-label={`Rate ${value} stars`}
                                        >
                                            <Star
                                                className={`h-5 w-5 ${value <= testimonialRating ? "text-amber-500 fill-amber-500" : "text-muted-foreground"}`}
                                            />
                                        </button>
                                    ))}
                                    <span className="text-sm text-muted-foreground ml-1">{testimonialRating}/5</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="testimonial">Your Testimonial</Label>
                                <Textarea
                                    id="testimonial"
                                    placeholder="Share your learning experience in a few lines..."
                                    value={testimonialText}
                                    onChange={(e) => setTestimonialText(e.target.value)}
                                    maxLength={500}
                                    className="min-h-[120px]"
                                />
                                <p className="text-xs text-muted-foreground text-right">
                                    {testimonialText.length}/500
                                </p>
                            </div>

                            <Button onClick={submitTestimonial} disabled={submittingTestimonial}>
                                {submittingTestimonial ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    "Submit Testimonial"
                                )}
                            </Button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;
