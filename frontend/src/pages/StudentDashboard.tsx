import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import api, { STORAGE_URL } from "@/services/api";
import { BookOpen, User as UserIcon, LogOut, CheckCircle2, PlayCircle, Clock, Wallet } from "lucide-react";
import { toast } from "sonner";
import { ConnectButton, useActiveAccount } from "thirdweb/react";
import { client, chain } from "@/lib/thirdweb";


const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState("courses");
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    const account = useActiveAccount();

    useEffect(() => {
        const fetchEnrollments = async () => {
            try {
                const response = await api.get("/enrollments/my");
                setEnrollments(response.data);
            } catch (error) {
                toast.error("Failed to load your courses");
            } finally {
                setLoading(false);
            }
        };
        fetchEnrollments();
    }, []);

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64 flex-shrink-0 space-y-2">
                    <div className="bg-card rounded-2xl border border-border p-6 shadow-sm mb-6 text-center">
                        <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center text-primary text-2xl font-bold mb-4">
                            {user?.name.charAt(0).toUpperCase()}
                        </div>
                        <h2 className="font-bold text-lg text-foreground truncate">{user?.name}</h2>
                        <p className="text-sm text-muted-foreground truncate">{user?.email}</p>
                    </div>

                    <button
                        onClick={() => setActiveTab("courses")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "courses" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                            }`}
                    >
                        <BookOpen className="w-5 h-5" />
                        My Courses
                    </button>

                    <button
                        onClick={() => setActiveTab("wallet")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "wallet" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                            }`}
                    >
                        <Wallet className="w-5 h-5" />
                        Wallet
                    </button>

                    <button
                        onClick={() => setActiveTab("profile")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "profile" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"
                            }`}
                    >
                        <UserIcon className="w-5 h-5" />
                        Profile Settings
                    </button>

                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-500 hover:bg-red-500/10 transition-colors mt-auto"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>

                {/* Main Content */}
                <div className="flex-1 bg-card rounded-2xl border border-border p-4 sm:p-6 md:p-8 min-h-[500px] shadow-sm overflow-hidden">
                    {/* === COURSES TAB === */}
                    {activeTab === "courses" && (
                        <div>
                            <h2 className="text-2xl font-bold text-foreground mb-6">My Learning Journey</h2>

                            {loading ? (
                                <div className="flex justify-center items-center h-64">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                                </div>
                            ) : enrollments.length === 0 ? (
                                <div className="text-center py-16 bg-muted/30 rounded-2xl border border-dashed border-border">
                                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                    <h3 className="text-xl font-semibold mb-2">No courses yet</h3>
                                    <p className="text-muted-foreground mb-6">You haven't enrolled in any courses.</p>
                                    <a href="/courses" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-medium inline-block hover:opacity-90 transition-opacity">
                                        Browse Courses
                                    </a>
                                </div>
                            ) : (
                                <div className="grid gap-6">
                                    {enrollments.map((enr: any) => (
                                        <div key={enr._id} className="border border-border rounded-2xl p-4 md:p-6 flex flex-col md:flex-row gap-4 md:gap-6 hover:shadow-md transition-shadow bg-background">
                                            <div className="w-full md:w-48 h-32 rounded-xl bg-muted overflow-hidden flex-shrink-0 relative">
                                                {enr.courseId.thumbnail ? (
                                                    <img 
                                                        src={enr.courseId.thumbnail.startsWith('http') ? enr.courseId.thumbnail : `${STORAGE_URL}${enr.courseId.thumbnail}`} 
                                                        alt={enr.courseId.title} 
                                                        onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=80"; e.currentTarget.onerror = null; }}
                                                        className="w-full h-full object-cover" 
                                                    />
                                                ) : (
                                                    <img 
                                                        src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=800&q=80" 
                                                        alt={enr.courseId.title} 
                                                        className="w-full h-full object-cover" 
                                                    />
                                                )}

                                                {enr.status === 'active' && (
                                                    <div className="absolute top-2 right-2 bg-green-500/90 text-white text-xs font-bold px-2 py-1 rounded-md backdrop-blur-sm shadow-sm flex items-center gap-1">
                                                        <CheckCircle2 className="w-3 h-3" /> Active
                                                    </div>
                                                )}
                                                {enr.status === 'inactive' && (
                                                    <div className="absolute top-2 right-2 bg-yellow-500/90 text-white text-xs font-bold px-2 py-1 rounded-md backdrop-blur-sm shadow-sm flex items-center gap-1">
                                                        <Clock className="w-3 h-3" /> Pending Review
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex-1 flex flex-col justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold text-foreground mb-2">{enr.courseId.title}</h3>
                                                    <p className="text-muted-foreground text-sm line-clamp-2">{enr.courseId.description}</p>
                                                </div>

                                                <div className="mt-4 flex items-center gap-4">
                                                    {enr.status === "active" ? (
                                                        <button className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors flex-1 md:flex-none">
                                                            <PlayCircle className="w-4 h-4" /> Start Learning
                                                        </button>
                                                    ) : (
                                                        <button disabled className="opacity-50 cursor-not-allowed flex items-center justify-center gap-2 bg-muted text-muted-foreground border border-border px-5 py-2 rounded-lg font-medium flex-1 md:flex-none">
                                                            Awaiting Activation
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* === WALLET TAB === */}
                    {activeTab === "wallet" && (
                        <div className="max-w-xl">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Wallet Management</h2>
                            
                            <div className="space-y-6">
                                {/* Thirdweb Connect Wallet */}
                                <div className="bg-gradient-to-br from-primary/5 via-primary/10 to-transparent rounded-2xl border border-primary/20 p-6">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                                            <Wallet className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-foreground">Connect Crypto Wallet</h3>
                                            <p className="text-xs text-muted-foreground">For purchasing courses with USDT</p>
                                        </div>
                                    </div>

                                    {account?.address ? (
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                                                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Connected</p>
                                                    <p className="text-xs font-mono text-foreground truncate">{account.address}</p>
                                                </div>
                                            </div>
                                            <div className="[&_button]:!w-full [&_button]:!rounded-xl [&_button]:!font-bold [&_button]:!text-sm">
                                                <ConnectButton
                                                    client={client}
                                                    chain={chain}
                                                    theme="dark"
                                                    connectButton={{
                                                        label: "Manage Wallet",
                                                        style: {
                                                            background: "#1a1a2e",
                                                            color: "#ffffff",
                                                            borderRadius: "12px",
                                                            padding: "12px 20px",
                                                            fontSize: "13px",
                                                            fontWeight: "700",
                                                            width: "100%",
                                                            border: "1px solid rgba(255,255,255,0.1)",
                                                        },
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="[&_button]:!w-full [&_button]:!rounded-xl [&_button]:!font-bold [&_button]:!text-sm">
                                            <ConnectButton
                                                client={client}
                                                chain={chain}
                                                theme="dark"
                                                connectButton={{
                                                    label: "Connect Wallet",
                                                    style: {
                                                        background: "#1a1a2e",
                                                        color: "#ffffff",
                                                        borderRadius: "12px",
                                                        padding: "14px 24px",
                                                        fontSize: "14px",
                                                        fontWeight: "700",
                                                        width: "100%",
                                                        border: "1px solid rgba(255,255,255,0.1)",
                                                    },
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>

                            </div>
                        </div>
                    )}

                    {/* === PROFILE TAB === */}
                    {activeTab === "profile" && (
                        <div className="max-w-xl">
                            <h2 className="text-2xl font-bold text-foreground mb-6">Profile Settings</h2>
                            <div className="space-y-6">
                                <div className="grid gap-2">
                                    <label className="text-sm font-semibold text-foreground">Full Name</label>
                                    <input type="text" disabled value={user?.name || ""} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-input opacity-70 cursor-not-allowed" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm font-semibold text-foreground">Email</label>
                                    <input type="email" disabled value={user?.email || ""} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-input opacity-70 cursor-not-allowed" />
                                </div>
                                <div className="grid gap-2">
                                    <label className="text-sm font-semibold text-foreground">Phone Number</label>
                                    <input type="tel" disabled value={user?.phone || ""} className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-input opacity-70 cursor-not-allowed" />
                                </div>

                                <p className="text-sm text-muted-foreground mt-4 border-t border-border pt-4">
                                    Note: To change your profile details, please contact system administrator.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            
        </div>
    );
};

export default StudentDashboard;
