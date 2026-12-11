import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { Delete, Edit, Plus } from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";

function InstructorCourses({ listOfCourses = [] }) {
  const navigate = useNavigate();
  const {
    setCurrentEditedCourseId,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
  } = useContext(InstructorContext);

  function handleCreateNewCourse() {
    setCurrentEditedCourseId(null);
    setCourseLandingFormData(courseLandingInitialFormData);
    setCourseCurriculumFormData(courseCurriculumInitialFormData);
    navigate("/instructor/create-new-course");
  }

  return (
    <Card className="shadow-sm border-slate-200">
      <CardHeader className="flex justify-between flex-row items-center gap-4">
        <CardTitle className="text-xl font-bold">
          All Courses ({listOfCourses.length})
        </CardTitle>
        <Button onClick={handleCreateNewCourse} className="gap-2">
          <Plus className="h-4 w-4" />
          Create New Course
        </Button>
      </CardHeader>
      <CardContent>
        {listOfCourses && listOfCourses.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {listOfCourses.map((course) => (
                  <TableRow key={course?._id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        {course?.image ? (
                          <img
                            src={course.image}
                            alt={course?.title}
                            className="h-10 w-16 rounded object-cover border shrink-0"
                          />
                        ) : null}
                        <div>
                          <div className="font-semibold text-slate-900">
                            {course?.title}
                          </div>
                          <div className="text-xs text-slate-500 capitalize">
                            {course?.level}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>₹{course?.pricing}</TableCell>
                    <TableCell>{course?.students?.length || 0}</TableCell>
                    <TableCell className="font-semibold">
                      ₹{(course?.students?.length || 0) * course?.pricing}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        onClick={() => {
                          navigate(`/instructor/edit-course/${course?._id}`);
                        }}
                        variant="ghost"
                        size="sm"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Delete className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-12 border rounded-xl bg-slate-50">
            <p className="font-semibold text-slate-700">No courses created yet</p>
            <p className="text-sm text-slate-500 mt-1 mb-4">
              Publish your first course to start teaching students.
            </p>
            <Button onClick={handleCreateNewCourse} className="gap-2">
              <Plus className="h-4 w-4" />
              Create New Course
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default InstructorCourses;
