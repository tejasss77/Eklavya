import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Star, Video, MapPin, Loader2, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import EklavyaLogo from "@/components/EklavyaLogo";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const Booking = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [date, setDate] = useState(undefined);
  const [format, setFormat] = useState("online");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingSkill, setLoadingSkill] = useState(true);
  const [skillError, setSkillError] = useState("");
  const [skill, setSkill] = useState(null);
  const [booked, setBooked] = useState(false);

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "M";

  useEffect(() => {
    let isMounted = true;

    const loadSkill = async () => {
      if (!id) {
        setSkillError("Invalid booking link.");
        setLoadingSkill(false);
        return;
      }

      setLoadingSkill(true);
      setSkillError("");

      try {
        const response = await api.getSkillById(id);
        if (isMounted) {
          setSkill(response?.skill || null);
        }
      } catch (requestError) {
        if (isMounted) {
          setSkillError(requestError.message || "Could not load skill details.");
        }
      } finally {
        if (isMounted) {
          setLoadingSkill(false);
        }
      }
    };

    loadSkill();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleSubmit = async () => {
    if (!date) {
      toast({ title: "Pick a date", description: "Please select a date first.", variant: "destructive" });
      return;
    }

    setLoading(true);

    try {
      const sessionDate = new Date(date);
      sessionDate.setHours(10, 0, 0, 0);

      await api.createSession({
        skillId: id,
        date: sessionDate.toISOString(),
        meetingLink: format === "online" ? "https://meet.google.com/new" : "",
      });

      toast({ title: "Request sent", description: "Your session request has been submitted." });
      setLoading(false);
      setBooked(true);
    } catch (error) {
      setLoading(false);
      toast({
        title: "Booking failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <nav className="sticky top-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild><Link to={`/mentor/${id}`}><ArrowLeft className="h-4 w-4" /></Link></Button>
          <EklavyaLogo />
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">
          Book a Session
        </motion.h1>

        {loadingSkill && !booked && (
          <div className="py-16 flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading booking details...</span>
          </div>
        )}

        {skillError && !loadingSkill && !booked && (
          <div className="glass-card p-8 max-w-2xl mx-auto text-center">
            <h2 className="text-xl font-semibold mb-2">Cannot open booking</h2>
            <p className="text-muted-foreground">{skillError}</p>
          </div>
        )}

        {booked ?
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-12 text-center max-w-lg mx-auto">
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Session Requested!</h2>
            <p className="text-muted-foreground mb-6">Your session request has been sent. You'll be notified when the mentor confirms.</p>
            <Button asChild><Link to="/dashboard">Go to Dashboard</Link></Button>
          </motion.div> :

        !loadingSkill && !skillError && skill && <div className="grid lg:grid-cols-5 gap-8">
            {/* Left - Mentor Info */}
            <div className="lg:col-span-2">
              <div className="glass-card p-6 sticky top-24">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                      {initials(skill.createdBy?.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">{skill.createdBy?.name || "Mentor"}</h3>
                    <p className="text-sm text-muted-foreground">Level {skill.createdBy?.level || 1}</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>{Number(skill.createdBy?.rating || 0).toFixed(1)} rating</span>
                  </div>
                  <Badge>{skill.title}</Badge>
                  <p className="text-muted-foreground pt-2">
                    {skill.createdBy?.sessionsCompleted || 0} sessions completed. {skill.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Booking Form */}
            <div className="lg:col-span-3 space-y-6">
              <div className="glass-card p-6">
                <Label className="text-base font-semibold mb-3 block">Select Date</Label>
                <Calendar mode="single" selected={date} onSelect={setDate}
              className="rounded-lg pointer-events-auto" />
              </div>

              <div className="glass-card p-6">
                <Label className="text-base font-semibold mb-3 block">Session Format</Label>
                <div className="flex gap-3">
                  {[
                { val: "online", icon: Video, label: "Online" },
                { val: "inperson", icon: MapPin, label: "In-Person" }].
                map((f) =>
                <button key={f.val} onClick={() => setFormat(f.val)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all font-medium text-sm ${format === f.val ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                      <f.icon className="h-4 w-4" /> {f.label}
                    </button>
                )}
                </div>
              </div>

              <div className="glass-card p-6">
                <Label className="text-base font-semibold mb-3 block">Message (optional)</Label>
                <Textarea
                  placeholder="Tell the mentor what you'd like to learn or any specific topics..."
                  className="min-h-[100px] transition-shadow focus:shadow-lg focus:shadow-primary/10"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <Button size="lg" className="w-full font-semibold text-base" onClick={handleSubmit} disabled={!date || loading}>
                {loading ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Confirming...</> : "Confirm Request"}
              </Button>
            </div>
          </div>
        }
      </div>
    </div>);

};

export default Booking;