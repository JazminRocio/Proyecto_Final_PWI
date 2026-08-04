import Calls from "../../Components/Calls/Calls"
import Icon from "../../Components/Icons"
import SectionLayout from "../SectionLayout"

function CallScreen() {
    return (
        <SectionLayout sidebar={<Calls />}>
            <div className="section-content calls-content">
                <div className="calls-actions">
                    <button className="call-action-btn call-action-btn--primary">
                        <Icon name="video" className="call-action-icon" />
                        <span>Iniciar llamada</span>
                    </button>
                    <button className="call-action-btn call-action-btn--secondary">
                        <Icon name="link" className="call-action-icon" />
                        <span>Nuevo enlace de llamada</span>
                    </button>
                    <button className="call-action-btn call-action-btn--tertiary">
                        <Icon name="keypad" className="call-action-icon" />
                        <span>Llamar a un número</span>
                    </button>
                </div>
            </div>
        </SectionLayout>
    )
}

export default CallScreen