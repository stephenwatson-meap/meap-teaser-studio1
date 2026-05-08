import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';

import SignIn from './pages/SignIn';
import Dashboard from './pages/Dashboard';
import NewMandate from './pages/NewMandate';
import MandateLayout from './pages/mandate/MandateLayout';
import Intake from './pages/mandate/Intake';
import Documents from './pages/mandate/Documents';
import Research from './pages/mandate/Research';
import Consolidate from './pages/mandate/Consolidate';
import Generate from './pages/mandate/Generate';
import Editor from './pages/mandate/Editor';
import Export from './pages/mandate/Export';
import History from './pages/mandate/History';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center" style={{ backgroundColor: "var(--meap-paper)" }}>
        <span className="text-3xl font-bold tracking-widest mb-2" style={{ color: "var(--meap-navy)", letterSpacing: "0.05em" }}>MEAP</span>
        <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--meap-mute)" }}>Loading workspace…</span>
        <div className="w-6 h-6 border-2 rounded-full animate-spin mt-4" style={{ borderColor: "var(--meap-rule)", borderTopColor: "var(--meap-navy)" }} />
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<SignIn />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/mandate/new" element={<NewMandate />} />
      <Route path="/mandate/:id" element={<MandateLayout />}>
        <Route path="intake" element={<Intake />} />
        <Route path="documents" element={<Documents />} />
        <Route path="research" element={<Research />} />
        <Route path="consolidate" element={<Consolidate />} />
        <Route path="generate" element={<Generate />} />
        <Route path="editor" element={<Editor />} />
        <Route path="export" element={<Export />} />
        <Route path="history" element={<History />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
        <SonnerToaster position="top-right" duration={3000} />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App