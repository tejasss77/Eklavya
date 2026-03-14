import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus, BookOpen, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

const levelOptions = [
    { label: "Beginner", value: "beginner" },
    { label: "Intermediate", value: "intermediate" },
    { label: "Advanced", value: "advanced" },
    { label: "All Levels", value: "all-levels" },
];

const MySkills = () => {
    const { toast } = useToast();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [profile, setProfile] = useState(null);
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newSkill, setNewSkill] = useState({
        title: "",
        description: "",
        category: "",
        level: "beginner",
    });

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const payload = await api.getMyProfile();
            setProfile(payload.user);
        } catch (error) {
            toast({
                title: "Failed to load skills",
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

    const teachSkills = useMemo(() => profile?.skillsOffered || [], [profile]);
    const learningSkills = useMemo(() => profile?.skillsWanted || [], [profile]);

    const handleCreateSkill = async () => {
        if (!newSkill.title.trim() || !newSkill.description.trim()) {
            toast({
                title: "Missing details",
                description: "Title and description are required.",
                variant: "destructive",
            });
            return;
        }

        setSaving(true);
        try {
            await api.createSkill({
                title: newSkill.title.trim(),
                description: newSkill.description.trim(),
                category: newSkill.category.trim(),
                level: newSkill.level,
            });

            toast({ title: "Skill created", description: "Your skill is now live." });

            setNewSkill({ title: "", description: "", category: "", level: "beginner" });
            setIsAddDialogOpen(false);
            await fetchProfile();
        } catch (error) {
            toast({
                title: "Could not create skill",
                description: error.message || "Please try again.",
                variant: "destructive",
            });
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-2">
                        <Zap className="h-8 w-8 text-primary" />
                        My Skills Archive
                    </h1>
                    <p className="text-muted-foreground mt-1">Manage what you teach and what you are learning.</p>
                </div>

                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2 shadow-lg shadow-primary/25 rounded-xl">
                            <Plus className="h-4 w-4" /> Add Teaching Skill
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[520px]">
                        <DialogHeader>
                            <DialogTitle>Add a New Skill</DialogTitle>
                            <DialogDescription>Create a skill listing that learners can request sessions for.</DialogDescription>
                        </DialogHeader>

                        <div className="grid gap-4 py-4">
                            <div className="grid gap-2">
                                <Label htmlFor="title">Skill Title</Label>
                                <Input
                                    id="title"
                                    placeholder="e.g. React Development"
                                    value={newSkill.title}
                                    onChange={(e) => setNewSkill((prev) => ({ ...prev, title: e.target.value }))}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Input
                                    id="description"
                                    placeholder="What will learners gain from this skill?"
                                    value={newSkill.description}
                                    onChange={(e) => setNewSkill((prev) => ({ ...prev, description: e.target.value }))}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="category">Category</Label>
                                <Input
                                    id="category"
                                    placeholder="Frontend, AI, Design..."
                                    value={newSkill.category}
                                    onChange={(e) => setNewSkill((prev) => ({ ...prev, category: e.target.value }))}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="level">Level</Label>
                                <Select
                                    value={newSkill.level}
                                    onValueChange={(value) => setNewSkill((prev) => ({ ...prev, level: value }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Choose level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {levelOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <DialogFooter>
                            <Button onClick={handleCreateSkill} disabled={saving}>
                                {saving ? "Saving..." : "Save Skill"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <Tabs defaultValue="teach" className="w-full">
                <TabsList className="grid w-full grid-cols-2 max-w-md h-12 rounded-xl p-1 bg-muted/50 border">
                    <TabsTrigger value="teach" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <Award className="h-4 w-4 mr-2" /> Skills I Teach
                    </TabsTrigger>
                    <TabsTrigger value="learn" className="rounded-lg data-[state=active]:bg-background data-[state=active]:shadow-sm">
                        <BookOpen className="h-4 w-4 mr-2" /> Skills I'm Learning
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="teach" className="mt-6">
                    {loading ? (
                        <p className="text-sm text-muted-foreground">Loading skills...</p>
                    ) : teachSkills.length === 0 ? (
                        <div className="py-12 text-center border-2 border-dashed rounded-xl bg-card/50">
                            <h3 className="text-lg font-semibold mb-2">No Teaching Skills Yet</h3>
                            <p className="text-muted-foreground max-w-sm mx-auto mb-4">
                                Add your first skill to start receiving session requests.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {teachSkills.map((skill, index) => (
                                <motion.div
                                    key={skill._id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card p-6 border border-border/50"
                                >
                                    <Badge variant="outline" className="mb-2">{skill.category || "General"}</Badge>
                                    <h3 className="text-lg font-semibold mb-1">{skill.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{skill.description}</p>

                                    <div className="flex justify-between text-xs text-muted-foreground mb-2">
                                        <span>Level</span>
                                        <span className="font-medium uppercase">{skill.level}</span>
                                    </div>
                                    <Progress value={100} className="h-2" />
                                </motion.div>
                            ))}
                        </div>
                    )}
                </TabsContent>

                <TabsContent value="learn" className="mt-6">
                    {loading ? (
                        <p className="text-sm text-muted-foreground">Loading skills...</p>
                    ) : learningSkills.length === 0 ? (
                        <div className="py-12 text-center border-2 border-dashed rounded-xl bg-card/50">
                            <h3 className="text-lg font-semibold mb-2">No Learning Goals Yet</h3>
                            <p className="text-muted-foreground max-w-sm mx-auto">
                                Learning goals will appear here when added to your profile.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {learningSkills.map((skill, index) => (
                                <motion.div
                                    key={skill._id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="glass-card p-6 border border-border/50"
                                >
                                    <Badge variant="outline" className="mb-2">{skill.category || "General"}</Badge>
                                    <h3 className="text-lg font-semibold mb-1">{skill.title}</h3>
                                    <p className="text-sm text-muted-foreground mb-2 line-clamp-3">{skill.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
};

export default MySkills;
