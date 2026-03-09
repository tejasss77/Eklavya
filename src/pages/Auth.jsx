import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import EklavyaLogo from "@/components/EklavyaLogo";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";

const Auth = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(searchParams.get("mode") === "register");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-poppins">
      {/* Animated mesh background */}
      <div className="absolute inset-0 mesh-gradient" />
      <div className="floating-orb w-80 h-80 bg-primary/20 -top-20 -left-20" />
      <div className="floating-orb w-64 h-64 bg-accent/20 -bottom-10 -right-10" style={{ animationDelay: "3s" }} />
      <div className="floating-orb w-48 h-48 bg-primary/15 top-1/2 right-1/4" style={{ animationDelay: "1.5s" }} />

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
      className="relative z-10 w-full max-w-md mx-4">
        <div className="glass-card p-8 shadow-2xl">
          <div className="text-center mb-8">
            <Link to="/"><EklavyaLogo className="justify-center mb-4" /></Link>
            <h1 className="text-2xl font-bold">{isRegister ? "Create Account" : "Welcome Back"}</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {isRegister ? "Join your campus skill-sharing community" : "Sign in to continue learning"}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex rounded-lg bg-muted p-1 mb-6">
            <button onClick={() => setIsRegister(false)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${!isRegister ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>
              Login
            </button>
            <button onClick={() => setIsRegister(true)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${isRegister ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>
              Register
            </button>
          </div>

          <form className="space-y-4" onSubmit={(e) => {
            e.preventDefault();
            navigate("/dashboard");
          }}>
            {isRegister &&
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                <div className="relative mt-1.5">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="name" placeholder="Your full name" className="pl-10 transition-shadow focus:shadow-lg focus:shadow-primary/10" />
                </div>
              </motion.div>
            }

            <div>
              <Label htmlFor="email" className="text-sm font-medium">Institutional Email</Label>
              <div className="relative mt-1.5">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@university.edu" className="pl-10 transition-shadow focus:shadow-lg focus:shadow-primary/10" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">Use your .edu email for verification</p>
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium">Password</Label>
              <div className="relative mt-1.5">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 pr-10 transition-shadow focus:shadow-lg focus:shadow-primary/10" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button className="w-full font-semibold" size="lg" type="submit">
              {isRegister ? "Create Account" : "Sign In"}
            </Button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={() => setIsRegister(!isRegister)} className="text-primary font-medium hover:underline">
              {isRegister ? "Sign in" : "Register"}
            </button>
          </p>
        </div>
      </motion.div>
    </div>);

};

export default Auth;