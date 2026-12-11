import FormControls from "@/components/common-form/form-controls";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courseLandingPageFormControls } from "@/config";
import { InstructorContext } from "@/context/instructor-context";
import { useContext } from "react";

function CourseLanding() {
  const { courseLandingFormData, setCourseLandingFormData } =
    useContext(InstructorContext);

  return (
    <Card className="border-slate-200 shadow-none">
      <CardHeader className="border-b bg-slate-50/70">
        <CardTitle className="text-xl font-bold">Course Landing Page</CardTitle>
        <CardDescription>
          Provide the title, category, difficulty level, pricing in ₹ INR, and
          what students will learn
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6 max-w-3xl">
        <FormControls
          formControls={courseLandingPageFormControls}
          formData={courseLandingFormData}
          setFormData={setCourseLandingFormData}
        />
      </CardContent>
    </Card>
  );
}

export default CourseLanding;
