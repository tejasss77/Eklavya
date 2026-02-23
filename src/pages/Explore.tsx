import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, Star, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import EklavyaLogo from "@/components/EklavyaLogo";

const categories = ["All", "Technical", "Soft Skills", "Creative", "Language", "Academic"];

const allMentors = [
  { id: 1, name: "Priya Sharma", skill: "Machine Learning", dept: "Computer Science", rating: 4.9, level: "Expert", cat: "Technical" },
  { id: 2, name: "Arjun Kumar", skill: "Public Speaking", dept: "Communications", rating: 4.8, level: "Advanced", cat: "Soft Skills" },
  { id: 3, name: "Maya Rao", skill: "UI/UX Design", dept: "Design", rating: 5.0, level: "Expert", cat: "Creative" },
  { id: 4, name: "Sneha Tiwari", skill: "French Language", dept: "Languages", rating: 4.9, level: "Intermediate", cat: "Language" },
  { id: 5, name: "Vikram Patel", skill: "Data Structures", dept: "CS Engineering", rating: 4.8, level: "Expert", cat: "Academic" },
  { id: 6, name: "Rohan Das", skill: "Guitar Basics", dept: "Music", rating: 4.7, level: "Intermediate", cat: "Creative" },
  { id: 7, name: "Neha Gupta", skill: "React Development", dept: "IT", rating: 4.6, level: "Advanced", cat: "Technical" },
  { id: 8, name: "Amit Singh", skill: "Creative Writing", dept: "English", rating: 4.5, level: "Advanced", cat: "Creative" },
  { id: 9, name: "Kavya Nair", skill: "Calculus Tutoring", dept: "Mathematics", rating: 4.9, level: "Expert", cat: "Academic" },
];

const Explore = () => {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);

  const filtered = allMentors.filter(
    (m) => (active === "All" || m.cat === active) && (m.name.toLowerCase().includes(query.toLowerCase()) || m.skill.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background font-poppins">
      {/* Top bar */}
      <nav className="sticky top-0 z-50 glass-card border-b px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <Link to="/"><EklavyaLogo variant="icon" /></Link>
          <div className="flex-1 relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search skills or mentors..." value={query} onChange={(e) => setQuery(e.target.value)}
              className="pl-10 transition-shadow focus:shadow-lg focus:shadow-primary/10" />
          </div>
          <Button variant="outline" size="icon" className="md:hidden" onClick={() => setShowSidebar(!showSidebar)}>
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
          <Button variant="ghost" asChild><Link to="/dashboard">Dashboard</Link></Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto flex gap-6 px-6 py-8">
        {/* Sidebar */}
        <aside className={`${showSidebar ? "fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:static md:bg-transparent md:backdrop-blur-none" : "hidden"} md:block w-64 shrink-0`}>
          <div className={`${showSidebar ? "w-72 h-full bg-background p-6 shadow-xl" : ""} md:w-auto md:shadow-none md:p-0`}>
            {showSidebar && <Button variant="ghost" size="icon" className="md:hidden mb-4" onClick={() => setShowSidebar(false)}><X className="h-4 w-4" /></Button>}
            <div className="glass-card p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-3">Proficiency Level</h3>
                {["Beginner", "Intermediate", "Advanced", "Expert"].map((l) => (
                  <div key={l} className="flex items-center gap-2 mb-2">
                    <Checkbox id={l} />
                    <Label htmlFor={l} className="text-sm">{l}</Label>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-3">Min Rating</h3>
                <Slider defaultValue={[4]} max={5} step={0.5} />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-3">Availability</h3>
                {["Online", "In-person", "Both"].map((a) => (
                  <div key={a} className="flex items-center gap-2 mb-2">
                    <Checkbox id={a} />
                    <Label htmlFor={a} className="text-sm">{a}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1">
          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((c) => (
              <button key={c} onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${active === c ? "bg-primary text-primary-foreground shadow-md" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                {c}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((m, i) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-6 hover-lift cursor-pointer group">
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">{m.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold">{m.name}</h4>
                    <p className="text-xs text-muted-foreground">{m.dept}</p>
                  </div>
                </div>
                <h3 className="font-medium text-lg mb-2">{m.skill}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">{m.level}</Badge>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="font-medium">{m.rating}</span>
                  </div>
                </div>
                <Button className="w-full group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow" asChild>
                  <Link to={`/mentor/${m.id}`}>Book Session</Link>
                </Button>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              <p className="text-lg">No mentors found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;
