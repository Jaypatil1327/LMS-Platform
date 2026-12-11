import MediaProgressbar from "@/components/media-progress-bar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InstructorContext } from "@/context/instructor-context";
import { mediaUploadService } from "@/services";
import { ImagePlus, RefreshCw } from "lucide-react";
import { useContext, useRef } from "react";

function CourseSettings() {
  const {
    courseLandingFormData,
    setCourseLandingFormData,
    mediaUploadProgress,
    setMediaUploadProgress,
    mediaUploadProgressPercentage,
    setMediaUploadProgressPercentage,
  } = useContext(InstructorContext);

  const imageInputRef = useRef(null);

  async function handleImageUploadChange(event) {
    const selectedImage = event.target.files[0];

    if (selectedImage) {
      const imageFormData = new FormData();
      imageFormData.append("file", selectedImage);

      try {
        setMediaUploadProgress(true);
        const response = await mediaUploadService(
          imageFormData,
          setMediaUploadProgressPercentage
        );
        if (response.success) {
          setCourseLandingFormData({
            ...courseLandingFormData,
            image: response.data.url,
          });
          setMediaUploadProgress(false);
        }
      } catch (e) {
        console.log(e);
        setMediaUploadProgress(false);
      }
    }
  }

  return (
    <Card className="border-slate-200 shadow-none">
      <CardHeader className="border-b bg-slate-50/70">
        <CardTitle className="text-xl font-bold">Course Settings</CardTitle>
        <CardDescription>
          Upload a high-resolution cover image that appears on the course card
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6 space-y-4">
        {mediaUploadProgress ? (
          <MediaProgressbar
            isMediaUploading={mediaUploadProgress}
            progress={mediaUploadProgressPercentage}
          />
        ) : null}

        <Input
          ref={imageInputRef}
          onChange={handleImageUploadChange}
          type="file"
          accept="image/*"
          className="hidden"
          id="course-image-upload"
        />

        {courseLandingFormData?.image ? (
          <div className="space-y-4 max-w-lg">
            <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src={courseLandingFormData.image}
                alt="Course cover"
                className="w-full h-full object-cover"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => imageInputRef.current?.click()}
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Change Cover Image
            </Button>
          </div>
        ) : (
          <Label
            htmlFor="course-image-upload"
            className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-300 rounded-xl p-10 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer max-w-lg"
          >
            <div className="p-3 rounded-full bg-white border shadow-sm">
              <ImagePlus className="w-6 h-6 text-slate-600" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-700">
                Click to upload course cover image
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Recommended 16:9 PNG, JPG, or WebP
              </p>
            </div>
          </Label>
        )}
      </CardContent>
    </Card>
  );
}

export default CourseSettings;
