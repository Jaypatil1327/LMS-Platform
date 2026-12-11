import { courseCategories } from "@/config";
import banner from "../../../../public/banner-img.png";
import { Button } from "@/components/ui/button";
import { useContext, useEffect } from "react";
import { StudentContext } from "@/context/student-context";
import {
  checkCoursePurchaseInfoService,
  fetchStudentViewCourseListService,
} from "@/services";
import { AuthContext } from "@/context/auth-context";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

function StudentHomePage() {
  const { studentViewCoursesList, setStudentViewCoursesList } =
    useContext(StudentContext);
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleNavigateToCoursesPage(getCurrentId) {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      category: [getCurrentId],
    };

    sessionStorage.setItem("filters", JSON.stringify(currentFilter));

    navigate("/courses");
  }

  async function fetchAllStudentViewCourses() {
    const response = await fetchStudentViewCourseListService();
    if (response?.success) setStudentViewCoursesList(response?.data);
  }

  async function handleCourseNavigate(getCurrentCourseId) {
    const response = await checkCoursePurchaseInfoService(
      getCurrentCourseId,
      auth?.user?._id
    );

    if (response?.success) {
      if (response?.data) {
        navigate(`/course-progress/${getCurrentCourseId}`);
      } else {
        navigate(`/course/details/${getCurrentCourseId}`);
      }
    }
  }

  useEffect(() => {
    fetchAllStudentViewCourses();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-b from-slate-50 to-white border-b">
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 py-12 lg:py-16 px-4 lg:px-8">
          <div className="lg:w-1/2 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 text-slate-700 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Online Courses
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Learning that gets you ahead
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Build real-world skills for your present and future. Learn at your
              own pace from industry-ready courses.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => navigate("/courses")}
                className="gap-2"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/student-courses")}
              >
                Go to My Courses
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 w-full">
            <img
              src={banner}
              alt="Online learning banner"
              width={600}
              height={400}
              className="w-full h-auto rounded-2xl shadow-xl border border-slate-200 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-12 px-4 lg:px-8 bg-slate-50 border-b">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Course Categories
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/courses")}
              className="text-slate-600"
            >
              View all
            </Button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {courseCategories.map((categoryItem) => (
              <Button
                className="justify-start h-auto py-3 px-4 bg-white hover:bg-slate-900 hover:text-white transition-colors shadow-sm"
                variant="outline"
                key={categoryItem.id}
                onClick={() => handleNavigateToCoursesPage(categoryItem.id)}
              >
                <span className="truncate font-medium">
                  {categoryItem.label}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Featured Courses
            </h2>
            <span className="text-sm text-slate-500">
              {studentViewCoursesList?.length || 0} available
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
              studentViewCoursesList.map((courseItem) => (
                <div
                  key={courseItem?._id}
                  onClick={() => handleCourseNavigate(courseItem?._id)}
                  className="group border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col"
                >
                  <div className="aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                      src={courseItem?.image}
                      alt={courseItem?.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {courseItem?.level}
                        </span>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {courseItem?.curriculum?.length || 0} lectures
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 mb-1 line-clamp-2">
                        {courseItem?.title}
                      </h3>
                      <p className="text-sm text-slate-500 mb-3">
                        {courseItem?.instructorName}
                      </p>
                    </div>
                    <div className="pt-2 border-t flex items-center justify-between">
                      <p className="font-extrabold text-lg text-slate-900">
                        ₹{courseItem?.pricing}
                      </p>
                      <span className="text-xs font-semibold text-slate-600 group-hover:text-slate-900">
                        View Course →
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 border rounded-xl bg-slate-50">
                <p className="text-lg font-semibold text-slate-700">
                  No courses available yet
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Check back soon for new courses.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentHomePage;
