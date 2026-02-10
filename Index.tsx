import { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import galleryArt from "@/assets/gallery-art.jpg";

const Index = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: Art Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src={galleryArt}
          alt="Abstract gallery artwork"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
        <div className="relative z-10 flex flex-col justify-end p-12 pb-16">
          <h2 className="font-display text-4xl xl:text-5xl font-light text-primary-foreground leading-tight mb-4 animate-slide-in">
            Where Art
            <br />
            <span className="italic font-normal">Finds Its Stage</span>
          </h2>
          <p className="font-body text-sm text-primary-foreground/70 max-w-sm animate-slide-in" style={{ animationDelay: "0.15s" }}>
            A curated space for artists to exhibit, connect, and inspire — from studio to screen.
          </p>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-background relative">
        {/* Subtle decorative circles */}
        <div className="absolute top-16 right-16 w-48 h-48 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full bg-muted blur-2xl" />

        <div className="w-full max-w-md relative z-10">
          {/* Logo / Brand */}
          <div className="mb-12 animate-fade-in">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 rounded-full bg-primary" />
              <span className="font-display text-xl font-semibold tracking-wide text-foreground">
                Galerie
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
              {isSignUp ? "Create your account" : "Welcome back"}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground font-body">
              {isSignUp
                ? "Join a community of artists and collectors."
                : "Sign in to your exhibition space."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-medium uppercase tracking-widest text-muted-foreground font-body">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="artist@studio.com"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground/50 font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-medium uppercase tracking-widest text-muted-foreground font-body">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground/50 font-body text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-all pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {!isSignUp && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-muted-foreground hover:text-primary transition-colors font-body">
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-body text-sm font-medium hover:opacity-90 transition-opacity group"
            >
              {isSignUp ? "Create Account" : "Sign In"}
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-body uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 animate-fade-in" style={{ animationDelay: "0.35s" }}>
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-lg border border-border bg-background text-foreground font-body text-sm hover:bg-muted transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </button>
          </div>

          {/* Toggle Sign Up / Sign In */}
          <p className="mt-8 text-center text-sm text-muted-foreground font-body animate-fade-in" style={{ animationDelay: "0.4s" }}>
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary font-medium hover:underline underline-offset-4 transition-all"
            >
              {isSignUp ? "Sign in" : "Create one"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
