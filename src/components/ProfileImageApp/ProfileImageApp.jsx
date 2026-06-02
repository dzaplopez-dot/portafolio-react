import './ProfileImageApp.css'
import foto from '../../assets/daniela.png'

export const ProfileImageApp = () => {
  return (
    <div className="profile-image">
      <img src={foto} alt="Foto de perfil Daniela Zapata" />
    </div>
  )
}

export default ProfileImageApp
