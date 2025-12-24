import "./Nosvaleurs.scss"
import { images } from '../../Autres/data'
import { IoShieldCheckmarkSharp } from 'react-icons/io5'
import { FaCarSide, FaChevronDown } from 'react-icons/fa'
import { MdVisibility } from 'react-icons/md'
import { useState } from "react"

const Nosvaleurs = () => {

  const [activeItem, setActiveItem] = useState("un")

  const updateActiveItem = (valeur) => {
          setActiveItem(valeur);
  }

  return (
    <div className='sous-conteneur-valeurs'>
        <div className="grid">
              <div className="gauche">
                   <div className="conteneur-image">
                      <img src={images.villa2} alt="" />
                   </div>
              </div>
              <div className="droite">
                 <span className="titre">Nos valeurs</span>
                 <h2 className="sous-titre">Ce en quoi nous croyons</h2>
                 <p className="desc-valeurs">
                     Nous garantissons un niveau de qualité inégalé, un magnifique et
                     spacieux appartement pour vous et votre famille.
                 </p>

                 <div className="liste-valeurs">
                      <div className={ activeItem === "un" ? "Item active" : "Item"} onClick={() => updateActiveItem("un")}>
                          <div className="head">
                              <IoShieldCheckmarkSharp className='valeurs-icon'/>
                              <span>Qualité</span>
                              <FaChevronDown className='valeurs-icon'/> 
                          </div> ;
                          <p className="description">
                             Nous garantissons un niveau de qualité inégalé, un magnifique et
                             spacieux appartement pour vous et votre famille.
                          </p>
                      </div>
                      <div className={ activeItem === "deux" ? "Item active" : "Item"} onClick={() => updateActiveItem("deux")}>
                          <div className="head">
                              <MdVisibility className='valeurs-icon'/>
                              <span>Visibilité</span>
                              <FaChevronDown className='valeurs-icon'/> 
                          </div>
                          <p className="description">
                             Nous garantissons un niveau de qualité inégalé, un magnifique et
                             spacieux appartement pour vous et votre famille.
                          </p>
                      </div>
                      <div className={ activeItem === "trois" ? "Item active" : "Item"} onClick={() => updateActiveItem("trois")}>

                          <div className="head">
                              <FaCarSide className='valeurs-icon'/>
                              <span>Satisfaction</span>
                              <FaChevronDown className='valeurs-icon'/> 
                          </div>
                          <p className="description">
                             Nous garantissons un niveau de qualité inégalé, un magnifique et
                             spacieux appartement pour vous et votre famille.
                          </p>
                      </div>
                 </div>
              </div>
        </div>
    </div>
  )
}

export default Nosvaleurs
