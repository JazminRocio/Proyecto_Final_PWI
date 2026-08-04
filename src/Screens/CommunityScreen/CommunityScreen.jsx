import Community from "../../Components/Community/Community"
import Icon from "../../Components/Icons"
import SectionLayout from "../SectionLayout"

function CommunityScreen() {
    return (
        <SectionLayout sidebar={<Community />}>
            <div className="section-content">
                <div className="community-actions">
                    <span className="community-title">
                        <Icon name="communities" className="community-icon" />
                        Crear comunidad
                    </span>
                    <p className="community-description">
                        Crea grupos para reunir a los miembros en función de temas y envíales fácilmente avisos a los administradores.
                    </p>
                </div>
            </div>
        </SectionLayout>
    )
}

export default CommunityScreen