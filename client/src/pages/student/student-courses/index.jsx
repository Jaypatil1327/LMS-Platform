import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import { fetchStudentBoughtCoursesService } from "@/services";
import { BookOpen, Watch } from "lucide-react";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentCoursesPage() {
  const { auth } = useContext(AuthContext);
  const { studentBoughtCoursesList, setStudentBoughtCoursesList } =
    useContext(StudentContext);
  const navigate = useNavigate();

  async function fetchStudentBoughtCourses() {
    const response = await fetchStudentBoughtCoursesService(auth?.user?._id);
    if (response?.success) {
      setStudentBoughtCoursesList(response?.data);
    }
  }

  useEffect(() => {
    fetchStudentBoughtCourses();
  }, []);

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          My Courses
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Continue learning from your enrolled courses
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {studentBoughtCoursesList && studentBoughtCoursesList.length > 0 ? (
          studentBoughtCoursesList.map((course) => (
            <Card
              key={course?.courseId || course?._id}
              className="flex flex-col overflow-hidden hover:shadow-md transition-shadow"
            >
              <CardContent className="p-0 flex-grow">
                <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                  <img
                    src={course?.courseImage}
                    alt={course?.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 mb-1 line-clamp-2">
                    {course?.title}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {course?.instructorName}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button
                  onClick={() =>
                    navigate(`/course-progress/${course?.courseId}`)
                  }
                  className="flex-1"
                >
                  <Watch className="mr-2 h-4 w-4" />
                  Start Watching
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-16 border rounded-xl bg-slate-50">
            <BookOpen className="h-10 w-10 text-slate-400 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-slate-800">
              You haven&apos;t enrolled in any courses yet
            </h2>
            <p className="text-sm text-slate-500 mt-1 mb-5">
              Explore our catalog and start learning today.
            </p>
            <Button onClick={() => navigate("/courses")}>
              Browse Courses
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentCoursesPage;
