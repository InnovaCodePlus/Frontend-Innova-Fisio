import { NavLink } from "react-router"
import { APP_SIDEBAR_MENU_ITEMS } from "../constants"

export const AppSidebar = () => {
    return (
        <div className="app-sidebar">
            {/* LOGO */}
            <div className="mb-8">
                <h3>Innova Fisio</h3>
                <p>Workplace</p>
            </div>

            {/* MENU */}
            <nav>
                <ul className="flex-column gap-4">
                    {
                        APP_SIDEBAR_MENU_ITEMS.map((item) => (
                            <li key={item.path}>
                                <NavLink 
                                    to={item.path} 
                                    className={(renderProps) => renderProps.isActive ? 'app-sidebar__link--active' : 'app-sidebar__link' }
                                >
                                    <item.icon/>
                                    { item.title }
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>
            </nav>

            <div className="flex-1"></div>
            {/* USUARIO */}
            <div className="text-sm">
                <h3>Nombre del usuario</h3>
                <p>admin@correo.com</p>
            </div>
        </div>
    )
}