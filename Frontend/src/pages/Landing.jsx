import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Search, Video, Star, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import EklavyaLogo from "@/components/EklavyaLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { api } from "@/lib/api";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } })
};

const steps = [
{ icon: BookOpen, title: "List Your Skill", desc: "Share what you're great at with your campus community." },
{ icon: Search, title: "Get Discovered", desc: "Students find you through smart search and recommendations." },
{ icon: Video, title: "Host a Session", desc: "Teach live — online or in-person — on your own schedule." }];


const Landing = () => {
  const [featuredMentors, setFeaturedMentors] = useState([]);
  const [loadingMentors, setLoadingMentors] = useState(true);
  const [mentorsError, setMentorsError] = useState("");
  const [testimonials, setTestimonials] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [testimonialsError, setTestimonialsError] = useState("");

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "M";

  useEffect(() => {
    let isMounted = true;

    const loadFeaturedMentors = async () => {
      setLoadingMentors(true);
      setMentorsError("");

      try {
        const response = await api.getFeaturedMentors({ limit: 6 });
        if (!isMounted) {
          return;
        }

        setFeaturedMentors(Array.isArray(response?.featuredMentors) ? response.featuredMentors : []);
      } catch (requestError) {
        if (isMounted) {
          setMentorsError(requestError.message || "Could not load featured mentors.");
        }
      } finally {
        if (isMounted) {
          setLoadingMentors(false);
        }
      }
    };

    loadFeaturedMentors();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadTestimonials = async () => {
      setLoadingTestimonials(true);
      setTestimonialsError("");

      try {
        const response = await api.getTestimonials({ limit: 6 });
        if (!isMounted) {
          return;
        }

        setTestimonials(Array.isArray(response?.testimonials) ? response.testimonials : []);
      } catch (requestError) {
        if (isMounted) {
          setTestimonialsError(requestError.message || "Could not load testimonials.");
        }
      } finally {
        if (isMounted) {
          setLoadingTestimonials(false);
        }
      }
    };

    loadTestimonials();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background font-poppins">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <EklavyaLogo />
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#how" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#mentors" className="hover:text-foreground transition-colors">Mentors</a>
            <a href="#reviews" className="hover:text-foreground transition-colors">Reviews</a>
          </div>
          <div className="flex gap-2 items-center">
            <ThemeToggle />
            <Button variant="ghost" asChild><Link to="/auth">Login</Link></Button>
            <Button asChild><Link to="/auth?mode=register">Get Started</Link></Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 gradient-hero opacity-90" />
        <div className="floating-orb w-72 h-72 bg-accent/40 top-20 left-10" />
        <div className="floating-orb w-96 h-96 bg-primary/30 bottom-10 right-10" style={{ animationDelay: "2s" }} />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <Badge className="mb-6 bg-white/20 text-white border-white/30 text-sm px-4 py-1.5">
              🎓 Built for University Students
            </Badge>
          </motion.div>
          <motion.h1 variants={fadeUp} custom={1} initial="hidden" animate="visible"
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Share What You Know.{" "}
            <span className="text-accent">Learn What You Don't.</span>
          </motion.h1>
          <motion.p variants={fadeUp} custom={2} initial="hidden" animate="visible"
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            Peer-to-peer mentorship within your campus. Teach your skills, discover new ones, and grow together.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} initial="hidden" animate="visible" className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold text-base px-8" asChild>
              <Link to="/auth?mode=register">Get Started <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 font-semibold text-base px-8" asChild>
              <Link to="/auth">Explore Skills</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-4">How It Works</motion.h2>
          <p className="text-muted-foreground mb-16 max-w-xl mx-auto">Three simple steps to start sharing and learning on campus.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) =>
            <motion.div key={s.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
            className="glass-card p-8 hover-lift text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <s.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
                <p className="text-muted-foreground text-sm">{s.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Mentors */}
      <section id="mentors" className="py-24 px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold text-center mb-16">Featured Mentors</motion.h2>

          {loadingMentors && (
            <div className="flex items-center justify-center py-12 text-muted-foreground gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading mentors...</span>
            </div>
          )}

          {mentorsError && !loadingMentors && (
            <div className="text-center text-sm text-muted-foreground mb-8">{mentorsError}</div>
          )}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMentors.map((mentor, i) =>
            <motion.div key={mentor.userId} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
            className="glass-card p-6 hover-lift cursor-pointer">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">{initials(mentor.name)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{mentor.name}</h4>
                    <p className="text-xs text-muted-foreground">
                      Level {mentor.level} • {mentor.sessionsCompleted} sessions
                    </p>
                  </div>
                </div>
                <Badge className="mb-3">{mentor.featuredSkillTitle}</Badge>
                <div className="flex items-center gap-1 text-sm text-accent">
                  <Star className="h-4 w-4 fill-accent" />
                  <span className="font-medium">{Number(mentor.rating || 0).toFixed(1)}</span>
                </div>

                <Button className="w-full mt-4" variant="outline" asChild>
                  <Link to={`/mentor/${mentor.skillId}`}>View profile</Link>
                </Button>
              </motion.div>
            )}
          </div>

          {!loadingMentors && featuredMentors.length === 0 && !mentorsError && (
            <p className="text-center text-sm text-muted-foreground mt-8">No mentors listed yet.</p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold mb-16">What Students Say</motion.h2>

          {loadingTestimonials && (
            <div className="flex items-center justify-center py-10 text-muted-foreground gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Loading testimonials...</span>
            </div>
          )}

          {testimonialsError && !loadingTestimonials && (
            <div className="text-center text-sm text-muted-foreground mb-8">{testimonialsError}</div>
          )}

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) =>
            <motion.div key={t._id || `${t.authorName}-${i}`} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}
            className="glass-card p-8 text-left">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: Number(t.rating) || 0 }).map((_, j) =>
                <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                )}
                </div>
                <p className="text-sm text-muted-foreground mb-4 italic">"{t.text}"</p>
                <p className="font-semibold text-sm">— {t.authorName}</p>
              </motion.div>
            )}
          </div>

          {!loadingTestimonials && testimonials.length === 0 && !testimonialsError && (
            <p className="text-center text-sm text-muted-foreground mt-8">No testimonials yet.</p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <EklavyaLogo />
          <p className="text-sm text-muted-foreground">© 2026 Eklavya. Built for campus communities.</p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>);

};

export default Landing;