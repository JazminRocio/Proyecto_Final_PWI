import { useContext, useRef, useState, useEffect } from "react"
import { Link, useNavigate } from "react-router"
import { ContactContext } from "../../context/ContactContext"
import Sidebar, { SidebarHeader, SidebarSearch } from "../Sidebar"
import Icon from "../Icons"
import "./WhatsappSidebar.css"

function WhatsappSidebar() {
    const { contacts } = useContext(ContactContext)
    const [showMenu, setShowMenu] = useState(false)
    const menuRef = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
        <Sidebar>
            <div className="sidebar-panel">
                <SidebarHeader title="WhatsApp">
                    <div className="sidebar-actions">
                        <button className="icon-btn" title="Nuevo chat">
                            <Icon name="plus" />
                        </button>
                        <div className="options-menu" ref={menuRef}>
                            <button
                                className="icon-btn"
                                title="Más opciones"
                                onClick={() => setShowMenu(prev => !prev)}
                            >
                                <Icon name="options" />
                            </button>
                            {showMenu && (
                                <div className="dropdown-menu">
                                    <button
                                        className="dropdown-item"
                                        onClick={() => {
                                            setShowMenu(false)
                                            navigate("/profile")
                                        }}
                                    >
                                        <Icon name="profile" />
                                        <span>Mi Perfil</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </SidebarHeader>

                <SidebarSearch placeholder="Buscar o empezar chat nuevo" />

                <div className="contacts-list">
                    {
                        contacts.map(contact => {
                            return (
                                <Link to={`/contact/${contact.id}`} key={contact.id} className="contact-item">
                                    <img
                                        className="contact-profile"
                                        src={contact.profile || `https://i.prprofile.cc/48?u=${contact.name}`}
                                        alt={contact.name}
                                    />
                                    <div className="contact-info">
                                        <h3 className="contact-name">{contact.name}</h3>
                                        <span className="contact-last-message">
                                            {contact.messages.length > 0
                                                ? (contact.messages[contact.messages.length - 1].sendByMe ? "Tú: " : "") + contact.messages[contact.messages.length - 1].content
                                                : "Sin mensajes"}
                                        </span>
                                    </div>
                                    <div className="contact-right">
                                        <span className="contact-time">
                                            {contact.messages.length > 0 && contact.messages[contact.messages.length - 1].timestamp
                                                ? new Date(contact.messages[contact.messages.length - 1].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                                : ""}
                                        </span>
                                    </div>
                                </Link>
                            )
                        })
                    }
                </div>
            </div>
        </Sidebar>
    )
}

export default WhatsappSidebar