import CommonForm from "@/components/common-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { signInFormControls, signUpFormControls } from "@/config";
import { AuthContext } from "@/context/auth-context";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";

function RoleSelector({ value, onChange, prefix }) {
  const options = [
    {
      id: "user",
      label: "Student",
      description: "Learn & track courses",
      icon: BookOpen,
    },
    {
      id: "instructor",
      label: "Instructor",
      description: "Create & manage courses",
      icon: UserCheck,
    },
  ];

  return (
    <div className="mb-4">
      <p className="text-sm font-medium text-slate-700 mb-2">
        {prefix} as
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((option) => {
          const Icon = option.icon;
          const isSelected = (value || "user") === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={`flex items-start gap-2.5 p-3 rounded-lg border text-left transition-all ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <Icon
                className={`h-4 w-4 mt-0.5 shrink-0 ${
                  isSelected ? "text-white" : "text-slate-500"
                }`}
              />
              <div>
                <div className="text-sm font-semibold leading-tight">
                  {option.label}
                </div>
                <div
                  className={`text-xs mt-0.5 ${
                    isSelected ? "text-slate-300" : "text-slate-500"
                  }`}
                >
                  {option.description}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AuthPage() {
  const [activeTab, setActiveTab] = useState("signin");
  const [authFeedback, setAuthFeedback] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    signInFormData,
    setSignInFormData,
    signUpFormData,
    setSignUpFormData,
    handleRegisterUser,
    handleLoginUser,
  } = useContext(AuthContext);

  function handleTabChange(value) {
    setActiveTab(value);
    setAuthFeedback(null);
  }

  function checkIfSignInFormIsValid() {
    return (
      signInFormData &&
      signInFormData.userEmail.trim() !== "" &&
      signInFormData.password !== ""
    );
  }

  function checkIfSignUpFormIsValid() {
    return (
      signUpFormData &&
      signUpFormData.userName.trim() !== "" &&
      signUpFormData.userEmail.trim() !== "" &&
      signUpFormData.password !== ""
    );
  }

  async function onSignInSubmit(event) {
    setAuthFeedback(null);
    setIsSubmitting(true);
    const response = await handleLoginUser(event);
    setIsSubmitting(false);

    if (!response?.success) {
      setAuthFeedback({
        type: "error",
        message: response?.message || "Invalid email or password.",
      });
    }
  }

  async function onSignUpSubmit(event) {
    setAuthFeedback(null);
    setIsSubmitting(true);
    const selectedRole = signUpFormData?.role || "user";
    const response = await handleRegisterUser(event);
    setIsSubmitting(false);

    if (response?.success) {
      setActiveTab("signin");
      setAuthFeedback({
        type: "success",
        message: `Account created as ${
          selectedRole === "instructor" ? "Instructor" : "Student"
        }. Please sign in to continue.`,
      });
    } else {
      setAuthFeedback({
        type: "error",
        message: response?.message || "Could not create account.",
      });
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <header className="px-4 lg:px-8 h-16 flex items-center justify-between border-b bg-white">
        <Link to={"/"} className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-slate-900 text-white">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-slate-900">
            LMS LEARN
          </span>
        </Link>
        <span className="text-xs sm:text-sm text-slate-500 font-medium">
          Student & Instructor Portal
        </span>
      </header>

      <div className="flex-1 grid lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
          <div className="space-y-6 max-w-lg mt-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-slate-200 border border-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              Learn & Teach Without Limits
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight">
              Master in-demand skills or share your expertise with students worldwide.
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Sign in as a student to browse courses, track lecture progress, and
              enroll seamlessly—or switch to Instructor mode to publish courses and
              monitor revenue.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-lg">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <BookOpen className="h-5 w-5 text-slate-200 mb-2" />
              <p className="font-semibold text-sm">Self-Paced Learning</p>
              <p className="text-xs text-slate-400 mt-1">
                HD video lectures with progress tracking and completion rewards.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <ShieldCheck className="h-5 w-5 text-slate-200 mb-2" />
              <p className="font-semibold text-sm">Instructor Studio</p>
              <p className="text-xs text-slate-400 mt-1">
                Bulk upload curriculum, manage pricing in ₹ INR, and track enrollments.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center p-4 sm:p-8">
          <Tabs
            value={activeTab}
            defaultValue="signin"
            onValueChange={handleTabChange}
            className="w-full max-w-md"
          >
            <TabsList className="grid w-full grid-cols-2 mb-4 h-11 p-1 bg-slate-200/70">
              <TabsTrigger value="signin" className="font-semibold">
                Sign In
              </TabsTrigger>
              <TabsTrigger value="signup" className="font-semibold">
                Sign Up
              </TabsTrigger>
            </TabsList>

            {authFeedback ? (
              <div
                className={`mb-4 flex items-start gap-2.5 p-3.5 rounded-lg border text-sm ${
                  authFeedback.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                {authFeedback.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                )}
                <span>{authFeedback.message}</span>
              </div>
            ) : null}

            <TabsContent value="signin">
              <Card className="shadow-lg border-slate-200">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold">
                    Welcome back
                  </CardTitle>
                  <CardDescription>
                    Enter your email and password to access your account
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <CommonForm
                    formControls={signInFormControls}
                    buttonText={isSubmitting ? "Signing in..." : "Sign In"}
                    formData={signInFormData}
                    setFormData={setSignInFormData}
                    isButtonDisabled={
                      !checkIfSignInFormIsValid() || isSubmitting
                    }
                    handleSubmit={onSignInSubmit}
                  />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="signup">
              <Card className="shadow-lg border-slate-200">
                <CardHeader className="pb-4">
                  <CardTitle className="text-2xl font-bold">
                    Create a new account
                  </CardTitle>
                  <CardDescription>
                    Register as a student or instructor to get started
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RoleSelector
                    prefix="Sign up"
                    value={signUpFormData?.role || "user"}
                    onChange={(role) =>
                      setSignUpFormData({ ...signUpFormData, role })
                    }
                  />
                  <CommonForm
                    formControls={signUpFormControls}
                    buttonText={
                      isSubmitting
                        ? "Creating account..."
                        : signUpFormData?.role === "instructor"
                        ? "Sign Up as Instructor"
                        : "Sign Up as Student"
                    }
                    formData={signUpFormData}
                    setFormData={setSignUpFormData}
                    isButtonDisabled={
                      !checkIfSignUpFormIsValid() || isSubmitting
                    }
                    handleSubmit={onSignUpSubmit}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
