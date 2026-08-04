import { useContext } from "react"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import Icon from "../../Components/Icons"
import { Link } from "react-router"
import { ContactContext } from "../../context/ContactContext"
import "./HomeScreen.css"

function HomeScreen() {
    const { contacts } = useContext(ContactContext)
    const firstContact = contacts[0]

    return (
        <div className="home-screen">
            <WhatsappSidebar />
            <div className="welcome-screen">
                <Icon name="chats" className="welcome-icon" strokeWidth={1.5} />
                <h1>Bienvenido a WhatsApp</h1>
                <p>Selecciona un contacto o inicia un chat nuevo desde la barra lateral</p>
                {firstContact && (
                    <Link to={`/contact/${firstContact.id}`} className="welcome-btn">
                        <Icon name="plus" size={20} />
                        Empezar chat
                    </Link>
                )}
            </div>
        </div>
    )
}

export default HomeScreen