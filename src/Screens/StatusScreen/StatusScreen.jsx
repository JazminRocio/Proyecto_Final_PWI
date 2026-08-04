import Status from "../../Components/Status/Status"
import Icon from "../../Components/Icons"
import SectionLayout from "../SectionLayout"
import "./StatusScreen.css"

function StatusScreen() {
    return (
        <SectionLayout sidebar={<Status />}>
            <div className="section-content">
                <div className="status-actions">
                    <button className="status-action-btn">
                        <Icon name="edit" />
                        <span>Estado de texto</span>
                    </button>
                    <button className="status-action-btn">
                        <Icon name="video" />
                        <span>Foto y video</span>
                    </button>
                </div>
            </div>
        </SectionLayout>
    )
}

export default StatusScreen