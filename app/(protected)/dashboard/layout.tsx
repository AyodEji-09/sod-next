import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getUser } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();
  const userRole = user?.type || "user";
  const firstName = user?.firstName || "Guest";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <TooltipProvider>
      <SidebarProvider>
        <div className="flex min-h-screen w-full bg-gray-50/50">
          <AppSidebar role={userRole} />

          <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
            <header className="flex h-14 items-center gap-4 border-b bg-white px-6 lg:h-15">
              <SidebarTrigger />
              <div className="w-full flex-1">
                <h1 className="text-lg font-semibold">Overview</h1>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-full font-medium">
                  {initial}
                </div>
              </div>
            </header>
            <div className="flex-1 p-6">{children}</div>
          </main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  );
}
