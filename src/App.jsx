import { Route, Routes } from "react-router"
import HomeScreen from "./Screens/HomeScreen/HomeScreen.jsx"
import ContactChatScreen from "./Screens/ContactChatScreen/ContactChatScreen.jsx"
import ContactDetailScreen from "./Screens/ContactDetailScreen/ContactDetailScreen.jsx"
import CallScreen from "./Screens/CallScreen/CallScreen.jsx"
import StatusScreen from "./Screens/StatusScreen/StatusScreen.jsx"
import ChannelScreen from "./Screens/ChannelScreen/ChannelScreen.jsx"
import CommunityScreen from "./Screens/CommunityScreen/CommunityScreen.jsx"
import ProfileScreen from "./Screens/ProfileScreen/ProfileScreen.jsx"
import { ContactContextProvider } from "./context/ContactContext.jsx"

function App() {
  return (
    <Routes>
      <Route element={<ContactContextProvider />}>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/calls" element={<CallScreen />} />
        <Route path="/status" element={<StatusScreen />} />
        <Route path="/channels" element={<ChannelScreen />} />
        <Route path="/communities" element={<CommunityScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="contact/:contact_id" element={<ContactChatScreen />} />
        <Route path="contact/:contact_id/detail" element={<ContactDetailScreen />} />
      </Route>
    </Routes>
  )
}

export default App