import Sidebar, { SidebarHeader, SidebarSearch } from "../Sidebar"
import "./Status.css"

function Status() {
    return (
        <Sidebar>
            <div className="sidebar-panel">
                <SidebarHeader title="Estados" />
                <SidebarSearch placeholder="Buscar estados" />

                <div className="status-list">
                    <div className="status-group-title">Mi estado</div>
                    <div className="status-item">
                        <span className="status-ring status-ring-self">
                            <img src="https://img.magnific.com/free-vector/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg?semt=ais_hybrid&w=740&q=80" alt="Mi estado" />
                        </span>
                        <div className="status-item-info">
                            <h3>Mi estado</h3>
                            <span className="status-item-meta">Haz clic para añadir una actualización de estado</span>
                        </div>
                    </div>

                    <div className="status-group-title">Recientes</div>
                    <span className="status-empty">No hay publicaciones de estado.</span>
                </div>
            </div>
        </Sidebar>
    )
}

export default Status