import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, MapPin, Clock, Video, Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import EklavyaLogo from "@/components/EklavyaLogo";

const mentor = {
  name: "Priya Sharma",
  dept: "Computer Science, 3rd Year",
  bio: "Passionate about making machine learning accessible. I've mentored 50+ students and led workshops on campus. Let's learn together!",
  skills: [
    { name: "Machine Learning", level: "Expert" },
    { name: "Python", level: "Expert" },
    { name: "Data Visualization", level: "Advanced" },
    { name: "Statistics", level: "Advanced" },
  ],
  rating: 4.9,
  reviews: 42,
  sessions: 87,
  reviewsList: [
    { name: "Rahul M.", text: "Priya made complex ML concepts so easy to understand. Highly recommend!", rating: 5 },
    { name: "Anita K.", text: "Great session on neural networks. Patient and knowledgeable.", rating: 5 },
    { name: "Sanjay R.", text: "Helped me with my final year project. Very supportive mentor.", rating: 4 },
  ],
};

const MentorProfile = () => {
  const { id } = useParams();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="min-h-screen bg-background font-poppins">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild><Link to="/explore"><ArrowLeft className="h-4 w-4" /></Link></Button>
            <EklavyaLogo variant="icon" />
          </div>
          <Button asChild><Link to={`/booking/${id || 1}`}>Request a Session</Link></Button>
        </div>
      </nav>

      {/* Parallax Hero */}
      <div ref={heroRef} className="relative h-72 overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 gradient-hero opacity-80" />
        <div className="absolute inset-0 flex items-end pb-8 px-6">
          <div className="max-w-5xl mx-auto w-full flex items-end gap-6">
            <Avatar className="h-24 w-24 ring-4 ring-background shadow-xl">
              <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">PS</AvatarFallback>
            </Avatar>
            <div className="text-white">
              <h1 className="text-3xl font-bold">{mentor.name}</h1>
              <p className="text-white/80">{mentor.dept}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="flex gap-6 flex-wrap">
              {[
                { icon: Star, label: "Rating", value: mentor.rating, extra: `(${mentor.reviews} reviews)` },
                { icon: Users, label: "Sessions", value: mentor.sessions },
                { icon: Video, label: "Format", value: "Online & In-person" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2 text-sm">
                  <s.icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{s.value}</span>
                  {s.extra && <span className="text-muted-foreground">{s.extra}</span>}
                </div>
              ))}
            </div>

            {/* Bio */}
            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-3">About</h2>
              <p className="text-muted-foreground leading-relaxed">{mentor.bio}</p>
            </div>

            {/* Skills */}
            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-4">Skills</h2>
              <div className="flex flex-wrap gap-3">
                {mentor.skills.map((s) => (
                  <div key={s.name} className="flex items-center gap-2">
                    <Badge>{s.name}</Badge>
                    <Badge variant="secondary" className="text-xs">{s.level}</Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-4">Reviews</h2>
              <div className="space-y-4">
                {mentor.reviewsList.map((r, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="border-b last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-sm">{r.name}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} className="h-3 w-3 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Calendar & CTA */}
          <div className="space-y-6">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="font-semibold mb-4">Session Availability</h3>
              <Calendar className="rounded-lg" />
              <Button className="w-full mt-6 font-semibold" size="lg" asChild>
                <Link to={`/booking/${id || 1}`}>Request a Session</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorProfile;
