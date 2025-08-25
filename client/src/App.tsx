import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { USER_ROLES } from "@/../../shared/constants";

// Lazy load components
const Home = lazy(() => import("@/pages/Home"));
const SignUp = lazy(() => import("@/pages/SignUp"));
const SignIn = lazy(() => import("@/pages/SignIn"));
const ForgotPassword = lazy(() => import("@/pages/ForgotPassword"));
const Unauthorized = lazy(() => import("@/pages/Unauthorized"));
const StudentDashboard = lazy(() => import("@/pages/student/StudentDashboard"));
const StudentGrades = lazy(() => import("@/pages/StudentGrades"));
const TeacherDashboard = lazy(() => import("@/pages/TeacherDashboard"));
const TeacherStudents = lazy(() => import("@/pages/TeacherStudents"));
const TeacherSubjects = lazy(() => import("@/pages/TeacherSubjects"));
const ParentDashboard = lazy(() => import("@/pages/ParentDashboard"));
const AdminDashboard = lazy(() => import("@/pages/admin/Dashboard"));
const AdminUsers = lazy(() => import("@/pages/AdminUsers"));
const AdminUserDetails = lazy(() => import("@/pages/admin/AdminUserDetails"));
const AdminCreateUser = lazy(() => import("@/pages/admin/AdminCreateUser"));
const RecordedLectures = lazy(() => import("@/pages/student/RecordedLectures"));
const LiveLectures = lazy(() => import("@/pages/student/LiveLectures"));
const TeacherNotes = lazy(() => import("@/pages/student/TeacherNotes"));
const Attendance = lazy(() => import("@/pages/student/Attendance"));
const AttendanceOverview = lazy(() => import("@/pages/student/AttendanceOverview"));
const FaceKYC = lazy(() => import("@/pages/student/FaceKYC"));
const Results = lazy(() => import("@/pages/student/Results"));
const Support = lazy(() => import("@/pages/student/Support"));
const StudentSubjects = lazy(() => import("@/pages/student/StudentSubjects"));
const ClassSubjectManagement = lazy(() => import("@/pages/admin/ClassSubjectManagement"));
const ContentManagement = lazy(() => import("@/pages/admin/ContentManagement"));
const ExamsTestsManagement = lazy(() => import("@/pages/admin/ExamsTestsManagement"));
const ReportsAnalytics = lazy(() => import("@/pages/admin/ReportsAnalytics"));
const FinanceManagement = lazy(() => import("@/pages/admin/FinanceManagement"));
const AnnouncementsManagement = lazy(() => import("@/pages/admin/AnnouncementsManagement"));
const SecuritySettings = lazy(() => import("@/pages/admin/SecuritySettings"));
const ProtectedRoute = lazy(() => import("@/components/ProtectedRoute"));
const SetupAdminAccount = lazy(() => import("@/pages/SetupAdminAccount"));

function LoadingFallback() {
  return <div>Loading...</div>;
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/signup" component={SignUp} />
        <Route path="/signin" component={SignIn} />
        <Route path="/forgot-password" component={ForgotPassword} />
        <Route path="/setup-admin" component={SetupAdminAccount} />
        
        {/* Protected routes */}
        <Route path="/unauthorized" component={Unauthorized} />
        
        {/* Student routes */}
        <Route path="/dashboard">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <StudentDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/grades">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <StudentGrades />
          </ProtectedRoute>
        </Route>
        <Route path="/student/recorded-lectures">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <RecordedLectures />
          </ProtectedRoute>
        </Route>
        <Route path="/student/live-lectures">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <LiveLectures />
          </ProtectedRoute>
        </Route>
        <Route path="/student/notes">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <TeacherNotes />
          </ProtectedRoute>
        </Route>
        <Route path="/student/attendance">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <Attendance />
          </ProtectedRoute>
        </Route>
        <Route path="/student/attendance-overview">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <AttendanceOverview />
          </ProtectedRoute>
        </Route>
        <Route path="/student/face-kyc">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <FaceKYC />
          </ProtectedRoute>
        </Route>
        <Route path="/student/results">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <Results />
          </ProtectedRoute>
        </Route>
        <Route path="/student/support">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <Support />
          </ProtectedRoute>
        </Route>
        <Route path="/student/subjects">
          <ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]}>
            <StudentSubjects />
          </ProtectedRoute>
        </Route>
        
        {/* Teacher routes */}
        <Route path="/teacher/dashboard">
          <ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]}>
            <TeacherDashboard />
          </ProtectedRoute>
        </Route>
        <Route path="/teacher/students">
          <ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]}>
            <TeacherStudents />
          </ProtectedRoute>
        </Route>
        <Route path="/teacher/subjects">
          <ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]}>
            <TeacherSubjects />
          </ProtectedRoute>
        </Route>
        
        {/* Parent routes */}
        <Route path="/parent/dashboard">
          <ProtectedRoute allowedRoles={[USER_ROLES.PARENT]}>
            <ParentDashboard />
          </ProtectedRoute>
        </Route>
        
        {/* Admin routes */}
        <Route path="/admin/dashboard">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AdminDashboard />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/users">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AdminUsers />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/users/create">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AdminCreateUser />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/users/:id">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AdminUserDetails />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/classes">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <ClassSubjectManagement />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/content">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <ContentManagement />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/exams">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <ExamsTestsManagement />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/reports">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <ReportsAnalytics />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/finance">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <FinanceManagement />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/announcements">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <AnnouncementsManagement />
          </ProtectedRoute>
        </Route>
        
        <Route path="/admin/settings">
          <ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]}>
            <SecuritySettings />
          </ProtectedRoute>
        </Route>
        
        {/* Fallback to 404 */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
