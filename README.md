# TP Final - Front End (WhatsApp Web Clone)

Réplica de la interfaz de WhatsApp Web desarrollada en **React** como trabajo práctico final del curso de Programador Web Inicial Front End Developer. El objetivo del desafío fue reconstruir la experiencia visual y de navegación de la aplicación, respetando las consignas de responsividad, accesibilidad y calidad de código solicitadas.

## Despliegue

La aplicación se encuentra desplegada y funcional en **Vercel**:
https://proyecto-final-pwi-kohl.vercel.app

## Requisitos cumplidos

- **Desarrollada en React** con Vite como bundler.
- **Uso de estados** con `useState` (mensaje en el chat, modales, menú lateral, lista de contactos).
- **Uso de contextos**: `ContactContext` comparte los contactos y sus operaciones (crear, editar, eliminar mensajes/contactos) entre todas las pantallas mediante `createContext`/`useContext`.
- **Enrutamiento con react-router** (`react-router` v8): `BrowserRouter`, `Routes`, rutas anidadas con layout compartido.
- **Formulario**: envío de mensajes en el chat (`<form>` con textarea y manejo de `onSubmit`).
- **Componentes**: la UI está dividida en componentes reutilizables (`Sidebar`, `Messages`, `Icons`, `Status`, `Community`, `Channels`, `Nav`, etc.) y pantallas (`Screens`).
- **2+ páginas y parámetros de búsqueda**: rutas `/`, `/calls`, `/status`, `/channels`, `/communities`, `/profile`, `/contact/:contact_id` y `/contact/:contact_id/detail`. Se usa `useParams` para leer el parámetro dinámico `:contact_id`.
- **Responsividad de 320px a 2000px**: layout flexible con flexbox, unidades relativas y media queries (`@media (max-width: 780px)`) que transforman la barra lateral en una barra de navegación inferior para móviles.

## Librerías utilizadas

| Librería | Versión | Uso |
| --- | --- | --- |
| `react` / `react-dom` | ^19.2 | Librería principal para construir la interfaz |
| `react-router` | ^8.3 | Enrutamiento y navegación entre pantallas |
| `vite` | ^8.1 | Bundler y servidor de desarrollo |
| `@vitejs/plugin-react` | ^6.0 | Soporte JSX para Vite |

## Estructura del proyecto

```
src/
├── App.jsx                        # Definición de rutas
├── main.jsx                       # Punto de entrada (BrowserRouter)
├── context/
│   └── ContactContext.jsx         # Estado global de contactos y mensajes
├── Components/                    # Componentes reutilizables
│   ├── Sidebar.jsx / sidebar.css
│   ├── Messages/                  # Chat y envío de mensajes (formulario)
│   ├── WhatsappSidebar/           # Lista de chats con menú desplegable
│   ├── Status/                    # Listado de estados
│   ├── Community/                 # Sección de comunidades
│   ├── Channels/                  # Canales
│   ├── Calls/                     # Llamadas
│   └── Icons.jsx                  # Iconos SVG del sistema
├── Nav/                           # Barra de navegación lateral
└── Screens/                       # Pantallas de la aplicación
    ├── HomeScreen/                # Pantalla principal (chats)
    ├── ContactChatScreen/         # Chat individual con un contacto
    ├── ContactDetailScreen/       # Detalle de contacto (editar/eliminar)
    ├── StatusScreen/  CallScreen/
    ├── ChannelScreen/  CommunityScreen/
    └── ProfileScreen/
```

## Dificultades presentadas

1. **Responsividad de la barra lateral**: lograr que el layout de tres columnas (navegación + sidebar + contenido) se adaptara a pantallas chicas (320px) requirió un rediseño del `Nav` para transformarlo en una barra inferior fija mediante media queries, ocultando el panel de contenido en móviles.

3. **Estado compartido entre pantallas**: mantener la misma lista de contactos entre el sidebar, el chat y el detalle de contacto llevó a implementar un contexto global (`ContactContext`) y leer el contacto activo desde el parámetro de la ruta con `useParams`.

4. **Diseño tomado como guía**: se utilizó WhatsApp Web como referencia visual, permitiendo enfocar el desarrollo en la lógica, el estado y la navegación en lugar de en la estética.
