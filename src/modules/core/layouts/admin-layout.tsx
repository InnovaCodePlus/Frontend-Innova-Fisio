import { Outlet } from "react-router";
import { AppSidebar } from "../components/app-sidebar";
import { Toaster } from "sonner";


export default function AdminLayout() {
    return (
        <div className="flex h-screen w-full">
            <Toaster
                position='top-center'
                richColors
                theme='dark'
                closeButton
            />
            <AppSidebar/>
            <main className="w-full overflow-x-auto overflow-y-auto pb-12">
                <Outlet/>
            </main>
        </div>
    )
}