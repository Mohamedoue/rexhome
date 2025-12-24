import React from 'react'
import "./Contact.scss"
import { images } from '../../Autres/data'

function Contact() {
  return (
    <div className='sous-conteneur-contact'>
        <span className="titre">Contact</span>
        <h2 className="sous-titre">
          Envoyez nous un message
        </h2>
        <div className="grid">
            <div className="gauche">
                <form action="">
                   <div className="nom">
                      <label htmlFor="">Nom</label>
                      <input type="text" />
                   </div>
                   <div className="email">
                      <label htmlFor="">Email</label>
                      <input type="email" />
                   </div>
                   <div className="message">
                      <label htmlFor="">Message</label>
                      <textarea rows={5}></textarea>
                   </div>
                   <button type='submit'>Envoyer</button>
                </form>
            </div>
            <div className="droite">
                <div className="conteneur-image">
                    <div className="image-un">
                       <img src={images.villa4} alt="" />
                    </div>
                    <img src={images.villa3} alt="" className='image-deux' />
                    <img src={images.villa6} alt="" className='image-trois' />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact
