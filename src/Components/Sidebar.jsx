import Nav from "../Nav/Nav"
import Icon from "./Icons"
import "./sidebar.css"

function Sidebar({ children }) {
    return (
        <div className="app-sidebar">
            <Nav />
            {children}
        </div>
    )
}

function SidebarHeader({ title, children }) {
    return (
        <div className="sidebar-header">
            <h2>{title}</h2>
            {children}
        </div>
    )
}

function SidebarSearch({ placeholder }) {
    return (
        <div className="sidebar-search">
            <Icon name="search" />
            <input type="text" placeholder={placeholder} />
        </div>
    )
}

export default Sidebar
export { SidebarHeader, SidebarSearch }
