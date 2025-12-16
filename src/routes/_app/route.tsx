import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AppSidebar } from "~/app-sidebar/app-sidebar";
import { SidebarInset, SidebarProvider } from "~/components/ui/sidebar";
import { useAuth } from "~/context/auth/context";
import '@wojtekmaj/react-daterange-picker/dist/DateRangePicker.css';
import 'react-calendar/dist/Calendar.css';


export const Route = createFileRoute('/_app')({
    component: RouteComponent,
})

function RouteComponent() {
    const { user } = useAuth();

    return (
        <>
            <SidebarProvider>
                <div className="flex h-screen flex-1">
                    {user ? (
                        <div className="bg-blue-50">
                            <AppSidebar />
                        </div>
                    ) : null}

                    <SidebarInset>
                        <div className="flex-1">
                            <Outlet />
                        </div>
                    </SidebarInset>
                </div>
            </SidebarProvider>
            {/* <InactiveScreen /> */}
        </>
    );
};

