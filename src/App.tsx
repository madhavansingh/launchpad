import { lazy, Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AppShell } from './components/layout/AppShell.tsx';
import { LandingPage } from './components/landing/LandingPage.tsx';
import { AuthView } from './components/auth/AuthView.tsx';
import { GlobalSearchModal, Skeleton, ToastContainer, ErrorState, LoadingIndicator } from './components/ui/index.ts';

// Code-split heavy workspace views so initial landing/auth bundle loads fast
const OnboardingView = lazy(() =>
  import('./components/onboarding/OnboardingView.tsx').then((m) => ({ default: m.OnboardingView }))
);
const ProductTour = lazy(() =>
  import('./components/onboarding/ProductTour.tsx').then((m) => ({ default: m.ProductTour }))
);
const DashboardView = lazy(() =>
  import('./components/dashboard/DashboardView.tsx').then((m) => ({ default: m.DashboardView }))
);
const PrepHubView = lazy(() =>
  import('./components/prephub/PrepHubView.tsx').then((m) => ({ default: m.PrepHubView }))
);
const LearnView = lazy(() =>
  import('./components/learn/LearnView.tsx').then((m) => ({ default: m.LearnView }))
);
const LearningPathsView = lazy(() =>
  import('./components/paths/LearningPathsView.tsx').then((m) => ({ default: m.LearningPathsView }))
);
const SheetsView = lazy(() =>
  import('./components/sheets/SheetsView.tsx').then((m) => ({ default: m.SheetsView }))
);
const ProblemDetailView = lazy(() =>
  import('./components/problem/ProblemDetailView.tsx').then((m) => ({ default: m.ProblemDetailView }))
);
const RoadmapsView = lazy(() =>
  import('./components/roadmaps/RoadmapsView.tsx').then((m) => ({ default: m.RoadmapsView }))
);
const PlannerView = lazy(() =>
  import('./components/planner/PlannerView.tsx').then((m) => ({ default: m.PlannerView }))
);
const PracticeView = lazy(() =>
  import('./components/practice/PracticeView.tsx').then((m) => ({ default: m.PracticeView }))
);
const SqlSandboxView = lazy(() =>
  import('./components/sql/SqlSandboxView.tsx').then((m) => ({ default: m.SqlSandboxView }))
);
const PlacementPrepView = lazy(() =>
  import('./components/placement/PlacementPrepView.tsx').then((m) => ({ default: m.PlacementPrepView }))
);
const AcademicsView = lazy(() =>
  import('./components/student/AcademicsView.tsx').then((m) => ({ default: m.AcademicsView }))
);
const AssessmentsView = lazy(() =>
  import('./components/assessments/AssessmentsView.tsx').then((m) => ({ default: m.AssessmentsView }))
);
const TeacherPortalView = lazy(() =>
  import('./components/teacher/TeacherPortalView.tsx').then((m) => ({ default: m.TeacherPortalView }))
);
const ProfileView = lazy(() =>
  import('./components/profile/ProfileView.tsx').then((m) => ({ default: m.ProfileView }))
);
const AchievementsView = lazy(() =>
  import('./components/achievements/AchievementsView.tsx').then((m) => ({ default: m.AchievementsView }))
);
const BlogsView = lazy(() =>
  import('./components/blogs/BlogsView.tsx').then((m) => ({ default: m.BlogsView }))
);
const AdminView = lazy(() =>
  import('./components/admin/AdminView.tsx').then((m) => ({ default: m.AdminView }))
);

function ViewFallback() {
  return (
    <div className="space-y-4 py-2">
      <Skeleton className="h-7 w-48" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    </div>
  );
}

function LaunchpadRouter() {
  const { view, session, authStatus, authError, refreshAll } = useApp();

  // Never flash the logged-out landing page or any protected workspace while verifying HttpOnly session cookie
  if (authStatus === 'loading' && view !== 'auth') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--lp-bg)]">
        <LoadingIndicator label="Restoring your session..." />
      </div>
    );
  }

  if (authStatus === 'error' && view !== 'auth') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--lp-bg)] px-4">
        <div className="max-w-sm w-full">
          <ErrorState
            title="Connection issue"
            message={authError || 'Could not verify your session right now.'}
            onRetry={() => void refreshAll()}
          />
        </div>
      </div>
    );
  }

  if (view === 'landing') {
    return <LandingPage />;
  }

  if (view === 'auth') {
    return <AuthView />;
  }

  // Hard render guard: NEVER render any protected workspace without an authenticated session
  if (!session) {
    return <AuthView />;
  }

  if (view === 'onboarding') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[var(--lp-bg)]" />}>
        <OnboardingView />
      </Suspense>
    );
  }

  const role = session.user.role;
  const effectiveView =
    view === 'admin' && role !== 'admin'
      ? 'dashboard'
      : view === 'teacher' && role !== 'teacher' && role !== 'admin'
      ? 'dashboard'
      : view;

  return (
    <AppShell>
      <Suspense fallback={<ViewFallback />}>
        {effectiveView === 'dashboard' && <DashboardView />}
        {effectiveView === 'prephub' && <PrepHubView />}
        {effectiveView === 'paths' && <LearningPathsView />}
        {effectiveView === 'learn' && <LearnView />}
        {effectiveView === 'sheets' && <SheetsView />}
        {effectiveView === 'problem' && <ProblemDetailView />}
        {effectiveView === 'roadmaps' && <RoadmapsView />}
        {effectiveView === 'planner' && <PlannerView />}
        {effectiveView === 'practice' && <PracticeView />}
        {effectiveView === 'sql' && <SqlSandboxView />}
        {effectiveView === 'placement' && <PlacementPrepView />}
        {effectiveView === 'academics' && <AcademicsView />}
        {effectiveView === 'assessments' && <AssessmentsView />}
        {effectiveView === 'teacher' && <TeacherPortalView />}
        {effectiveView === 'profile' && <ProfileView />}
        {effectiveView === 'achievements' && <AchievementsView />}
        {effectiveView === 'blogs' && <BlogsView />}
        {effectiveView === 'admin' && <AdminView />}
      </Suspense>
    </AppShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LaunchpadRouter />
      <Suspense fallback={null}>
        <ProductTour />
      </Suspense>
      <GlobalSearchModal />
      <ToastContainer />
    </AppProvider>
  );
}
