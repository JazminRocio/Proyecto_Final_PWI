import Sidebar, { SidebarHeader } from "../Sidebar"
import Icon from "../Icons"
import "./Community.css"

function Community() {
    return (
        <Sidebar>
            <div className="sidebar-panel">
                <SidebarHeader title="Comunidades">
                    <button className="icon-btn" title="Nueva comunidad">
                        <Icon name="plus" />
                    </button>
                </SidebarHeader>

                <div className="community-intro">
                    <div className="community-img">
                        <img
                            src="/img/Comunidad.jpg"
                            alt="Comunidad"
                        />
                    </div>

                    <h3>Crea una comunidad para mantenerte en contacto</h3>
                    <p>
                        Las comunidades reúnen a los miembros en grupos por temas y facilitan la recepción de avisos de los administradores. Cualquier comunidad a la que te añadan aparecerá aquí.
                    </p>
                    <a href="#" className="community-link">Ver ejemplos de comunidades</a>
                </div>

                <div className="community-start">
                    <button className="community-start-btn">Iniciar tu comunidad</button>
                </div>
            </div>
        </Sidebar>
    )
}

export default Community