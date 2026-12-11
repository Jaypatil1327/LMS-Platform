import { GraduationCap, LogOut, TvMinimalPlay, User } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useContext } from "react";
import { AuthContext } from "@/context/auth-context";

function StudentViewCommonHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const { auth, resetCredentials } = useContext(AuthContext);

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-6">
          <Link to="/home" className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-slate-900 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
              LMS LEARN
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Button
              variant={location.pathname === "/home" ? "secondary" : "ghost"}
              onClick={() => navigate("/home")}
              className="hidden sm:inline-flex text-sm font-medium"
            >
              Home
            </Button>
            <Button
              variant={
                location.pathname.includes("/courses") ? "secondary" : "ghost"
              }
              onClick={() => {
                if (!location.pathname.includes("/courses")) {
                  navigate("/courses");
                }
              }}
              className="text-sm font-medium"
            >
              Explore Courses
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            variant={
              location.pathname.includes("/student-courses")
                ? "secondary"
                : "outline"
            }
            onClick={() => navigate("/student-courses")}
            className="flex items-center gap-2 text-sm font-semibold"
          >
            <TvMinimalPlay className="w-4 h-4" />
            <span className="hidden sm:inline">My Courses</span>
          </Button>
          {auth?.user?.userName ? (
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
              <User className="h-3.5 w-3.5" />
              <span>{auth.user.userName}</span>
            </div>
          ) : null}
          <Button onClick={handleLogout} size="sm" className="gap-1.5">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Sign Out</span>
          </Button>
        </div>
      </div>
    </header>
  );
}

export default StudentViewCommonHeader;
