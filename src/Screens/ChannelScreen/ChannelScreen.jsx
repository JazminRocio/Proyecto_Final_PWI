import Channels from "../../Components/Channels/Channels"
import Icon from "../../Components/Icons"
import SectionLayout from "../SectionLayout"

function ChannelScreen() {
    return (
        <SectionLayout sidebar={<Channels />}>
            <div className="section-content">
                <div className="channel-actions">
                    <button className="channel-action-btn">
                        <Icon name="plus-circle" />
                        <span>Crear canal</span>
                    </button>
                    <button className="channel-action-btn">
                        <Icon name="search" />
                        <span>Buscar canales</span>
                    </button>
                </div>
            </div>
        </SectionLayout>
    )
}

export default ChannelScreen