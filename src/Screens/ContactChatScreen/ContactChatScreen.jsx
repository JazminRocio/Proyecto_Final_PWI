import { useContext } from "react"
import { Link } from "react-router"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import Messages from "../../Components/Messages/Messages"
import { ContactContext } from "../../context/ContactContext"
import "./ContactChatScreen.css"

function ContactChatScreen() {
    const { contact_selected } = useContext(ContactContext)

    if (!contact_selected) {
        return (
            <div className="chat-screen">
                <WhatsappSidebar />
                <div className="chat-empty">
                    <h2>Contacto no encontrado</h2>
                    <Link to="/">Volver al inicio</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="chat-screen">
            <WhatsappSidebar />
            <Messages />
        </div>
    )
}

export default ContactChatScreen