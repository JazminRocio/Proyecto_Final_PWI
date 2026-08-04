import { Link, useLocation, useNavigate } from "react-router"
import Icon from "../Components/Icons"
import "./Nav.css"

function Nav() {
    const location = useLocation()
    const navigate = useNavigate()

    const navItems = [
        { path: "/", label: "Chats", icon: "chats" },
        { path: "/calls", label: "Llamadas", icon: "calls" },
        { path: "/status", label: "Estados", icon: "status" },
        { path: "/channels", label: "Canales", icon: "channels" },
        { path: "/communities", label: "Comunidades", icon: "communities" },
    ]

    function isActive(item) {
        if (item.path === "/") {
            return location.pathname === "/" || location.pathname.startsWith("/contact/")
        }
        return location.pathname === item.path
    }

    return (
        <div className="rail">
            <nav className="header-nav" aria-label="Navegación principal">
                {navItems.map(item => (
                    <button
                        key={item.path}
                        type="button"
                        onClick={() => navigate(item.path)}
                        className={`rail-item ${isActive(item) ? "active" : ""}`}
                        title={item.label}
                    >
                        <Icon name={item.icon} className="rail-svg" filled={isActive(item)} />
                        <span className="rail-label">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="rail-bottom">
                <button className="rail-item" title="Galería" >
                    <Icon name="gallery" className="rail-svg" />
                </button>
                <Link to="/profile" className="rail-profile" title="Tú">
                    <img src="https://img.magnific.com/free-vector/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg?semt=ais_hybrid&w=740&q=80" alt="Tú" />
                </Link>
            </div>
        </div>
    )
}

export default Nav
