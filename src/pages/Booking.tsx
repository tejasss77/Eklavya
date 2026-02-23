import { useState } from "react";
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

const Booking = () => {
  const { id } = useParams();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [format, setFormat] = useState<"online" | "inperson">("online");
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setBooked(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <nav className="sticky top-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild><Link to={`/mentor/${id || 1}`}><ArrowLeft className="h-4 w-4" /></Link></Button>
          <EklavyaLogo />
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-8">
          Book a Session
        </motion.h1>

        {booked ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-12 text-center max-w-lg mx-auto">
            <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Session Requested!</h2>
            <p className="text-muted-foreground mb-6">Your session request has been sent. You'll be notified when the mentor confirms.</p>
            <Button asChild><Link to="/dashboard">Go to Dashboard</Link></Button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left - Mentor Info */}
            <div className="lg:col-span-2">
              <div className="glass-card p-6 sticky top-24">
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="h-16 w-16">
                    <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">PS</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-lg">Priya Sharma</h3>
                    <p className="text-sm text-muted-foreground">Computer Science</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>4.9 rating (42 reviews)</span>
                  </div>
                  <Badge>Machine Learning</Badge>
                  <p className="text-muted-foreground pt-2">Expert-level mentor with 87 sessions completed. Patient teaching style, great with beginners.</p>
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
                    { val: "online" as const, icon: Video, label: "Online" },
                    { val: "inperson" as const, icon: MapPin, label: "In-Person" },
                  ].map((f) => (
                    <button key={f.val} onClick={() => setFormat(f.val)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all font-medium text-sm ${format === f.val ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary/30"}`}>
                      <f.icon className="h-4 w-4" /> {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-card p-6">
                <Label className="text-base font-semibold mb-3 block">Message (optional)</Label>
                <Textarea placeholder="Tell the mentor what you'd like to learn or any specific topics..." className="min-h-[100px] transition-shadow focus:shadow-lg focus:shadow-primary/10" />
              </div>

              <Button size="lg" className="w-full font-semibold text-base" onClick={handleSubmit} disabled={!date || loading}>
                {loading ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Confirming...</> : "Confirm Request"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Booking;
