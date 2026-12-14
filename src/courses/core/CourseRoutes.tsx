import { Navigate, Outlet, Route, Routes } from "react-router";
import CourseNav from "../nav/CourseNav";
import { StageProvider, useCourse } from "./CourseContext";

/* Everything under /portal/omoships/<slug>, built from the OMOship's stages.
   The course shell mounts this once with a trailing splat route; paths below
   are relative to that mount. The course sections sidebar wraps every page of
   the course. Loaded with the course's pages (Omoship.Routes). */

function CourseLayout() {
  return (
    <>
      <CourseNav />
      <Outlet />
    </>
  );
}

/* "Continue" from the dashboard lands here and is sent on to where the student left off */
function Resume() {
  const { omoship, progress } = useCourse();
  return <Navigate to={omoship.resumePath(progress)} replace />;
}

export default function CourseRoutes() {
  const { omoship } = useCourse();

  return (
    <Routes>
      <Route element={<CourseLayout />}>
        {omoship.stages.map((stage) => {
          const page = (
            <StageProvider stage={stage}>
              <stage.Page />
            </StageProvider>
          );
          return stage.segment ? (
            <Route key={stage.id} path={stage.segment} element={page} />
          ) : (
            <Route key={stage.id} index element={page} />
          );
        })}
        <Route path="continue" element={<Resume />} />
        <Route path="*" element={<Navigate to="." replace />} />
      </Route>
    </Routes>
  );
}
