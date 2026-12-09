import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Homepage from "./pages/Homepage";
import NavigationScroll from "./motion/NavigationScroll";
import RouteMetadata from "./seo/RouteMetadata";
import { marketingPaths, redirects } from "./content/siteRoutes";
import { hubPages } from "./features/learning-hub/registry";
import ChatWidget from "./components/ChatWidget";
import { AdminAuthProvider } from "./admin/context/AdminAuthContext";
import { AdminThemeProvider } from "./admin/context/AdminThemeContext";
import ProtectedAdminRoute from "./admin/components/ProtectedAdminRoute";

const LearningHub = lazy(() => import("./pages/LearningHub"));
const PublicPage = lazy(() => import("./pages/PublicPage"));
const NotFound = lazy(() => import("./pages/PublicPage").then(({ NotFound }) => ({ default: NotFound })));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ByDomain = lazy(() => import("./pages/ByDomain"));
const ByDegree = lazy(() => import("./pages/ByDegree"));
const ByTechnology = lazy(() => import("./pages/ByTechnology"));
const LogIn = lazy(() => import("./pages/LogIn"));
const SignUp = lazy(() => import("./pages/SignUp"));
const CheatSheet = lazy(() => import("./pages/CheatSheet"));
const AtsResume = lazy(() => import("./pages/AtsResume"));
const Profile = lazy(() => import("./pages/Profile"));
const AdminLayout = lazy(() => import("./admin/components/AdminLayout"));
const AdminLogin = lazy(() => import("./admin/pages/AdminLogin"));
const DashboardOverview = lazy(() => import("./admin/pages/DashboardOverview"));
const UsersManagement = lazy(() => import("./admin/pages/UsersManagement"));
const ProjectsManagement = lazy(() => import("./admin/pages/ProjectsManagement"));
const CategoriesManagement = lazy(() => import("./admin/pages/CategoriesManagement"));
const ResourcesManagement = lazy(() => import("./admin/pages/ResourcesManagement"));
const CommunityManagement = lazy(() => import("./admin/pages/CommunityManagement"));
const ModerationReports = lazy(() => import("./admin/pages/ModerationReports"));
const NotificationsManagement = lazy(() => import("./admin/pages/NotificationsManagement"));
const AnalyticsDashboard = lazy(() => import("./admin/pages/AnalyticsDashboard"));
const ActivityLogsView = lazy(() => import("./admin/pages/ActivityLogsView"));
const SystemSettings = lazy(() => import("./admin/pages/SystemSettings"));
const RolesPermissions = lazy(() => import("./admin/pages/RolesPermissions"));

function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AdminThemeProvider>
          <RouteMetadata />
          <Suspense fallback={<p className="route-loading" role="status">Loading page…</p>}>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/aboutus" element={<AboutUs />} />
              <Route path="/LogIn" element={<LogIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/by-domain" element={<ByDomain />} />
              <Route path="/by-degree" element={<ByDegree />} />
              <Route path="/by-technology" element={<ByTechnology />} />
              <Route path="/cheatsheet" element={<CheatSheet />} />
              <Route path="/ats-resume" element={<AtsResume />} />
              <Route path="/profile" element={<Profile />} />

              <Route path="/admin/login" element={<AdminLogin />} />

              <Route
                path="/admin"
                element={
                  <ProtectedAdminRoute>
                    <AdminLayout />
                  </ProtectedAdminRoute>
                }
              >
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route path="dashboard" element={<DashboardOverview />} />
                <Route path="users" element={<UsersManagement />} />
                <Route path="projects" element={<ProjectsManagement />} />
                <Route path="categories" element={<CategoriesManagement />} />
                <Route path="resources" element={<ResourcesManagement />} />
                <Route path="posts" element={<CommunityManagement />} />
                <Route path="reports" element={<ModerationReports />} />
                <Route path="notifications" element={<NotificationsManagement />} />
                <Route path="analytics" element={<AnalyticsDashboard />} />
                <Route path="activity-logs" element={<ActivityLogsView />} />
                <Route path="settings" element={<SystemSettings />} />
                <Route path="roles" element={<RolesPermissions />} />
              </Route>

              {hubPages.map(({ path }) => <Route key={path} path={path} element={<LearningHub />} />)}
              {marketingPaths.map((path) => <Route key={path} path={path} element={<PublicPage />} />)}
              <Route path="/projects/:slug" element={<PublicPage />} />
              <Route path="/blog/:slug" element={<PublicPage />} />
              {Object.entries(redirects).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
              <Route path="*" element={<NotFound />} />
            </Routes>
            <NavigationScroll />
          </Suspense>

          {/* Floating AI Widget (Global) */}
          <ChatWidget />
        </AdminThemeProvider>
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

export default App;
