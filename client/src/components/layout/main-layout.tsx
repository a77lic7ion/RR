import Sidebar from "./sidebar";
import CandidatesView from "../candidates/candidates-view";
import FindCandidatesView from "../candidates/find-candidates-view";
import JobsView from "../jobs/jobs-view";
import InterviewsView from "../interviews/interviews-view";
import ReportsView from "../charts/reports-view";
import SettingsView from "../settings/settings-view";

interface MainLayoutProps {
  activeView: string;
}

export default function MainLayout({ activeView }: MainLayoutProps) {
  const renderActiveView = () => {
    switch (activeView) {
      case 'candidates':
        return <CandidatesView />;
      case 'find-candidates':
        return <FindCandidatesView />;
      case 'jobs':
        return <JobsView />;
      case 'interviews':
        return <InterviewsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <div>View not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <Sidebar />
      
      {/* Main Content */}
      <div className="lg:ml-72 pt-16 lg:pt-0 min-h-screen">
        <div className="bg-gradient-to-br from-background/80 to-muted/20 backdrop-blur-sm min-h-screen">
          <main className="container mx-auto px-4 py-6 lg:px-8 animate-fade-in max-w-7xl">
            <div className="space-y-6">
              {renderActiveView()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
