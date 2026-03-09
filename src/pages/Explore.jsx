import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Heart, MessageCircle, Share2, MoreHorizontal, PlayCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const categories = ["For You", "Following", "Technical", "Soft Skills", "Creative", "Academic"];

const feedPosts = [
  {
    id: 1,
    author: { name: "Priya Sharma", role: "Machine Learning Expert", initials: "PS" },
    content: "Just published a new short on building a basic neural network from scratch using Python. The math isn't as scary as it looks! Let me know your thoughts in the comments. 👇",
    mediaType: "video",
    mediaUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    likes: 342,
    comments: 45,
    timestamp: "2h"
  },
  {
    id: 2,
    author: { name: "Arjun Kumar", role: "Public Speaking Coach", initials: "AK" },
    content: "The biggest mistake people make during presentations is reciting their slides verbatim. Your slides are your support, not your script. Engage with your audience, maintain eye contact, and focus on telling a compelling story instead!",
    mediaType: "text",
    likes: 892,
    comments: 120,
    timestamp: "5h"
  },
  {
    id: 3,
    author: { name: "Maya Rao", role: "Senior UI/UX Designer", initials: "MR" },
    content: "Sneak peek at the new design system we've been working on! Focusing heavily on fluid micro-interactions and ensuring strict accessibility contrast ratios across all components.",
    mediaType: "image",
    mediaUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
    likes: 1240,
    comments: 89,
    timestamp: "1d"
  },
  {
    id: 4,
    author: { name: "Vikram Patel", role: "CS Professor", initials: "VP" },
    content: "If you're struggling with understanding Data Structures, remember that visualizing them goes a long way. Use diagrams for trees, graphs, and linked lists before writing any code.",
    mediaType: "text",
    likes: 412,
    comments: 23,
    timestamp: "2d"
  }
];

const Explore = () => {
  const [active, setActive] = useState("For You");
  const [query, setQuery] = useState("");

  const filteredPosts = feedPosts.filter((post) =>
    post.content.toLowerCase().includes(query.toLowerCase()) ||
    post.author.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="font-poppins bg-background min-h-screen pb-20">
      <div className="max-w-3xl mx-auto px-4 py-8">

        {/* Search Bar */}
        <div className="sticky top-0 z-10 bg-background/90 backdrop-blur-md pt-2 pb-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search posts, skills, or people..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-12 h-12 rounded-full bg-muted/50 border-transparent focus-visible:ring-primary/20 focus-visible:border-primary transition-all text-base"
            />
          </div>

          {/* Feed Filter Chips */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${active === c
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Social Feed */}
        <div className="space-y-6">
          {filteredPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-5 shadow-sm border border-border/50 hover:shadow-md transition-shadow"
            >
              {/* Post Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12 ring-2 ring-background shadow-xs cursor-pointer hover:opacity-80 transition-opacity">
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {post.author.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-[15px] hover:text-primary cursor-pointer transition-colors leading-tight">
                      {post.author.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{post.author.role} • {post.timestamp}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-muted-foreground rounded-full h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>

              {/* Post Content */}
              <p className="text-[15px] text-foreground/90 leading-relaxed mb-4 whitespace-pre-line">
                {post.content}
              </p>

              {/* Post Media Attachment */}
              {post.mediaType !== "text" && (
                <div className="relative mb-4 rounded-xl overflow-hidden bg-muted aspect-video group cursor-pointer">
                  <img src={post.mediaUrl} alt="Post media" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  {post.mediaType === "video" && (
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                      <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                        <PlayCircle className="h-8 w-8 text-white fill-white/80" />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <Separator className="my-4 bg-border/40" />

              {/* Interaction Bar */}
              <div className="flex items-center justify-between text-muted-foreground">
                <Button variant="ghost" className="flex-1 flex gap-2 rounded-xl hover:bg-primary/5 hover:text-primary transition-colors h-10">
                  <Heart className="h-5 w-5" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </Button>
                <Button variant="ghost" className="flex-1 flex gap-2 rounded-xl hover:bg-blue-500/5 hover:text-blue-500 transition-colors h-10">
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </Button>
                <Button variant="ghost" className="flex-1 flex gap-2 rounded-xl hover:bg-green-500/5 hover:text-green-500 transition-colors h-10">
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm font-medium text-transparent sm:text-foreground/80 sm:block hidden">Share</span>
                </Button>
              </div>
            </motion.div>
          ))}

          {filteredPosts.length === 0 && (
            <div className="text-center py-20 bg-card rounded-2xl border border-border/50 border-dashed">
              <MessageCircle className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No posts found</h3>
              <p className="text-muted-foreground text-sm">Try searching for a different topic or person.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Explore;