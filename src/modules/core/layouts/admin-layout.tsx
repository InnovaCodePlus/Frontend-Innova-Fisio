import { Outlet } from "react-router";
import { AppSidebar } from "../components/app-sidebar";


export default function AdminLayout() {
    return (
        <div className="flex h-screen w-full">
            <AppSidebar/>
            <main className="w-full overflow-x-auto overflow-y-auto">
                <Outlet/>
            </main>
        </div>
    )
}