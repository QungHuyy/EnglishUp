import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HomePage } from './pages/HomePage';

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="loading-page">
        <div className="spinner" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Admin Pages
import { AdminProtectedRoute } from './components/AdminProtectedRoute';
import { AdminLayout } from './components/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminCourseList } from './pages/admin/AdminCourseList';
import { AdminCourseForm } from './pages/admin/AdminCourseForm';
import { AdminCourseDetail } from './pages/admin/AdminCourseDetail';
import { AdminLessonList } from './pages/admin/AdminLessonList';
import { AdminLessonEditor } from './pages/admin/AdminLessonEditor';
import { Leaderboard } from './pages/Leaderboard';
import { Store } from './pages/Store';
import { AdminMediaLibrary } from './pages/admin/AdminMediaLibrary';
import { AdminGamification } from './pages/admin/AdminGamification';

// Application Pages
import { CourseCatalog } from './pages/CourseCatalog';
import { CourseLanding } from './pages/CourseLanding';
import { LessonPlayer } from './pages/LessonPlayer';
import { UserDashboard } from './pages/UserDashboard';
import { Layout } from './components/Layout';

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />
      
      {/* Admin Route wrapper */}
      <Route path="/admin" element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="courses" element={<AdminCourseList />} />
          <Route path="courses/new" element={<AdminCourseForm />} />
          <Route path="courses/:id" element={<AdminCourseDetail />} />
          <Route path="courses/:id/edit" element={<AdminCourseForm />} />
          <Route path="modules/:moduleId/lessons" element={<AdminLessonList />} />
          <Route path="lessons/:lessonId/edit" element={<AdminLessonEditor />} />
          <Route path="media" element={<AdminMediaLibrary />} />
          <Route path="gamification" element={<AdminGamification />} />
        </Route>
      </Route>

      {/* User Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <UserDashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <Layout>
              <CourseCatalog />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses/:slug"
        element={
          <ProtectedRoute>
            <Layout>
              <CourseLanding />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/leaderboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Leaderboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/store"
        element={
          <ProtectedRoute>
            <Layout>
              <Store />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/lessons/:id"
        element={
          <ProtectedRoute>
            <LessonPlayer />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
