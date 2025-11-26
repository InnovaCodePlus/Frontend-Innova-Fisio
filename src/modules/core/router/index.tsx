import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { usersRouter } from "@/modules/users/router";
import { customersRouter } from "@/modules/customers/router";



const AdminLayout = lazy(() => import('@/modules/core/layouts/admin-layout'));
const AuthLayout = lazy(() => import('@/modules/core/layouts/auth-layout'));


export const router = createBrowserRouter([
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            // Lazy load users routes
            ...usersRouter,
            ...customersRouter

        ]

    },
    {
        path: "/auth",
        element: <AuthLayout/>,
    }
])