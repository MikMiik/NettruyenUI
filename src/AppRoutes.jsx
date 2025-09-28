import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout/AppLayout";
import { ProtectedRoute, Loading } from "./components";

const Home = lazy(() => import("./pages/Home/Home"));
const ComicDetail = lazy(() => import("./pages/ComicDetail/ComicDetail"));
const ChapterReader = lazy(() => import("./pages/ChapterReader/ChapterReader"));
const Author = lazy(() => import("./pages/Author/Author"));
const Login = lazy(() => import("./pages/Login/Login"));
const Register = lazy(() => import("./pages/Register/Register"));
const Profile = lazy(() => import("./pages/Profile/Profile"));
const Comics = lazy(() => import("./pages/Comics/Comics"));
const NotFound = lazy(() => import("./pages/NotFound/NotFound"));

const AppRoutes = () => (
  <Suspense fallback={<Loading fullscreen />}>
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="comics/:slug" element={<ComicDetail />} />
        <Route path="comics" element={<Comics />} />
        <Route path="author/:authorId" element={<Author />} />
        <Route
          path="comics/:slug/chapter/:chapterId"
          element={<ChapterReader />}
        />
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
