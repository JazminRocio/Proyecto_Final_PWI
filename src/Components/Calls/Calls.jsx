import Sidebar, { SidebarHeader, SidebarSearch } from "../Sidebar"

function Calls() {
    return (
        <Sidebar>
            <div className="sidebar-panel">
                <SidebarHeader title="Llamadas" />
                <SidebarSearch placeholder="Buscar llamadas" />
            </div>
        </Sidebar>
    )
}

export default Calls