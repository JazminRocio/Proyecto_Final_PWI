import Nav from "../../Nav/Nav"
import SectionLayout from "../SectionLayout"
import "./ProfileScreen.css"

function ProfileScreen() {
    return (
        <SectionLayout sidebar={<Nav />}>
            <header className="section-header">
                <h1>Perfil</h1>
            </header>
            <div className="profile-container">
                <div className="profile-photo">
                    <img src="https://img.magnific.com/free-vector/woman-with-long-brown-hair-pink-shirt_90220-2940.jpg?semt=ais_hybrid&w=740&q=80" alt="Tú" />
                </div>
                <h2 className="profile-name">Jazmin</h2>
                <p className="profile-phone">+54 11-0000-0000</p>

                <div className="profile-block">
                    <label>Información</label>
                    <span>Disponible </span>
                </div>
            </div>
        </SectionLayout>
    )
}

export default ProfileScreen