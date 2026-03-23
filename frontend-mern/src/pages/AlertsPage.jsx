import { Header } from "../components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import { AlertFeed } from "../components/dashboard/AlertFeed";
import { useSocket } from "../hooks/useSocket";

export default function AlertsPage() {
  const { events } = useSocket();

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Alert Center
                </h1>
                <p className="text-muted-foreground text-sm mt-1">Real-time security alert management and prioritization.</p>
              </div>
            </div>

            <div className="h-[calc(100vh-250px)]">
              <AlertFeed events={events} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
