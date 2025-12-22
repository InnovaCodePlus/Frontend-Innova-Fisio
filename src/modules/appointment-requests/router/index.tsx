import { lazy } from "react";
import type { RouteObject } from "react-router";


const RequestsPage = lazy(() => import('@/modules/appointment-requests/pages/requests-page'));

export const requestsRouter: RouteObject[] = [
    {
        path: "appointment-requests",
        element: <RequestsPage/>,
    }
]
