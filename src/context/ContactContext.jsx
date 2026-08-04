import { createContext, useState } from "react";
import { Outlet, useParams } from "react-router";

const ContactContext = createContext()

const server_contacts = [
    {
        id: 1,
        name: "Josias",
        fecha_ult_conexion: "hace 25 minutos",
        phone: "081-332-9087",
        profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSibSUFYrIeANjoZlRFBYXKtHTMAiUXEZOvlOvoIqDOqxlE-6BE5YbNruHI&s=10",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!",
                timestamp: Date.now() - 1500000
            },
            {
                id: 2,
                sendByMe: true,
                content: "Hola! todo bien?",
                timestamp: Date.now() - 1400000
            },
            {
                id: 3,
                sendByMe: true,
                content: "como estas?",
                timestamp: Date.now() - 1300000
            },
            {
                id: 4,
                sendByMe: false,
                content: "bien. ya se acercan las vacaciones, MUY FELIZ POR ESO !! ",
                timestamp: Date.now() - 1300000
            },
            {
                id: 5,
                sendByMe: false,
                content: "dos semanas de descanso, y pasear en familia",
                timestamp: Date.now() - 1300000
            },
            {
                id: 6,
                sendByMe: true,
                content: "mis vacaciones son recien en un mes.",
                timestamp: Date.now() - 1300000
            },
            {
                id: 7,
                sendByMe: false,
                content: "las cambio, asi nos toca juntos, que decis?",
                timestamp: Date.now() - 1300000
            },

        ]
    },
    {
        id: 2,
        name: "Antonio",
        fecha_ult_conexion: "hace 5 horas",
        phone: "081-204-8371",
        profile: "https://beardburys.com/img/cms/hombre-cara-alargada-buzz-fade-bajo.jpg",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "¿al final que hiciste el finde?",
                timestamp: Date.now() - 86400000
            },
            {
                id: 2,
                sendByMe: true,
                content: "fui a jugar volley. ¿vos?",
                timestamp: Date.now() - 86300000
            },
            {
                id: 3,
                sendByMe: false,
                content: "es cierto! me quedé dormido y no pude ir",
                timestamp: Date.now() - 86200000
            },
            {
                id: 4,
                sendByMe: false,
                content: "¿sabes cuando vuelven a ir? no me lo quiero perder.",
                timestamp: Date.now() - 7000000
            },
            {
                id: 5,
                sendByMe: true,
                content: "Cuando los vea les digo para que te agreguen al grupo, ahi se organiza todo.",
                timestamp: Date.now() - 7000000
            },

        ]
    },
    {
        id: 3,
        name: "Jose",
        fecha_ult_conexion: "hace 42 min",
        phone: "081-445-1023",
        profile: "https://png.pngtree.com/thumb_back/fh260/background/20250324/pngtree-full-body-photograph-of-a-handsome-man-smiling-wearing-blue-shirt-image_17135796.jpg",
        messages: [
            {
                id: 1,
                sendByMe: true,
                content: "Jose como estas? queres que nos juntemos hoy?",
                timestamp: Date.now() - 1800000
            },
            {
                id: 2,
                sendByMe: true,
                content: "Avisame!",
                timestamp: Date.now() - 1700000
            },
            {
                id: 3,
                sendByMe: false,
                content: "Sí estoy! decime a que hora y salimos",
                timestamp: Date.now() - 1600000
            },
            {
                id: 4,
                sendByMe: true,
                content: "En una hora paso por tu casa, llevo comida, si podes compra el postre 🤣",
                timestamp: Date.now() - 1600000
            },
        ]
    },
    {
        id: 4,
        name: "Antonella",
        fecha_ult_conexion: "en linea",
        phone: "081-777-2210",
        profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRheMSuIAUgYR1CnhGnrLlXKZ6v1IHigsBqNvnJg3OWeQ&s=10",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "como esta tu perrito? me dijiste que lo llevaste al veterinario",
                timestamp: Date.now() - 7200000
            },
            {
                id: 2,
                sendByMe: true,
                content: "está bien, le hicieron unas placas y al final solo fue un susto. gracias por preguntar",
                timestamp: Date.now() - 7100000
            },
            {
                id: 3,
                sendByMe: false,
                content: "me quedé preocupada, desde el otro dia que me contaste",
                timestamp: Date.now() - 7000000
            },


        ]
    },
    {
        id: 5,
        name: "Camila",
        fecha_ult_conexion: "hace 18 minutos",
        phone: "081-811-9109",
        profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWM3X4W22r6_TuczzcUrulGjeG24Ui5yKPAllX69k3w&s=10",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!",
                timestamp: Date.now() - 3600000
            }, {
                id: 2,
                sendByMe: false,
                content: "que estas haciendo?",
                timestamp: Date.now() - 3500000
            },
            {
                id: 3,
                sendByMe: true,
                content: "tengo que terminar un tp del curso que te conté.",
                timestamp: Date.now() - 3400000
            },
        ]
    },
    {
        id: 6,
        name: "Ruben",
        fecha_ult_conexion: "hace 3 minutos",
        phone: "081-556-4477",
        profile: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkJjZi7WQ8QnQXiGzvJshGuvo6wPellXL7HLCVA3TtpQ&s=10",
        messages: [
            {
                id: 1,
                sendByMe: false,
                content: "hola!",
                timestamp: Date.now() - 600000
            },
            {
                id: 2,
                sendByMe: false,
                content: "terminaste el tp que me comentaste",
                timestamp: Date.now() - 500000
            },
            {
                id: 3,
                sendByMe: true,
                content: "a nada, estoy en eso..",
                timestamp: Date.now() - 400000
            },
        ]
    }
]

function ContactContextProvider() {
    const [contacts, setContacts] = useState(server_contacts)

    const { contact_id } = useParams()
    const contactId = Number(contact_id)

    const contact_selected = contact_id ? contacts.find(contact => contact.id === contactId) : null

    function updateContact(id, updater) {
        setContacts(contacts =>
            contacts.map(contact => contact.id === id ? updater(contact) : contact)
        )
    }

    function deleteMessageById(message_id) {
        updateContact(contactId, contact => ({
            ...contact,
            messages: contact.messages.filter(message => message.id !== Number(message_id))
        }))
    }

    function createMessage(value, sendByMe) {
        const new_message = {
            id: Date.now(),
            content: value,
            sendByMe,
            timestamp: Date.now()
        }
        updateContact(contactId, contact => ({
            ...contact,
            messages: [...contact.messages, new_message]
        }))
    }

    function deleteAllMessages() {
        updateContact(contactId, contact => ({ ...contact, messages: [] }))
    }

    function deleteContact() {
        setContacts(contacts => contacts.filter(contact => contact.id !== contactId))
    }

    const provider_values = {
        contacts,
        contact_selected,
        deleteMessageById,
        createMessage,
        deleteAllMessages,
        deleteContact
    }

    return (
        <ContactContext.Provider value={provider_values}>
            <Outlet />
        </ContactContext.Provider>
    )
}

export { ContactContext, ContactContextProvider }
