import { FaFacebookSquare, FaLinkedin, FaYoutube } from "react-icons/fa"
import "./Footer.scss"
import { FaSquareXTwitter } from "react-icons/fa6"

const Footer = () => {
  return (
    <div className="sous-conteneur-footer">
      <div className="top">
        <FaFacebookSquare className="social-icon"/>
        <FaLinkedin className="social-icon" />
        <FaSquareXTwitter className="social-icon"/>
        <FaYoutube className="social-icon"/>
      </div>
      <div className="bottom">© 2025 lafirogo.com - Designed by Mohamed</div>
    </div>
  )
}

export default Footer
