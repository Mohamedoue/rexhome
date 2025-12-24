import { images } from "../../Autres/data"
import "./Produits.scss"

const Produits = () => {
  return (
    <div className="sous-conteneur-produits">
      <span className="titre">Les meilleurs offres</span>
      <h2 className="sous-titre">Résidences les plus populaire</h2>

      <div className="conteneur-slide">
          <div className="suivi-slide">
               <div className="carte-article">
                    <img src={images.villa5} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa6} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa7} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa3} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
          </div>
          <div className="suivi-slide">
               <div className="carte-article">
                    <img src={images.villa5} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa6} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa7} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
               <div className="carte-article">
                    <img src={images.villa3} alt="" />
                    <div className="details">
                          <span className="prix">
                              <span>$</span>1000
                          </span>
                          <h4 className="nom">Rize de sana</h4>
                          <p className="desc">
                              Un magnifique et spacieux appartement pour vous et votre famille
                          </p>
                    </div>
               </div>
          </div>
      </div>

    </div>
  )
}

export default Produits
