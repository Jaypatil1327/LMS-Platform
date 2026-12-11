import InstructorCourses from "@/components/instructor-view/courses";
import InstructorDashboard from "@/components/instructor-view/dashboard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import { fetchInstructorCourseListService } from "@/services";
import { BarChart, Book, GraduationCap, LogOut, User } from "lucide-react";
import { useContext, useEffect, useState } from "react";

function InstructorDashboardpage() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { auth, resetCredentials } = useContext(AuthContext);
  const { instructorCoursesList, setInstructorCoursesList } =
    useContext(InstructorContext);

  async function fetchAllCourses() {
    const response = await fetchInstructorCourseListService();
    if (response?.success) setInstructorCoursesList(response?.data);
  }

  useEffect(() => {
    fetchAllCourses();
  }, []);

  const menuItems = [
    {
      icon: BarChart,
      label: "Dashboard",
      value: "dashboard",
      component: <InstructorDashboard listOfCourses={instructorCoursesList} />,
    },
    {
      icon: Book,
      label: "Courses",
      value: "courses",
      component: <InstructorCourses listOfCourses={instructorCoursesList} />,
    },
    {
      icon: LogOut,
      label: "Logout",
      value: "logout",
      component: null,
    },
  ];

  function handleLogout() {
    resetCredentials();
    sessionStorage.clear();
  }

  const activeTitle =
    menuItems.find((item) => item.value === activeTab)?.label || "Dashboard";

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50">
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-slate-900 text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="font-bold text-base">Instructor Studio</span>
        </div>
        <div className="flex items-center gap-1.5">
          {menuItems.map((menuItem) => (
            <Button
              key={menuItem.value}
              size="sm"
              variant={activeTab === menuItem.value ? "secondary" : "ghost"}
              onClick={
                menuItem.value === "logout"
                  ? handleLogout
                  : () => setActiveTab(menuItem.value)
              }
            >
              <menuItem.icon className="h-4 w-4 sm:mr-1.5" />
              <span className="hidden sm:inline">{menuItem.label}</span>
            </Button>
          ))}
        </div>
      </header>

      <aside className="w-64 bg-white border-r hidden md:flex flex-col justify-between shrink-0">
        <div className="p-5">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="p-2 rounded-lg bg-slate-900 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold tracking-tight leading-none">
                LMS LEARN
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                Instructor Studio
              </span>
            </div>
          </div>
          <nav className="space-y-1.5">
            {menuItems.map((menuItem) => (
              <Button
                className="w-full justify-start font-medium"
                key={menuItem.value}
                variant={activeTab === menuItem.value ? "secondary" : "ghost"}
                onClick={
                  menuItem.value === "logout"
                    ? handleLogout
                    : () => setActiveTab(menuItem.value)
                }
              >
                <menuItem.icon className="mr-2.5 h-4 w-4" />
                {menuItem.label}
              </Button>
            ))}
          </nav>
        </div>

        {auth?.user?.userName ? (
          <div className="p-4 border-t bg-slate-50/70">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-full bg-slate-200 text-slate-700">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {auth.user.userName}
                </p>
                <p className="text-xs text-slate-500 truncate">
                  {auth.user.userEmail}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </aside>

      <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {activeTitle}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {activeTab === "courses"
                ? "Create, edit, and manage your published courses"
                : "Overview of your course enrollments and revenue"}
            </p>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {menuItems.map((menuItem) => (
              <TabsContent key={menuItem.value} value={menuItem.value}>
                {menuItem.component !== null ? menuItem.component : null}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
    </div>
  );
}

export default InstructorDashboardpage;
