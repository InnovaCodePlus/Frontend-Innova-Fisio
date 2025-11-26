import { lazy } from "react";
import type { RouteObject } from "react-router";


const CustomersPage = lazy(() => import('@/modules/customers/page/customers-page'));

export const customersRouter: RouteObject[] = [
    {
        path: "customers",
        element: <CustomersPage />,
    }
]
