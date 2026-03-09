import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, BookOpen, Star, Zap, Edit, Trash2, Award, Flame, UserCheck, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const initialTeachSkills = [
    { id: 1, name: "React Development", level: "Expert", progress: 95, endorsements: 24, hourlyXp: 50, category: "Frontend" },
    { id: 2, name: "Public Speaking", level: "Advanced", progress: 80, endorsements: 12, hourlyXp: 40, category: "Soft Skills" },
    { id: 3, name: "Machine Learning Basics", level: "Intermediate", progress: 60, endorsements: 5, hourlyXp: 30, category: "AI" }
];

const initialLearningSkills = [
    { id: 4, name: "Advanced UI/UX", level: "Beginner", progress: 25, target: "Advanced", category: "Design" },
    { id: 5, name: "Go Programming", level: "Intermediate", progress: 45, target: "Expert", category: "Backend" }
];

const proficiencies = ["Beginner", "Intermediate", "Advanced", "Expert"];
const categories = ["Frontend", "Backend", "Design", "Soft Skills", "AI", "Mobile", "Other"];

const MySkills = () => {
    const [teachSkills, setTeachSkills] = useState(initialTeachSkills);
    const [learningSkills, setLearningSkills] = useState(initialLearningSkills);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("teach");

    const [newSkill, setNewSkill] = useState({ name: "", category: "", level: "Beginner" });

    const handleAddSkill = () => {
        if (!newSkill.name || !newSkill.category) return;

        if (activeTab === "teach") {
            setTeachSkills([...teachSkills, {
                id: Date.now(),
                name: newSkill.name,
                category: newSkill.category,
                level: newSkill.level,
                progress: 10,
                endorsements: 0,
                hourlyXp: 10
            }]);
        } else {
            setLearningSkills([...learningSkills, {
                id: Date.now(),
                name: newSkill.name,
                category: newSkill.category,
                level: newSkill.level,
                target: "Advanced",
                progress: 10
            }]);
        }

        setNewSkill({ name: "", category: "", level: "Beginner" });
        setIsAddDialogOpen(false);
    };

    const deleteTeachSkill = (id) => setTeachSkills(teachSkills.filter(s => s.id !== id));
    const deleteLearningSkill = (id) => setLearningSkills(learningSkills.filter(s => s.id !== id));

    return (
        <div className="space-y-6">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Zap className="h-8 w-8 text-primary" />
                        My Skills Archive
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage what you teach and what you want to learn.</p>
                </div>

                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg shadow-primary/25 rounded-xl">
                            <Plus className="h-4 w-4" /> Add Skill
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Add a New Skill</DialogTitle>
                            <DialogDescription>
                                Add this skill to your profile to {activeTab === "teach" ? "start teaching others." : "find mentors to learn from."}
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Skill Name</Label>
                                <Input id="name" placeholder="e.g. React Native" value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="category">Category</Label>
                                <Select value={newSkill.category} onValueChange={(val) => setNewSkill({ ...newSkill, category: val })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="level">Current Level</Label>
                                <Select value={newSkill.level} onValueChange={(val) => setNewSkill({ ...newSkill, level: val })}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select proficiency" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {proficiencies.map(lvl => <SelectItem key={lvl} value={lvl}>{lvl}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddSkill}>Save Skill</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <Tabs defaultValue="teach" className="w-full" onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2 max-w-md h-12 rounded-xl p-1 bg-muted/50 border">
                    <TabsTrigger value="teach" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <Award className="h-4 w-4 mr-2" /> Skills I Teach
                    </TabsTrigger>
                    <TabsTrigger value="learn" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <BookOpen className="h-4 w-4 mr-2" /> Skills I'm Learning
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="teach" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {teachSkills.map((skill, i) => (
                                <motion.div
                                    key={skill.id}
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="glass-card p-6 flex flex-col justify-between group hover-lift border border-border/50 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-primary/20" />
                                    <div>
                                        <div className="flex justify-between items-start mb-4 relative z-10">
                                            <div>
                                                <Badge variant="outline" className="mb-2 bg-background/50 backdrop-blur-sm">{skill.category}</Badge>
                                                <h3 className="text-xl font-bold">{skill.name}</h3>
                                            </div>
                                            <div className="flex items-center gap-1 bg-amber-500/10 text-amber-500 px-2 py-1 rounded-md text-xs font-bold">
                                                <Flame className="h-3 w-3" /> {skill.hourlyXp} XP/hr
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-6 relative z-10">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-semibold">{skill.level}</span>
                                                <span className="text-muted-foreground">{skill.progress}% Mastery</span>
                                            </div>
                                            <Progress value={skill.progress} className="h-2" />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-border/50 relative z-10">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <UserCheck className="h-4 w-4" />
                                            <span>{skill.endorsements} endorsements</span>
                                        </div>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => deleteTeachSkill(skill.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {teachSkills.length === 0 && (
                            <div className="col-span-full py-12 text-center border-2 border-dashed rounded-xl bg-card/50">
                                <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                <h3 className="text-lg font-semibold mb-2">No Teaching Skills Yet</h3>
                                <p className="text-muted-foreground max-w-sm mx-auto mb-4">Add the skills you are best at to start hosting sessions and earning XP.</p>
                                <Button variant="outline" onClick={() => setIsAddDialogOpen(true)}>Add Your First Skill</Button>
                            </div>
                        )}
                    </div>
                </TabsContent>

                <TabsContent value="learn" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {learningSkills.map((skill, i) => (
                                <motion.div
                                    key={skill.id}
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="glass-card p-6 flex flex-col justify-between group hover-lift border border-border/50 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-blue-500/20" />
                                    <div>
                                        <div className="flex justify-between items-start mb-4 relative z-10">
                                            <div>
                                                <Badge variant="outline" className="mb-2 bg-background/50 backdrop-blur-sm">{skill.category}</Badge>
                                                <h3 className="text-xl font-bold">{skill.name}</h3>
                                            </div>
                                            <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20">{skill.level}</Badge>
                                        </div>

                                        <div className="space-y-2 mb-6 relative z-10">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Journey to {skill.target}</span>
                                                <span className="font-semibold text-blue-500">{skill.progress}%</span>
                                            </div>
                                            <Progress value={skill.progress} className="h-2 [&>div]:bg-blue-500 bg-blue-500/20" />
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-4 border-t border-border/50 relative z-10">
                                        <Button variant="link" className="p-0 h-auto text-blue-500">Find Mentors →</Button>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="icon" className="h-8 w-8"><Edit className="h-4 w-4" /></Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => deleteLearningSkill(skill.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {learningSkills.length === 0 && (
                            <div className="col-span-full py-12 text-center border-2 border-dashed rounded-xl bg-card/50">
                                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                                <h3 className="text-lg font-semibold mb-2">No Learning Goals Yet</h3>
                                <p className="text-muted-foreground max-w-sm mx-auto mb-4">Add skills you want to learn to get personalized mentor recommendations.</p>
                                <Button variant="outline" onClick={() => setIsAddDialogOpen(true)}>Add a Learning Goal</Button>
                            </div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MySkills;
