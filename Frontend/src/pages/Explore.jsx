import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Loader2, Star, CalendarPlus, UserRound } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";

const levelColors = {
  beginner: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  intermediate: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  advanced: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

const Explore = () => {
  const [skills, setSkills] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "U";

  useEffect(() => {
    let isMounted = true;

    const loadSkills = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.getSkills({ limit: 100 });
        if (!isMounted) {
          return;
        }

        const fetchedSkills = Array.isArray(response?.skills) ? response.skills : [];
        setSkills(fetchedSkills);

        const categorySet = new Set(
          fetchedSkills
            .map((skill) => (skill.category || "").trim())
            .filter(Boolean),
        );

        setCategories(["All", ...Array.from(categorySet).sort((a, b) => a.localeCompare(b))]);
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message || "Could not load skills.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadSkills();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return skills.filter((skill) => {
      const categoryMatch =
        activeCategory === "All" || (skill.category || "").toLowerCase() === activeCategory.toLowerCase();

      if (!categoryMatch) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const mentorName = skill.createdBy?.name || "";
      return [skill.title, skill.description, skill.category, mentorName]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery));
    });
  }, [activeCategory, query, skills]);

  return (
    <div className="font-poppins bg-background min-h-screen pb-20">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="sticky top-0 z-10 bg-background/90 backdrop-blur-md pt-2 pb-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search skills, categories, or mentors..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 h-12 rounded-full bg-muted/50 border-transparent focus-visible:ring-primary/20 focus-visible:border-primary transition-all text-base"
            />
          </div>

          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCategory === c
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20 text-muted-foreground gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading skills...</span>
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-10 bg-card rounded-2xl border border-border/50">
            <h3 className="text-lg font-semibold mb-2">Could not load skills</h3>
            <p className="text-muted-foreground text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="space-y-4">
            {filteredSkills.map((skill, i) => (
              <motion.div
                key={skill._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 ring-2 ring-background shadow-xs cursor-pointer hover:opacity-80 transition-opacity">
                      <AvatarImage alt={skill.createdBy?.name || "Mentor"} />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {initials(skill.createdBy?.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold text-[15px] leading-tight">
                        {skill.createdBy?.name || "Mentor"}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {skill.category || "General"} • {new Date(skill.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <Badge className={levelColors[skill.level] || ""}>{skill.level}</Badge>
                </div>

                <h3 className="text-lg font-semibold mb-1">{skill.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{skill.description}</p>

                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-5">
                  <div className="inline-flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-500" />
                    <span>{Number(skill.createdBy?.rating || 0).toFixed(1)}</span>
                  </div>
                  <div className="inline-flex items-center gap-1">
                    <UserRound className="h-4 w-4" />
                    <span>{skill.createdBy?.sessionsCompleted || 0} sessions</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  <Button variant="outline" asChild>
                    <Link to={`/mentor/${skill._id}`}>View Mentor</Link>
                  </Button>
                  <Button asChild>
                    <Link to={`/booking/${skill._id}`}>
                      <CalendarPlus className="h-4 w-4 mr-2" />
                      Request Session
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}

            {filteredSkills.length === 0 && (
              <div className="text-center py-20 bg-card rounded-2xl border border-border/50 border-dashed">
                <Search className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No skills found</h3>
                <p className="text-muted-foreground text-sm">Try another search or category.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;