import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import { useNavigate } from "react-router-dom";
import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { Loader2, ShieldCheck, Lock } from "lucide-react";

const AdminSignIn = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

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

            if (response.data.role !== "admin") {
                toast.error("Unauthorized: Admin access required");
                return;
            }

            // Log user in via context
            login(response.data, response.data.token);
            toast.success("Welcome, Administrator");
            navigate("/admin");
        } catch (error: any) {
            toast.error(error.response?.data?.message || "Invalid admin credentials");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 flex items-center justify-center p-6 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
                <div className="w-full max-w-md bg-card rounded-[2.5rem] border border-border p-10 shadow-2xl animate-in fade-in zoom-in-95 duration-500">

                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                            <ShieldCheck className="w-8 h-8 text-primary" />
                        </div>
                        <h1 className="text-3xl font-black text-foreground mb-2 tracking-tight">Admin <span className="text-primary">Portal</span></h1>
                        <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase opacity-70">Security Verification Required</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1">Admin Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="admin@cryptoedu.com"
                                className="w-full px-5 py-4 rounded-2xl bg-background border border-input focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 rounded-2xl bg-background border border-input focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                                />
                                <Lock className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/30" />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary text-primary-foreground flex justify-center items-center font-bold py-4 px-4 rounded-2xl hover:bg-primary/90 transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-primary/20 disabled:opacity-70 disabled:hover:scale-100 mt-2"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                            {isLoading ? "Verifying..." : "Sign In to Admin"}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default AdminSignIn;
