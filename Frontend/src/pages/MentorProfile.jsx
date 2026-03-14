import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Star, Video, Users, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import EklavyaLogo from "@/components/EklavyaLogo";
import { api } from "@/lib/api";

const MentorProfile = () => {
  const { id } = useParams();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const [skill, setSkill] = useState(null);
  const [mentor, setMentor] = useState(null);
  const [mentorSkills, setMentorSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "M";

  useEffect(() => {
    let isMounted = true;

    const loadProfile = async () => {
      if (!id) {
        setLoading(false);
        setError("Invalid mentor link.");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const skillResponse = await api.getSkillById(id);
        if (!isMounted) {
          return;
        }

        const fetchedSkill = skillResponse?.skill || null;
        if (!fetchedSkill) {
          setError("Skill not found.");
          setLoading(false);
          return;
        }

        setSkill(fetchedSkill);

        const mentorId = fetchedSkill.createdBy?._id;
        if (!mentorId) {
          setMentor(null);
          setMentorSkills([fetchedSkill]);
          setLoading(false);
          return;
        }

        const [publicProfileResponse, relatedSkillsResponse] = await Promise.all([
          api.getPublicProfile(mentorId),
          api.getSkills({ mentorId, limit: 12 }),
        ]);

        if (!isMounted) {
          return;
        }

        setMentor(publicProfileResponse?.user || null);
        setMentorSkills(Array.isArray(relatedSkillsResponse?.skills) ? relatedSkillsResponse.skills : [fetchedSkill]);
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message || "Unable to load mentor profile.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const mentorName = mentor?.name || skill?.createdBy?.name || "Mentor";
  const mentorBio = mentor?.bio || "No bio added yet.";
  const mentorRating = Number(mentor?.rating ?? skill?.createdBy?.rating ?? 0);
  const mentorSessions = Number(mentor?.sessionsCompleted || skill?.createdBy?.sessionsCompleted || 0);
  const level = useMemo(() => {
    const rawLevel = Number(mentor?.level || skill?.createdBy?.level || 1);
    return Number.isFinite(rawLevel) && rawLevel > 0 ? rawLevel : 1;
  }, [mentor?.level, skill?.createdBy?.level]);

  return (
    <div className="min-h-screen bg-background font-poppins">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild><Link to="/explore"><ArrowLeft className="h-4 w-4" /></Link></Button>
            <EklavyaLogo variant="icon" />
          </div>
          <Button asChild><Link to={`/booking/${id}`}>Request a Session</Link></Button>
        </div>
      </nav>

      <div ref={heroRef} className="relative h-72 overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 gradient-hero opacity-80" />
        <div className="absolute inset-0 flex items-end pb-8 px-6">
          <div className="max-w-5xl mx-auto w-full flex items-end gap-6">
            <Avatar className="h-24 w-24 ring-4 ring-background shadow-xl">
              <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                {initials(mentorName)}
              </AvatarFallback>
            </Avatar>
            <div className="text-white">
              <h1 className="text-3xl font-bold">{mentorName}</h1>
              <p className="text-white/80">Level {level} mentor</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {loading && (
          <div className="py-20 flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading mentor profile...</span>
          </div>
        )}

        {error && !loading && (
          <div className="glass-card p-8 text-center">
            <h2 className="text-xl font-semibold mb-2">Profile unavailable</h2>
            <p className="text-muted-foreground">{error}</p>
          </div>
        )}

        {!loading && !error && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex gap-6 flex-wrap">
              {[
              { icon: Star, label: "Rating", value: mentorRating.toFixed(1) },
              { icon: Users, label: "Sessions", value: mentorSessions },
              { icon: Video, label: "Format", value: "Online & In-person" }].
              map((s) =>
              <div key={s.label} className="flex items-center gap-2 text-sm">
                  <s.icon className="h-4 w-4 text-primary" />
                  <span className="font-medium">{s.value}</span>
                  {s.extra && <span className="text-muted-foreground">{s.extra}</span>}
                </div>
              )}
            </div>

            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-3">About</h2>
              <p className="text-muted-foreground leading-relaxed">{mentorBio}</p>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-4">Skills</h2>
              <div className="flex flex-wrap gap-3">
                {mentorSkills.map((mentorSkill) =>
                <div key={mentorSkill._id} className="flex items-center gap-2">
                    <Badge>{mentorSkill.title}</Badge>
                    <Badge variant="secondary" className="text-xs capitalize">{mentorSkill.level}</Badge>
                  </div>
                )}
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="font-semibold text-lg mb-2">Featured Skill</h2>
              <p className="text-base font-medium">{skill?.title}</p>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{skill?.description}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="font-semibold mb-2">Ready to learn?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Request a session for <span className="font-medium text-foreground">{skill?.title}</span>.
              </p>
              <Button className="w-full mt-6 font-semibold" size="lg" asChild>
                <Link to={`/booking/${id}`}>Request a Session</Link>
              </Button>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>);

};

export default MentorProfile;