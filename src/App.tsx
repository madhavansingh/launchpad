import { lazy, Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AppShell } from './components/layout/AppShell.tsx';
import { LandingPage } from './components/landing/LandingPage.tsx';
import { AuthView } from './components/auth/AuthView.tsx';
import { GlobalSearchModal } from './components/ui/GlobalSearchModal.tsx';
import { ToastContainer } from './components/ui/ToastContainer.tsx';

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
const LearnView = lazy(() =>
  import('./components/learn/LearnView.tsx').then((m) => ({ default: m.LearnView }))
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
const AdminView = lazy(() =>
  import('./components/admin/AdminView.tsx').then((m) => ({ default: m.AdminView }))
);

function ViewFallback() {
  return (
    <div className="space-y-4 animate-pulse py-4">
      <div className="h-7 w-48 rounded-lg bg-[#E2E8F0] dark:bg-[#1E293B]" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-24 rounded-xl bg-white dark:bg-[#111827] border border-[#E2E8F0] dark:border-[#1E293B]"
          />
        ))}
      </div>
    </div>
  );
}

function LaunchpadRouter() {
  const { view } = useApp();

  if (view === 'landing') {
    return <LandingPage />;
  }

  if (view === 'auth') {
    return <AuthView />;
  }

  if (view === 'onboarding') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F19]" />}>
        <OnboardingView />
      </Suspense>
    );
  }

  return (
    <AppShell>
      <Suspense fallback={<ViewFallback />}>
        {view === 'dashboard' && <DashboardView />}
        {view === 'learn' && <LearnView />}
        {view === 'sheets' && <SheetsView />}
        {view === 'problem' && <ProblemDetailView />}
        {view === 'roadmaps' && <RoadmapsView />}
        {view === 'practice' && <PracticeView />}
        {view === 'sql' && <SqlSandboxView />}
        {view === 'placement' && <PlacementPrepView />}
        {view === 'academics' && <AcademicsView />}
        {view === 'assessments' && <AssessmentsView />}
        {view === 'teacher' && <TeacherPortalView />}
        {view === 'profile' && <ProfileView />}
        {view === 'admin' && <AdminView />}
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
