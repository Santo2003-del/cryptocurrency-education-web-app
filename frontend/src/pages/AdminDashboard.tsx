import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import api, { STORAGE_URL } from "@/services/api";
import { Users, BookOpen, GraduationCap, LayoutDashboard, Plus, Pencil, Trash2, SwitchCamera, LogOut, CheckCircle2, XCircle, Clock, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const [activeTab, setActiveTab] = useState("overview");

    // Data State
    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [enrollments, setEnrollments] = useState([]);
    const [purchases, setPurchases] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form State
    const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
    const [courseForm, setCourseForm] = useState({
        title: "",
        description: "",
        price: "",
        duration: "",
        syllabus: [
            { level: "Level 1", topics: [""] },
            { level: "Level 2", topics: [""] },
            { level: "Level 3", topics: [""] }
        ]
    });
    const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [studentsRes, coursesRes, enrollmentsRes, purchasesRes] = await Promise.all([
                api.get("/students"),
                api.get("/courses"),
                api.get("/enrollments"),
                api.get("/payments/admin/all")
            ]);
            setStudents(studentsRes.data);
            setCourses(coursesRes.data);
            setEnrollments(enrollmentsRes.data);
            setPurchases(purchasesRes.data);
        } catch (error) {
            toast.error("Failed to load admin data");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append("title", courseForm.title);
            formData.append("description", courseForm.description);
            formData.append("price", courseForm.price);
            formData.append("duration", courseForm.duration);
            formData.append("syllabus", JSON.stringify(courseForm.syllabus));
            if (thumbnailFile) {
                formData.append("thumbnail", thumbnailFile);
            }

            await api.post("/courses", formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            toast.success("Course created successfully");
            setIsAddCourseModalOpen(false);
            setCourseForm({
                title: "",
                description: "",
                price: "",
                duration: "",
                syllabus: [
                    { level: "Level 1", topics: [""] },
                    { level: "Level 2", topics: [""] },
                    { level: "Level 3", topics: [""] }
                ]
            });
            setThumbnailFile(null);
            fetchData(); // Refresh list
        } catch (error) {
            toast.error("Failed to create course");
        }
    };

    const handleDeleteCourse = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this course?")) {
            try {
                await api.delete(`/courses/${id}`);
                toast.success("Course deleted");
                fetchData();
            } catch (error) {
                toast.error("Failed to delete course");
            }
        }
    };

    const toggleEnrollmentStatus = async (id: string) => {
        try {
            await api.put(`/enrollments/${id}/toggle`);
            fetchData(); // Refresh to get updated status
            toast.success("Enrollment status updated");
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 flex max-w-[1600px] w-full mx-auto">
                {/* Admin Sidebar */}
                <div className="w-64 border-r border-border bg-card/50 backdrop-blur-xl flex flex-col h-[calc(100vh-73px)] sticky top-[73px] z-40 shadow-xl">
                    <div className="p-8 border-b border-white/5 bg-gradient-to-br from-primary/10 to-transparent">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20 rotate-3 group-hover:rotate-0 transition-transform">
                            <LayoutDashboard className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <h2 className="font-extrabold text-2xl text-foreground tracking-tight">Admin <span className="text-primary">Portal</span></h2>
                        <div className="flex items-center gap-1.5 mt-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Super Admin Access</p>
                        </div>
                    </div>

                    <div className="p-4 space-y-2 flex-1 overflow-y-auto">
                        <button onClick={() => setActiveTab("overview")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "overview" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
                            <LayoutDashboard className="w-5 h-5" /> Overview
                        </button>
                        <button onClick={() => setActiveTab("students")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "students" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
                            <Users className="w-5 h-5" /> Students Data
                        </button>
                        <button onClick={() => setActiveTab("courses")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "courses" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
                            <BookOpen className="w-5 h-5" /> Manage Courses
                        </button>
                        <button onClick={() => setActiveTab("enrollments")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "enrollments" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
                            <GraduationCap className="w-5 h-5" /> Enrollments
                        </button>
                        <button onClick={() => setActiveTab("purchases")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === "purchases" ? "bg-primary text-primary-foreground" : "hover:bg-muted text-foreground"}`}>
                            <ShieldCheck className="w-5 h-5" /> Purchase History
                        </button>
                    </div>

                    <div className="p-4 border-t border-border">
                        <div className="flex items-center gap-3 mb-4 px-2">
                            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary">A</div>
                            <div>
                                <p className="text-sm font-bold truncate max-w-[140px]">{user?.name}</p>
                                <p className="text-xs text-muted-foreground">{user?.email}</p>
                            </div>
                        </div>
                        <button onClick={logout} className="w-full py-2.5 flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 px-4 rounded-lg font-medium transition-all text-sm border border-red-100">
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-8 bg-muted/10 overflow-y-auto h-[calc(100vh-73px)]">
                    {loading ? (
                        <div className="flex justify-center items-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                    ) : (
                        <>
                            {/* === OVERVIEW TAB === */}
                            {activeTab === "overview" && (
                                <div className="animate-in fade-in duration-500">
                                    <h1 className="text-3xl font-bold text-foreground mb-8">Dashboard Overview</h1>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                                        <div className="bg-card/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-xl flex items-center gap-6 group hover:translate-y-[-4px] transition-all duration-300">
                                            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                                <Users className="w-8 h-8 text-blue-500" />
                                            </div>
                                            <div>
                                                <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Total Students</p>
                                                <h3 className="text-4xl font-black mt-1 tracking-tight">{students.length}</h3>
                                            </div>
                                        </div>
                                        <div className="bg-card/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-xl flex items-center gap-6 group hover:translate-y-[-4px] transition-all duration-300">
                                            <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center group-hover:bg-purple-500/20 transition-colors">
                                                <BookOpen className="w-8 h-8 text-purple-500" />
                                            </div>
                                            <div>
                                                <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Active Courses</p>
                                                <h3 className="text-4xl font-black mt-1 tracking-tight">{courses.length}</h3>
                                            </div>
                                        </div>
                                        <div className="bg-card/40 backdrop-blur-md p-8 rounded-3xl border border-white/10 shadow-xl flex items-center gap-6 group hover:translate-y-[-4px] transition-all duration-300">
                                            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center group-hover:bg-amber-500/20 transition-colors">
                                                <ShieldCheck className="w-8 h-8 text-amber-500" />
                                            </div>
                                            <div>
                                                <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">Total Revenue</p>
                                                <h3 className="text-4xl font-black mt-1 tracking-tight">
                                                    {purchases.filter(p => p.status === 'success').reduce((acc, p) => acc + (p.amount || 0), 0)} <span className="text-sm">USDT</span>
                                                </h3>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Recent Enrollments Shortcut */}
                                    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                                        <div className="p-6 border-b border-border flex justify-between items-center">
                                            <h3 className="text-lg font-bold">Recent Enrollments</h3>
                                            <button onClick={() => setActiveTab("enrollments")} className="text-primary text-sm font-medium hover:underline">View All</button>
                                        </div>
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-muted-foreground">
                                                <tr>
                                                    <th className="px-6 py-3 font-medium">Student Name</th>
                                                    <th className="px-6 py-3 font-medium">Course</th>
                                                    <th className="px-6 py-3 font-medium">Status</th>
                                                    <th className="px-6 py-3 font-medium">Date enrolled</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {enrollments.slice(0, 5).map((enr: any) => (
                                                    <tr key={enr._id} className="hover:bg-muted/30 transition-colors">
                                                        <td className="px-6 py-4 font-medium">{enr.userId?.name || 'Unknown'}</td>
                                                        <td className="px-6 py-4">{enr.courseId?.title || 'Unknown'}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${enr.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                                {enr.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-muted-foreground">{new Date(enr.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* === STUDENTS TAB === */}
                            {activeTab === "students" && (
                                <div className="animate-in fade-in duration-500">
                                    <h1 className="text-3xl font-bold text-foreground mb-8">Registered Students</h1>
                                    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-muted-foreground">
                                                <tr>
                                                    <th className="px-6 py-4 font-medium">Name</th>
                                                    <th className="px-6 py-4 font-medium">Email</th>
                                                    <th className="px-6 py-4 font-medium">Phone</th>
                                                    <th className="px-6 py-4 font-medium">Courses Enrolled</th>
                                                    <th className="px-6 py-4 font-medium">Registration Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {students.map((student: any) => (
                                                    <tr key={student._id} className="hover:bg-muted/30 transition-colors">
                                                        <td className="px-6 py-4 font-bold text-foreground">{student.name}</td>
                                                        <td className="px-6 py-4">{student.email}</td>
                                                        <td className="px-6 py-4 font-mono text-xs">{student.phone}</td>
                                                        <td className="px-6 py-4">
                                                            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">
                                                                {student.enrollmentCount}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-muted-foreground">{new Date(student.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {students.length === 0 && (
                                            <div className="p-8 text-center text-muted-foreground">No students registered yet.</div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* === COURSES TAB === */}
                            {activeTab === "courses" && (
                                <div className="animate-in fade-in duration-500">
                                    <div className="flex justify-between items-center mb-8">
                                        <h1 className="text-3xl font-bold text-foreground">Manage Courses</h1>
                                        <button
                                            onClick={() => setIsAddCourseModalOpen(!isAddCourseModalOpen)}
                                            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity shadow-sm"
                                        >
                                            {isAddCourseModalOpen ? 'Cancel' : <><Plus className="w-4 h-4" /> Add New Course</>}
                                        </button>
                                    </div>

                                    {isAddCourseModalOpen && (
                                        <div className="bg-card border border-border p-6 rounded-2xl mb-8 shadow-sm">
                                            <h3 className="text-xl font-bold mb-6 border-b border-border pb-4">Create New Course</h3>
                                            <form onSubmit={handleCreateCourse} className="space-y-4">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold">Course Title</label>
                                                        <input required value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} className="w-full p-3 rounded-lg border border-input bg-background" placeholder="e.g. Advanced Crypto Trading" />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold">Price (INR)</label>
                                                        <input required type="number" value={courseForm.price} onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })} className="w-full p-3 rounded-lg border border-input bg-background" placeholder="4999" />
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-sm font-semibold">Duration</label>
                                                        <input required value={courseForm.duration} onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })} className="w-full p-3 rounded-lg border border-input bg-background" placeholder="e.g. 90 Days" />
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold">Description</label>
                                                    <textarea required value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} className="w-full p-3 rounded-lg border border-input bg-background min-h-[80px]" placeholder="Detailed course description..." />
                                                </div>

                                                <div className="space-y-4">
                                                    <label className="text-sm font-bold block border-b pb-2">Course Syllabus (Levels)</label>
                                                    {courseForm.syllabus.map((lvl, lIdx) => (
                                                        <div key={lIdx} className="bg-muted/30 p-4 rounded-xl space-y-3">
                                                            <input
                                                                className="w-full bg-transparent font-bold text-sm border-b border-border/50 pb-1"
                                                                value={lvl.level}
                                                                onChange={(e) => {
                                                                    const newSyllabus = [...courseForm.syllabus];
                                                                    newSyllabus[lIdx].level = e.target.value;
                                                                    setCourseForm({ ...courseForm, syllabus: newSyllabus });
                                                                }}
                                                            />
                                                            <div className="space-y-2">
                                                                {lvl.topics.map((topic, tIdx) => (
                                                                    <div key={tIdx} className="flex gap-2">
                                                                        <input
                                                                            className="flex-1 p-2 rounded-lg border border-input bg-background text-xs"
                                                                            value={topic}
                                                                            placeholder={`Topic ${tIdx + 1}`}
                                                                            onChange={(e) => {
                                                                                const newSyllabus = [...courseForm.syllabus];
                                                                                newSyllabus[lIdx].topics[tIdx] = e.target.value;
                                                                                setCourseForm({ ...courseForm, syllabus: newSyllabus });
                                                                            }}
                                                                        />
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                const newSyllabus = [...courseForm.syllabus];
                                                                                newSyllabus[lIdx].topics.splice(tIdx, 1);
                                                                                setCourseForm({ ...courseForm, syllabus: newSyllabus });
                                                                            }}
                                                                            className="text-red-500 p-1"
                                                                        >
                                                                            <Trash2 className="w-3.5 h-3.5" />
                                                                        </button>
                                                                    </div>
                                                                ))}
                                                                <button
                                                                    type="button"
                                                                    onClick={() => {
                                                                        const newSyllabus = [...courseForm.syllabus];
                                                                        newSyllabus[lIdx].topics.push("");
                                                                        setCourseForm({ ...courseForm, syllabus: newSyllabus });
                                                                    }}
                                                                    className="text-xs text-primary font-bold flex items-center gap-1 mt-2"
                                                                >
                                                                    <Plus className="w-3 h-3" /> Add Topic
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold">Thumbnail Image</label>
                                                    <input type="file" accept="image/*" onChange={(e) => setThumbnailFile(e.target.files ? e.target.files[0] : null)} className="w-full p-2 border border-input rounded-lg bg-background text-sm" />
                                                </div>
                                                <button type="submit" className="w-full bg-primary text-primary-foreground font-bold px-8 py-3 rounded-xl hover:opacity-90 shadow-lg shadow-primary/20 transition-all">
                                                    Create & Publish Course
                                                </button>
                                            </form>
                                        </div>
                                    )}

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {courses.map((course: any) => (
                                            <div key={course._id} className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                                <div className="h-40 bg-muted relative">
                                                    {course.thumbnail ? (
                                                        <img src={`${STORAGE_URL}${course.thumbnail}`} alt={course.title} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center bg-primary/5 text-primary/30">No Image</div>
                                                    )}
                                                    <div className="absolute top-3 right-3 bg-background/90 backdrop-blur text-foreground font-bold px-3 py-1 rounded-full text-sm shadow-sm">
                                                        ₹{course.price}
                                                    </div>
                                                </div>
                                                <div className="p-5">
                                                    <h3 className="font-bold text-lg mb-2 line-clamp-1">{course.title}</h3>
                                                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4 h-10">{course.description}</p>
                                                    <div className="flex gap-2">
                                                        <button className="flex-1 bg-muted hover:bg-muted/80 text-foreground py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors">
                                                            <Pencil className="w-4 h-4" /> Edit
                                                        </button>
                                                        <button onClick={() => handleDeleteCourse(course._id)} className="flex-none bg-red-50 text-red-600 hover:bg-red-100 p-2 rounded-lg transition-colors">
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* === ENROLLMENTS TAB === */}
                            {activeTab === "enrollments" && (
                                <div className="animate-in fade-in duration-500">
                                    <h1 className="text-3xl font-bold text-foreground mb-8">Course Enrollments (Activation)</h1>
                                    <p className="text-muted-foreground mb-6">Manage student access to courses. Payments are typically handled offline or via crypto, then activated here.</p>

                                    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-muted-foreground">
                                                <tr>
                                                    <th className="px-6 py-4 font-medium">Student Name / Email</th>
                                                    <th className="px-6 py-4 font-medium">Enrolled Course</th>
                                                    <th className="px-6 py-4 font-medium">Date</th>
                                                    <th className="px-6 py-4 font-medium">Status</th>
                                                    <th className="px-6 py-4 font-medium text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {enrollments.map((enr: any) => (
                                                    <tr key={enr._id} className="hover:bg-muted/30 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <p className="font-bold text-foreground">{enr.userId?.name || 'Unknown'}</p>
                                                            <p className="text-xs text-muted-foreground">{enr.userId?.email || 'N/A'}</p>
                                                        </td>
                                                        <td className="px-6 py-4 font-medium">{enr.courseId?.title || 'Course Deleted'}</td>
                                                        <td className="px-6 py-4 text-muted-foreground">{new Date(enr.createdAt).toLocaleDateString()}</td>
                                                        <td className="px-6 py-4">
                                                            {enr.status === 'active' ? (
                                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                                                                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                                                                    <Clock className="w-3.5 h-3.5" /> Pending
                                                                </span>
                                                            )}
                                                        </td>
                                                        <td className="px-6 py-4 text-right">
                                                            <button
                                                                onClick={() => toggleEnrollmentStatus(enr._id)}
                                                                className={`px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all flex items-center gap-2 ml-auto ${enr.status === 'active'
                                                                    ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100'
                                                                    : 'bg-primary text-primary-foreground hover:opacity-90'
                                                                    }`}
                                                            >
                                                                {enr.status === 'active' ? (
                                                                    <><XCircle className="w-3.5 h-3.5" /> Deactivate</>
                                                                ) : (
                                                                    <><CheckCircle2 className="w-3.5 h-3.5" /> Activate Course</>
                                                                )}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {enrollments.length === 0 && (
                                            <div className="p-8 text-center text-muted-foreground">No enrollments yet.</div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* === PURCHASES TAB === */}
                            {activeTab === "purchases" && (
                                <div className="animate-in fade-in duration-500">
                                    <h1 className="text-3xl font-bold text-foreground mb-8">Crypto Purchase History</h1>
                                    <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
                                        <table className="w-full text-left text-sm">
                                            <thead className="bg-muted/50 text-muted-foreground">
                                                <tr>
                                                    <th className="px-6 py-4 font-medium">Student</th>
                                                    <th className="px-6 py-4 font-medium">Course</th>
                                                    <th className="px-6 py-4 font-medium">Amount</th>
                                                    <th className="px-6 py-4 font-medium">Tx Hash</th>
                                                    <th className="px-6 py-4 font-medium">Status</th>
                                                    <th className="px-6 py-4 font-medium">Date</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                {purchases.map((purchase: any) => (
                                                    <tr key={purchase._id} className="hover:bg-muted/30 transition-colors">
                                                        <td className="px-6 py-4">
                                                            <p className="font-bold text-foreground">{purchase.userId?.name || 'Unknown'}</p>
                                                            <p className="text-[10px] text-muted-foreground truncate max-w-[120px]">{purchase.userId?.walletAddress || 'N/A'}</p>
                                                        </td>
                                                        <td className="px-6 py-4 font-medium">{purchase.courseId?.title || 'Deleted Course'}</td>
                                                        <td className="px-6 py-4 font-bold text-primary">{purchase.amount} USDT</td>
                                                        <td className="px-6 py-4">
                                                            <a 
                                                                href={`https://testnet.bscscan.com/tx/${purchase.txHash}`} 
                                                                target="_blank" 
                                                                rel="noopener noreferrer"
                                                                className="text-xs text-blue-500 hover:underline flex items-center gap-1"
                                                            >
                                                                {purchase.txHash.substring(0, 8)}...
                                                            </a>
                                                        </td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                                                                purchase.status === 'success' ? 'bg-green-100 text-green-700' : 
                                                                purchase.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                                                                'bg-red-100 text-red-700'
                                                            }`}>
                                                                {purchase.status}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-muted-foreground text-xs">{new Date(purchase.createdAt).toLocaleDateString()}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {purchases.length === 0 && (
                                            <div className="p-12 text-center text-muted-foreground">
                                                <ShieldCheck className="w-12 h-12 mx-auto mb-4 opacity-10" />
                                                <p>No crypto transactions recorded yet.</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
