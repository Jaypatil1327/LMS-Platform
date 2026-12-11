import CourseCurriculum from "@/components/instructor-view/courses/add-new-course/course-curriculum";
import CourseLanding from "@/components/instructor-view/courses/add-new-course/course-landing";
import CourseSettings from "@/components/instructor-view/courses/add-new-course/course-settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  courseCurriculumInitialFormData,
  courseLandingInitialFormData,
} from "@/config";
import { AuthContext } from "@/context/auth-context";
import { InstructorContext } from "@/context/instructor-context";
import {
  addNewCourseService,
  fetchInstructorCourseDetailsService,
  updateCourseByIdService,
} from "@/services";
import { ArrowLeft, CheckCircle2, Circle } from "lucide-react";
import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function AddNewCoursePage() {
  const {
    courseLandingFormData,
    courseCurriculumFormData,
    setCourseLandingFormData,
    setCourseCurriculumFormData,
    currentEditedCourseId,
    setCurrentEditedCourseId,
  } = useContext(InstructorContext);

  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();
  const params = useParams();

  function isEmpty(value) {
    if (Array.isArray(value)) {
      return value.length === 0;
    }

    return value === "" || value === null || value === undefined;
  }

  const isCurriculumComplete =
    courseCurriculumFormData.length > 0 &&
    courseCurriculumFormData.every(
      (item) =>
        !isEmpty(item.title) &&
        !isEmpty(item.videoUrl) &&
        !isEmpty(item.public_id)
    );

  const hasFreePreview = courseCurriculumFormData.some(
    (item) => Boolean(item.freePreview)
  );

  const isLandingComplete = Object.entries(courseLandingFormData)
    .filter(([key]) => key !== "image")
    .every(([, value]) => !isEmpty(value));

  const isImageUploaded = !isEmpty(courseLandingFormData?.image);

  function validateFormData() {
    return (
      isLandingComplete &&
      isImageUploaded &&
      isCurriculumComplete &&
      hasFreePreview
    );
  }

  function getMissingRequirementHint() {
    if (!isCurriculumComplete) {
      return "Add a title and video to every lecture in Curriculum";
    }
    if (!hasFreePreview) {
      return "Turn on Free Preview for at least 1 lecture";
    }
    if (!isLandingComplete) {
      return "Complete all fields in Course Landing Page";
    }
    if (!isImageUploaded) {
      return "Upload a course cover image in Settings";
    }
    return "";
  }

  async function handleCreateCourse() {
    const courseFinalFormData = {
      instructorId: auth?.user?._id,
      instructorName: auth?.user?.userName,
      date: new Date(),
      ...courseLandingFormData,
      students: [],
      curriculum: courseCurriculumFormData,
      isPublised: true,
    };

    const response =
      currentEditedCourseId !== null
        ? await updateCourseByIdService(
            currentEditedCourseId,
            courseFinalFormData
          )
        : await addNewCourseService(courseFinalFormData);

    if (response?.success) {
      setCourseLandingFormData(courseLandingInitialFormData);
      setCourseCurriculumFormData(courseCurriculumInitialFormData);
      navigate(-1);
      setCurrentEditedCourseId(null);
    }
  }

  async function fetchCurrentCourseDetails() {
    const response = await fetchInstructorCourseDetailsService(
      currentEditedCourseId
    );

    if (response?.success) {
      const setCourseFormData = Object.keys(
        courseLandingInitialFormData
      ).reduce((acc, key) => {
        acc[key] = response?.data[key] || courseLandingInitialFormData[key];

        return acc;
      }, {});

      setCourseLandingFormData(setCourseFormData);
      setCourseCurriculumFormData(response?.data?.curriculum);
    }
  }

  useEffect(() => {
    if (currentEditedCourseId !== null) fetchCurrentCourseDetails();
  }, [currentEditedCourseId]);

  useEffect(() => {
    if (params?.courseId) setCurrentEditedCourseId(params?.courseId);
  }, [params?.courseId]);

  const checklist = [
    { label: "Lectures complete", done: isCurriculumComplete },
    { label: "1+ Free Preview", done: hasFreePreview },
    { label: "Landing details", done: isLandingComplete },
    { label: "Cover image", done: isImageUploaded },
  ];

  const isFormValid = validateFormData();
  const missingHint = getMissingRequirementHint();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-white border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/instructor")}
              className="gap-1.5 text-slate-600"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                {currentEditedCourseId !== null
                  ? "Edit Course"
                  : "Create a New Course"}
              </h1>
              <p className="text-xs text-slate-500">
                Complete all three tabs to publish your course
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {!isFormValid && missingHint ? (
              <span className="hidden lg:inline-block text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full font-medium">
                {missingHint}
              </span>
            ) : null}
            <Button
              disabled={!isFormValid}
              className="text-sm tracking-wider font-bold px-8"
              onClick={handleCreateCourse}
            >
              SUBMIT
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 bg-white border border-slate-200 rounded-xl px-4 py-3 shadow-sm">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
            Publish Checklist:
          </span>
          {checklist.map((item) => (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${
                item.done
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-slate-50 border-slate-200 text-slate-500"
              }`}
            >
              {item.done ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Circle className="h-3.5 w-3.5 text-slate-400" />
              )}
              {item.label}
            </span>
          ))}
        </div>

        <Card className="shadow-sm border-slate-200">
          <CardContent className="p-4 sm:p-6">
            <Tabs defaultValue="curriculum" className="space-y-6">
              <TabsList className="grid w-full sm:w-auto sm:inline-grid grid-cols-3 h-11 p-1 bg-slate-100">
                <TabsTrigger value="curriculum" className="font-semibold">
                  1. Curriculum
                </TabsTrigger>
                <TabsTrigger
                  value="course-landing-page"
                  className="font-semibold"
                >
                  2. Landing Page
                </TabsTrigger>
                <TabsTrigger value="settings" className="font-semibold">
                  3. Settings
                </TabsTrigger>
              </TabsList>
              <TabsContent value="curriculum">
                <CourseCurriculum />
              </TabsContent>
              <TabsContent value="course-landing-page">
                <CourseLanding />
              </TabsContent>
              <TabsContent value="settings">
                <CourseSettings />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default AddNewCoursePage;
