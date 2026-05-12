import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const SignIn = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    // Check if we came from a redirect that wanted us to go somewhere specific after login
    const from = location.state?.from?.pathname || null;

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await api.post("/auth/login", formData);

            // Log user in via context
            login(response.data, response.data.token);
            toast.success("Welcome back!");

            // Determine where to redirect
            if (response.data.role === "admin") {
                navigate("/admin");
            } else if (from) {
                navigate(from);
            } else {
                navigate("/dashboard");
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Invalid credentials");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
                <div className="w-full max-w-md bg-card rounded-[2rem] border border-border p-8 md:p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-500">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-foreground mb-2 tracking-tight">Welcome Back</h1>
                        <p className="text-muted-foreground text-sm font-medium">Sign in to your student account</p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-foreground ml-1">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="you@example.com"
                                className="w-full px-5 py-3.5 rounded-xl bg-background border border-input focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50"
                            />
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between ml-1">
                                <label className="text-sm font-semibold text-foreground">Password</label>
                                <a href="#" className="text-xs text-primary font-bold hover:underline">Forgot password?</a>
                            </div>
                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                placeholder="••••••••"
                                className="w-full px-5 py-3.5 rounded-xl bg-background border border-input focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-muted-foreground/50"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary text-primary-foreground flex justify-center items-center font-bold py-4 px-4 rounded-xl hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:hover:scale-100 mt-2"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                            {isLoading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm text-muted-foreground bg-muted/30 py-4 rounded-2xl border border-border/50">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-primary font-bold hover:underline">
                            Register Now
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default SignIn;
