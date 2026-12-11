import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { filterOptions, sortOptions } from "@/config";
import { AuthContext } from "@/context/auth-context";
import { StudentContext } from "@/context/student-context";
import {
  checkCoursePurchaseInfoService,
  fetchStudentViewCourseListService,
} from "@/services";
import { ArrowUpDownIcon, BookOpen, X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function createSearchParamsHelper(filterParams) {
  const queryParams = [];

  for (const [key, value] of Object.entries(filterParams)) {
    if (Array.isArray(value) && value.length > 0) {
      const paramValue = value.join(",");

      queryParams.push(`${key}=${encodeURIComponent(paramValue)}`);
    }
  }

  return queryParams.join("&");
}

function StudentViewCoursesPage() {
  const [sort, setSort] = useState("price-lowtohigh");
  const [filters, setFilters] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    studentViewCoursesList,
    setStudentViewCoursesList,
    loadingState,
    setLoadingState,
  } = useContext(StudentContext);
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);

  function handleFilterOnChange(getSectionId, getCurrentOption) {
    let cpyFilters = { ...filters };
    const indexOfCurrentSeection =
      Object.keys(cpyFilters).indexOf(getSectionId);

    console.log(indexOfCurrentSeection, getSectionId);
    if (indexOfCurrentSeection === -1) {
      cpyFilters = {
        ...cpyFilters,
        [getSectionId]: [getCurrentOption.id],
      };

      console.log(cpyFilters);
    } else {
      const indexOfCurrentOption = cpyFilters[getSectionId].indexOf(
        getCurrentOption.id
      );

      if (indexOfCurrentOption === -1)
        cpyFilters[getSectionId].push(getCurrentOption.id);
      else cpyFilters[getSectionId].splice(indexOfCurrentOption, 1);
    }

    setFilters(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  }

  async function fetchAllStudentViewCourses(filters, sort) {
    const query = new URLSearchParams({
      ...filters,
      sortBy: sort,
    });
    const response = await fetchStudentViewCourseListService(query);
    if (response?.success) {
      setStudentViewCoursesList(response?.data);
      setLoadingState(false);
    }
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
    const buildQueryStringForFilters = createSearchParamsHelper(filters);
    setSearchParams(new URLSearchParams(buildQueryStringForFilters));
  }, [filters]);

  useEffect(() => {
    setSort("price-lowtohigh");
    setFilters(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, []);

  useEffect(() => {
    if (filters !== null && sort !== null)
      fetchAllStudentViewCourses(filters, sort);
  }, [filters, sort]);

  useEffect(() => {
    return () => {
      sessionStorage.removeItem("filters");
    };
  }, []);

  console.log(loadingState, "loadingState");

  const activeFilterCount = Object.values(filters || {}).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );

  function handleClearFilters() {
    setFilters({});
    sessionStorage.removeItem("filters");
  }

  return (
    <div className="container mx-auto px-4 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            All Courses
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Filter by category, level, or language to find the right course
          </p>
        </div>
        {activeFilterCount > 0 ? (
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearFilters}
            className="gap-1.5 self-start sm:self-auto"
          >
            <X className="h-4 w-4" />
            Clear Filters ({activeFilterCount})
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-64 shrink-0">
          <div className="border rounded-xl bg-white shadow-sm divide-y">
            {Object.keys(filterOptions).map((ketItem) => (
              <div key={ketItem} className="p-4">
                <h3 className="font-bold text-xs tracking-wider text-slate-500 mb-3">
                  {ketItem.replace(/([A-Z])/g, " $1").toUpperCase()}
                </h3>
                <div className="grid gap-2.5 mt-2">
                  {filterOptions[ketItem].map((option) => (
                    <Label
                      key={option.id}
                      className="flex font-medium items-center gap-3 cursor-pointer text-sm text-slate-700"
                    >
                      <Checkbox
                        checked={
                          filters &&
                          Object.keys(filters).length > 0 &&
                          filters[ketItem] &&
                          filters[ketItem].indexOf(option.id) > -1
                        }
                        onCheckedChange={() =>
                          handleFilterOnChange(ketItem, option)
                        }
                      />
                      {option.label}
                    </Label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>
        <main className="flex-1">
          <div className="flex justify-between items-center mb-4 gap-5 bg-slate-50 px-4 py-2.5 rounded-xl border">
            <span className="text-sm text-slate-700 font-semibold">
              {studentViewCoursesList.length}{" "}
              {studentViewCoursesList.length === 1 ? "Result" : "Results"}
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-white"
                >
                  <ArrowUpDownIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">Sort By</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[180px]">
                <DropdownMenuRadioGroup
                  value={sort}
                  onValueChange={(value) => setSort(value)}
                >
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="space-y-4">
            {studentViewCoursesList && studentViewCoursesList.length > 0 ? (
              studentViewCoursesList.map((courseItem) => (
                <Card
                  onClick={() => handleCourseNavigate(courseItem?._id)}
                  className="cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
                  key={courseItem?._id}
                >
                  <CardContent className="flex flex-col sm:flex-row gap-4 p-4">
                    <div className="w-full sm:w-52 h-36 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100">
                      <img
                        src={courseItem?.image}
                        alt={courseItem?.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {courseItem?.level}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <BookOpen className="h-3.5 w-3.5" />
                            {`${courseItem?.curriculum?.length} ${
                              courseItem?.curriculum?.length <= 1
                                ? "Lecture"
                                : "Lectures"
                            }`}
                          </span>
                        </div>
                        <CardTitle className="text-xl mb-1 text-slate-900">
                          {courseItem?.title}
                        </CardTitle>
                        <p className="text-sm text-slate-500">
                          Created by{" "}
                          <span className="font-semibold text-slate-700">
                            {courseItem?.instructorName}
                          </span>
                        </p>
                      </div>
                      <p className="font-extrabold text-xl text-slate-900 mt-3">
                        ₹{courseItem?.pricing}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : loadingState ? (
              <Skeleton className="h-40 w-full rounded-xl" />
            ) : (
              <div className="text-center py-16 border rounded-xl bg-slate-50">
                <h2 className="font-bold text-2xl text-slate-800">
                  No Courses Found
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Try clearing or adjusting your active filters.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default StudentViewCoursesPage;
