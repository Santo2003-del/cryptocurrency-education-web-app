import { useState } from "react";
import { Search, Menu, Hexagon, LogOut, User as UserIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="w-full bg-background border-b border-border px-4 sm:px-6 py-3 flex items-center justify-between shadow-sm sticky top-0 z-50">
      <div className="flex items-center gap-4 lg:gap-6">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
            <Hexagon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
          </div>
          <span className="font-bold text-foreground text-xl tracking-tight hidden sm:inline-block">Crypto<span className="text-primary">Edu</span></span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-5">
          <Link to="/courses" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/courses") ? "text-primary" : "text-foreground hover:text-primary"}`}>Courses</Link>
          <Link to="/about" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/about") ? "text-primary" : "text-foreground hover:text-primary"}`}>About</Link>
          <Link to="/pricing" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/pricing") ? "text-primary" : "text-foreground hover:text-primary"}`}>Pricing</Link>
          <Link to="/forex-trading" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/forex-trading") ? "text-primary" : "text-foreground hover:text-primary"}`}>Forex Trading</Link>
          <Link to="/copy-trading" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/copy-trading") ? "text-primary" : "text-foreground hover:text-primary"}`}>Copy Trading</Link>

          {isAuthenticated && !isAdmin && (
            <Link to="/purchases" className={`text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap ${isActive("/purchases") ? "text-primary" : "text-foreground hover:text-primary"}`}>Purchases</Link>
          )}
        </div>
      </div>

      <div className="hidden xl:flex items-center flex-1 max-w-[180px] mx-4">
        <div className="flex items-center border border-border rounded-full px-4 py-2 gap-2 w-full bg-muted/30 focus-within:bg-background focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-xs text-foreground placeholder:text-muted-foreground flex-1"
          />
        </div>
      </div>

      {isAuthenticated ? (
        <div className="flex items-center gap-2 ml-2 pl-4 border-l border-border h-8 shrink-0">
          {/* Dashboard User Icon */}
          <Link
            to={isAdmin ? "/admin" : "/dashboard"}
            className="w-9 h-9 flex items-center justify-center bg-muted text-foreground rounded-xl hover:bg-muted/80 transition-colors border border-border"
            title={isAdmin ? "Admin Dashboard" : "Dashboard"}
          >
            <UserIcon className="w-4 h-4" />
          </Link>

          {/* Logout */}
          <button
            onClick={logout}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 ml-2 pl-4 border-l border-border h-8 shrink-0">
          <Link to="/signin" className="text-xs font-extrabold uppercase tracking-wider text-foreground hover:text-primary transition-colors px-3 py-2 hidden sm:inline-block">
            Sign In
          </Link>
          <Link to="/register" className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm shadow-primary/20">
            Register
          </Link>
        </div>
      )}

      {/* Mobile Hamburger */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger className="lg:hidden p-2">
          <Menu className="w-5 h-5 text-foreground" />
        </SheetTrigger>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle className="text-left">Menu</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 mt-6">
            <Link to="/" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Home</Link>
            <Link to="/courses" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/courses") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Courses</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/about") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>About</Link>
            <Link to="/blog" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/blog") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Blog</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/contact") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Contact</Link>
            <Link to="/pricing" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/pricing") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Pricing</Link>
            <Link to="/forex-trading" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/forex-trading") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Forex Trading</Link>
            <Link to="/copy-trading" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/copy-trading") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>Copy Trading</Link>

            {isAuthenticated && !isAdmin && (
              <Link to="/purchases" onClick={() => setMobileOpen(false)} className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive("/purchases") ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"}`}>My Purchases</Link>
            )}

            <div className="border-t border-border my-3" />

            {isAuthenticated ? (
              <div className="flex flex-col gap-2">
                <div className="px-3 py-2 mb-2">
                  <p className="text-xs text-muted-foreground">Logged in as</p>
                  <p className="text-sm font-bold text-foreground truncate">{user?.name}</p>
                </div>
                <Link
                  to={isAdmin ? "/admin" : "/dashboard"}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2.5 rounded-xl text-sm font-bold hover:bg-primary/20 transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  {isAdmin ? "Admin Panel" : "Dashboard"}
                </Link>

                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="w-full text-left px-4 py-2.5 text-red-500 hover:bg-red-50 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-2">
                <Link to="/signin" onClick={() => setMobileOpen(false)} className="w-full text-center px-4 py-2.5 rounded-xl text-sm font-bold border border-border hover:bg-muted transition-colors">
                  Sign In
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="w-full text-center bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
                  Register
                </Link>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export default Navbar;
