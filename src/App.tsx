import { AppProvider, useApp } from './context/AppContext.tsx';
import { AppShell } from './components/layout/AppShell.tsx';
import { LandingPage } from './components/landing/LandingPage.tsx';
import { AuthView } from './components/auth/AuthView.tsx';
import { OnboardingView } from './components/onboarding/OnboardingView.tsx';
import { ProductTour } from './components/onboarding/ProductTour.tsx';
import { DashboardView } from './components/dashboard/DashboardView.tsx';
import { LearnView } from './components/learn/LearnView.tsx';
import { SheetsView } from './components/sheets/SheetsView.tsx';
import { ProblemDetailView } from './components/problem/ProblemDetailView.tsx';
import { RoadmapsView } from './components/roadmaps/RoadmapsView.tsx';
import { PracticeView } from './components/practice/PracticeView.tsx';
import { SqlSandboxView } from './components/sql/SqlSandboxView.tsx';
import { PlacementPrepView } from './components/placement/PlacementPrepView.tsx';
import { AcademicsView } from './components/student/AcademicsView.tsx';
import { AssessmentsView } from './components/assessments/AssessmentsView.tsx';
import { TeacherPortalView } from './components/teacher/TeacherPortalView.tsx';
import { ProfileView } from './components/profile/ProfileView.tsx';
import { AdminView } from './components/admin/AdminView.tsx';
import { GlobalSearchModal } from './components/ui/GlobalSearchModal.tsx';
import { ToastContainer } from './components/ui/ToastContainer.tsx';

function LaunchpadRouter() {
  const { view } = useApp();

  if (view === 'landing') {
    return <LandingPage />;
  }

  if (view === 'auth') {
    return <AuthView />;
  }

  if (view === 'onboarding') {
    return <OnboardingView />;
  }

  return (
    <AppShell>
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
    </AppShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <LaunchpadRouter />
      <ProductTour />
      <GlobalSearchModal />
      <ToastContainer />
    </AppProvider>
  );
}
