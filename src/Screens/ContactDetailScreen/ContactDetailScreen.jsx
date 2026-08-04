import { useContext, useState } from "react"
import { useNavigate } from "react-router"
import WhatsappSidebar from "../../Components/WhatsappSidebar/WhatsappSidebar"
import Icon from "../../Components/Icons"
import { ContactContext } from "../../context/ContactContext"
import "./ContactDetailScreen.css"

function ContactDetailScreen() {
    const { contact_selected, deleteAllMessages, deleteContact } = useContext(ContactContext)
    const navigate = useNavigate()
    const [showClearModal, setShowClearModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    function goToChat() {
        navigate(`/contact/${contact_selected?.id}`)
    }

    function handleConfirmClear() {
        deleteAllMessages()
        setShowClearModal(false)
    }

    function handleConfirmDelete() {
        deleteContact()
        navigate("/")
    }

    return (
        <div className="detail-layout">
            <WhatsappSidebar />
            <div className="detail-screen">
                <header className="detail-header">
                    <div className="detail-header-left">
                        <button className="icon-action" onClick={() => navigate(-1)} title="Volver">
                            <Icon name="back" />
                        </button>
                        <button className="text-action" onClick={goToChat}>Volver</button>
                    </div>
                    <div className="detail-header-right">
                        <button className="text-action">Editar</button>
                        <button className="icon-action" title="Editar">
                            <Icon name="edit" />
                        </button>
                    </div>
                </header>

                <main className="detail-body">
                    <section className="detail-identity">
                        <div className="detail-profile">
                            <img
                                src={contact_selected?.profile || "https://i.prprofile.cc/150?u=profile"}
                                alt={contact_selected?.name || "profile"}
                            />
                        </div>
                        <h1 className="detail-name">{contact_selected?.name || "Contacto"}</h1>
                        <p className="detail-phone">{contact_selected?.phone || "Sin número"}</p>
                        <div className="detail-divider" />
                    </section>

                    <section className="detail-actions">
                        <button className="action-item">
                            <span className="action-icon">
                                <Icon name="calls" />
                            </span>
                            <span className="action-label">Llamada</span>
                        </button>
                        <button className="action-item">
                            <span className="action-icon">
                                <Icon name="video" />
                            </span>
                            <span className="action-label">Video</span>
                        </button>
                    </section>

                    <section className="detail-destructive">
                        <button className="destructive-item" onClick={() => setShowClearModal(true)}>
                            <span className="destructive-icon">
                                <Icon name="minus" />
                            </span>
                            <span className="destructive-label">Vaciar chat</span>
                        </button>

                        <button className="destructive-item" onClick={() => setShowDeleteModal(true)}>
                            <span className="destructive-icon">
                                <Icon name="trash" />
                            </span>
                            <span className="destructive-label">Eliminar contacto</span>
                        </button>
                    </section>
                </main>

                {showClearModal && (
                    <div className="modal-overlay" onClick={() => setShowClearModal(false)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <h2 className="modal-title">Vaciar chat</h2>
                            <p className="modal-text">
                                ¿Estás seguro de que quieres vaciar el chat con {contact_selected?.name || "este contacto"}?
                            </p>
                            <div className="modal-actions">
                                <button className="modal-btn modal-btn-cancel" onClick={() => setShowClearModal(false)}>
                                    Cancelar
                                </button>
                                <button className="modal-btn modal-btn-confirm" onClick={handleConfirmClear}>
                                    Confirmar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showDeleteModal && (
                    <div className="modal-overlay" onClick={() => setShowDeleteModal(false)}>
                        <div className="modal" onClick={e => e.stopPropagation()}>
                            <h2 className="modal-title">¿Deseas eliminar el contacto?</h2>
                            <p className="modal-text">
                                Se eliminará este contacto de WhatsApp y de tu teléfono.
                            </p>
                            <div className="modal-actions">
                                <button className="modal-btn modal-btn-cancel" onClick={() => setShowDeleteModal(false)}>
                                    Cancelar, conservar contacto
                                </button>
                                <button className="modal-btn modal-btn-confirm" onClick={handleConfirmDelete}>
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}

export default ContactDetailScreen