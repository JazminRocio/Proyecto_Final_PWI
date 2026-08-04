import { useContext, useState, useRef, useEffect } from "react"
import { Link } from "react-router"
import { ContactContext } from "../../context/ContactContext"
import Icon from "../Icons"
import "./Messages.css"

function Messages() {
    const { contact_selected, deleteMessageById, createMessage } = useContext(ContactContext)
    const [messageText, setMessageText] = useState("")
    const [showSendBtn, setShowSendBtn] = useState(false)
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [contact_selected?.messages])

    function handleCreateMessage(event) {
        event.preventDefault()
        const value = event.target.message.value
        if (value.trim()) {
            createMessage(value.trim(), true)
            event.target.reset()
            event.target.message.style.height = "auto"
            setMessageText("")
            setShowSendBtn(false)
        }
    }

    function handleTextChange(event) {
        const value = event.target.value
        setMessageText(value)
        setShowSendBtn(value.trim().length > 0)
        event.target.style.height = "auto"
        event.target.style.height = Math.min(event.target.scrollHeight, 120) + "px"
    }

    function handleKeyDown(event) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault()
            if (messageText.trim()) {
                event.target.form.requestSubmit()
            }
        }
    }

    function formatMessageTime(timestamp) {
        return new Date(timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    function renderMessages() {
        if (!contact_selected || contact_selected.messages.length === 0) {
            return (
                <div className="empty-state">
                    <h3>Sin mensajes aún</h3>
                    <p>Envía un mensaje para empezar la conversación</p>
                </div>
            )
        }

        return contact_selected.messages.map((msg) => {
            const messageClass = "message " + (msg.sendByMe ? "sent" : "received")
            return (
                <div key={msg.id} className={messageClass}>
                    <div className="message-content">
                        <div className="message-body">
                            <p className="message-text">{msg.content}</p>
                        </div>
                        <div className="message-footer">
                            <span className="message-time">{formatMessageTime(msg.timestamp)}</span>
                            <button
                                onClick={() => deleteMessageById(msg.id)}
                                className="delete-btn"
                                title="Eliminar mensaje"
                            >
                                <Icon name="trash" size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            )
        })
    }

    return (
        <div className="chat-container">
            <header className="chat-header">
                <Link to="/" className="header-back-btn" title="Volver">
                    <Icon name="back" />
                </Link>
                <Link
                    to={`/contact/${contact_selected?.id}/detail`}
                    className="header-contact-link"
                    title="Ver información del contacto"
                >
                    <img
                        className="header-profile"
                        src={contact_selected?.profile || "https://via.placeholder.com/42"}
                        alt={contact_selected?.name || "Contacto"}
                    />
                    <div className="header-info">
                        <div className="header-name">{contact_selected?.name || "Contacto"}</div>
                        <div className="header-status">{contact_selected?.fecha_ult_conexion || "en línea"}</div>
                    </div>
                </Link>
                <div className="header-actions">
                    <button className="header-btn" title="Videollamada">
                        <Icon name="video" />
                    </button>
                    <button className="header-btn" title="Llamada">
                        <Icon name="calls" />
                    </button>
                    <button className="header-btn" title="Buscar">
                        <Icon name="search" />
                    </button>
                </div>
            </header>

            <div className="chat-messages">
                {renderMessages()}
                <div ref={messagesEndRef} />
            </div>

            <form className="chat-input-area" onSubmit={handleCreateMessage}>
                <div className="input-wrapper">
                    <button className="input-icon-btn" type="button" title="Adjuntar">
                        <Icon name="attach" />
                    </button>
                    <button className="input-icon-btn" type="button" title="Emoji">
                        <Icon name="emoji" />
                    </button>
                    <textarea
                        name="message"
                        placeholder="Escribe un mensaje"
                        value={messageText}
                        onChange={handleTextChange}
                        onKeyDown={handleKeyDown}
                        rows={1}
                    />
                </div>
                {showSendBtn ? (
                    <button type="submit" className="send-btn" title="Enviar">
                        <Icon name="send" strokeWidth={2.5} />
                    </button>
                ) : (
                    <button type="button" className="mic-btn" title="Mensaje de voz">
                        <Icon name="mic" />
                    </button>
                )}
            </form>
        </div>
    )
}

export default Messages
