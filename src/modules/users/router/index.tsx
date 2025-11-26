import { lazy } from "react";
import type { RouteObject } from "react-router";



const UsersPage = lazy(() => import('@/modules/users/pages/users-page'));

export const usersRouter: RouteObject[] = [
    {
        path: "users",
        element: <UsersPage />,
    }
]
