import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="animate-pulse flex items-center gap-2">
                        <div className="w-4 h-4 bg-primary rounded-full"></div>
                        <div className="w-4 h-4 bg-primary rounded-full animation-delay-200"></div>
                        <div className="w-4 h-4 bg-primary rounded-full animation-delay-400"></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Redirect them to the /signin page, but save the current location they were
        // trying to go to when they were redirected. This allows us to send them
        // along to that page after they login, which is a nicer user experience.
        return <Navigate to="/signin" state={{ from: location }} replace />;
    }

    return children;
};

export const AdminRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated, isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/admin/signin" state={{ from: { pathname: "/admin" } }} replace />;
    }

    if (!isAdmin) {
        // If authenticated but not an admin, redirect to home page
        return <Navigate to="/" replace />;
    }

    return children;
};
