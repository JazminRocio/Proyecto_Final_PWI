import Sidebar, { SidebarHeader } from "../Sidebar"
import Icon from "../Icons"
import "./Channels.css"

function Channels() {
    return (
        <Sidebar>
            <div className="sidebar-panel">
                <SidebarHeader title="Canales">
                    <button className="icon-btn" title="Crear canal">
                        <Icon name="plus" />
                    </button>
                </SidebarHeader>
                <h3>Conoce las novedades de tus temas favoritos</h3>
            </div>
        </Sidebar>
    )
}

export default Channels