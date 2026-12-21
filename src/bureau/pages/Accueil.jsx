import { Link } from 'react-router-dom'
import { FLUIDE_ACCUEIL } from './fluideAccueil.js'
import Bureau from '../Bureau.jsx'
import PreuveSociale from '../../components/PreuveSociale.jsx'
import Sig from '../../signature/Sig.jsx'
import img27efb4 from '../../assets/img/27efb4bfa9.webp'
import img376860 from '../../assets/img/3768609ee9.webp'
import imgff7442 from '../../assets/img/ff7442b3f1.png'
import svg0493e1c5 from '../../assets/svg/ecran-griffonne-0493e1c5.svg'
import svg0a6a6571 from '../../assets/svg/pointilles-0a6a6571.svg'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg1cc433aa from '../../assets/svg/cercle-au-marqueur-1cc433aa.svg'
import svg222911d9 from '../../assets/svg/pointilles-222911d9.svg'
import svg27edfce5 from '../../assets/svg/anneau-loupe-27edfce5.svg'
import svg2844c2d6 from '../../assets/svg/gommette-2844c2d6.svg'
import svg353bcd4b from '../../assets/svg/vague-pied-353bcd4b.svg'
import svg38ae563d from '../../assets/svg/cercle-au-marqueur-38ae563d.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg450ad58d from '../../assets/svg/ellipse-450ad58d.svg'
import svg5142c611 from '../../assets/svg/gommette-5142c611.svg'
import svg5150f050 from '../../assets/svg/cercle-au-marqueur-5150f050.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg656151bf from '../../assets/svg/testeur-5-656151bf.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg88e8ec3f from '../../assets/svg/testeur-3-88e8ec3f.svg'
import svg8ed83736 from '../../assets/svg/ecran-griffonne-8ed83736.svg'
import svg9925904c from '../../assets/svg/pointilles-9925904c.svg'
import svga3946a4f from '../../assets/svg/cercle-au-marqueur-a3946a4f.svg'
import svga53fe274 from '../../assets/svg/ecran-griffonne-a53fe274.svg'
import svgad6b6f6f from '../../assets/svg/ecran-griffonne-ad6b6f6f.svg'
import svgaf532e3b from '../../assets/svg/pointilles-du-chemin-af532e3b.svg'
import svgc0c4bc85 from '../../assets/svg/gommette-c0c4bc85.svg'
import svgc342cec6 from '../../assets/svg/gommette-c342cec6.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svgd3d83efc from '../../assets/svg/cercle-au-marqueur-d3d83efc.svg'
import svgd8d6af4f from '../../assets/svg/vague-sous-coule-d8d6af4f.svg'
import svgd90c464b from '../../assets/svg/ecran-griffonne-d90c464b.svg'
import svgd90d072f from '../../assets/svg/gommette-d90d072f.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import svgfed68164 from '../../assets/svg/gommette-fed68164.svg'
import svgff7dd3df from '../../assets/svg/pointilles-ff7dd3df.svg'
import './Accueil.css'

export default function BureauAccueil() {
  return (
    <Bureau hauteur={6276} fluide={FLUIDE_ACCUEIL}>
      <div className="bureauaccueil__racine">
        <Link className="bureauaccueil__icone-aira-1" to="/">
          <div className="bureauaccueil__group-1">
            <img className="bureauaccueil__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
            <div className="bureauaccueil__group-2">
              <img className="bureauaccueil__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
              <img className="bureauaccueil__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
            </div>
          </div>
        </Link>
        <Link className="bureauaccueil__aira-1" to="/">{"AIRA"}</Link>
        <Link className="bureauaccueil__bouton-demarrer-mon-projet-1" to="/devis">
          <span className="bureauaccueil__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
        </Link>
        <div className="bureauaccueil__menu-1">
          <Link className="bureauaccueil__offres-1" to="/offres">{"Offres"}</Link>
          <Link className="bureauaccueil__travaux-1" to="/travaux">{"Travaux"}</Link>
          <Link className="bureauaccueil__a-propos-1" to="/a-propos">{"À propos"}</Link>
          <Link className="bureauaccueil__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
        </div>
        <p className="bureauaccueil__design-ui-et-ux-a-dakar-pour-1">{"Design UI et UX à Dakar · pour les agences tech"}</p>
        <h2 className="bureauaccueil__titre-1"><span style={{color: "var(--neutres-encre)", fontWeight: 400, fontSize: 94}}>{"Trouver ce qui bloque."}<br />{"Dessiner ce qui "}</span><span style={{color: "var(--marque-rose)", fontWeight: 400, fontSize: 94}}>{"coule."}</span></h2>
        <img className="bureauaccueil__vague-sous-coule-1" src={svgd8d6af4f} alt="" aria-hidden="true" />
        <p className="bureauaccueil__pour-les-agences-tech-concev-1">{"Pour les agences tech. Concevez, testez, corrigez."}</p>
        <Link className="bureauaccueil__bouton-demarrer-mon-projet-2" to="/devis">
          <span className="bureauaccueil__demarrer-mon-projet-2">{"Démarrer mon projet"}</span>
        </Link>
        <Link className="bureauaccueil__bouton-voir-l-audit-express-1" to="/audit">
          <span className="bureauaccueil__voir-l-audit-express-1">{"Voir l'audit express"}</span>
        </Link>
        <div className="bureauaccueil__filet-1" />
        <p className="bureauaccueil__prix-fixe-1">{"— Prix fixe"}</p>
        <p className="bureauaccueil__votre-prix-avant-vos-coordon-1">{"— Votre prix avant vos coordonnées"}</p>
        <p className="bureauaccueil__devis-en-moins-de-3-minutes-1">{"— Devis en moins de 3 minutes"}</p>
        <div className="bureauaccueil__maquette-avant-apres-1">
          <img className="bureauaccueil__ellipse-1" src={svg450ad58d} alt="" aria-hidden="true" />
          <img className="bureauaccueil__ellipse-2" src={svg450ad58d} alt="" aria-hidden="true" />
          <img className="bureauaccueil__ellipse-3" src={svg450ad58d} alt="" aria-hidden="true" />
          <div className="bureauaccueil__ecran-1">
            <div className="bureauaccueil__avant-1">
              <p className="bureauaccueil__prendre-rendez-vous-1">{"Prendre rendez-vous"}</p>
              <p className="bureauaccueil__choisir-un-creneau-1">{"Choisir un créneau"}</p>
              <div className="bureauaccueil__case-lun-14-1">
                <p className="bureauaccueil__lun-14-1">{"Lun. 14"}</p>
              </div>
              <div className="bureauaccueil__case-mar-15-1">
                <p className="bureauaccueil__mar-15-1">{"Mar. 15"}</p>
              </div>
              <div className="bureauaccueil__case-mer-16-1">
                <p className="bureauaccueil__mer-16-1">{"Mer. 16"}</p>
              </div>
              <div className="bureauaccueil__case-jeu-17-1">
                <p className="bureauaccueil__jeu-17-1">{"Jeu. 17"}</p>
              </div>
              <div className="bureauaccueil__case-09-00-1">
                <p className="bureauaccueil__09-00-1">{"09:00"}</p>
              </div>
              <div className="bureauaccueil__case-10-30-1">
                <p className="bureauaccueil__10-30-1">{"10:30"}</p>
              </div>
              <div className="bureauaccueil__case-14-00-1">
                <p className="bureauaccueil__14-00-1">{"14:00"}</p>
              </div>
              <div className="bureauaccueil__case-16-30-1">
                <p className="bureauaccueil__16-30-1">{"16:30"}</p>
              </div>
              <p className="bureauaccueil__continuer-1">{"continuer"}</p>
            </div>
            <div className="bureauaccueil__apres-loupe-1">
              <div className="bureauaccueil__masque-loupe-1" />
              <div className="bureauaccueil__apres-1">
                <h2 className="bureauaccueil__prendre-rendez-vous-2">{"Prendre rendez-vous"}</h2>
                <p className="bureauaccueil__choisir-un-creneau-2">{"Choisir un créneau"}</p>
                <div className="bureauaccueil__jour-lun-1">
                  <p className="bureauaccueil__lun-14-2"><span style={{color: "var(--neutres-encre)", fontWeight: 400, fontSize: 13}}>{"Lun."}<br />{""}</span><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 18}}>{"14"}</span></p>
                </div>
                <div className="bureauaccueil__jour-mar-1">
                  <p className="bureauaccueil__mar-15-2"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 13}}>{"Mar."}<br />{""}</span><span style={{color: "#ffffff", fontWeight: 600, fontSize: 18}}>{"15"}</span></p>
                </div>
                <div className="bureauaccueil__jour-mer-1">
                  <p className="bureauaccueil__mer-16-2"><span style={{color: "var(--neutres-encre)", fontWeight: 400, fontSize: 13}}>{"Mer."}<br />{""}</span><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 18}}>{"16"}</span></p>
                </div>
                <div className="bureauaccueil__jour-jeu-1">
                  <p className="bureauaccueil__jeu-17-2"><span style={{color: "var(--neutres-encre)", fontWeight: 400, fontSize: 13}}>{"Jeu."}<br />{""}</span><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 18}}>{"17"}</span></p>
                </div>
                <div className="bureauaccueil__creneau-09-00-1">
                  <p className="bureauaccueil__09-00-2">{"09:00"}</p>
                </div>
                <div className="bureauaccueil__creneau-10-30-1">
                  <p className="bureauaccueil__10-30-2">{"10:30"}</p>
                </div>
                <div className="bureauaccueil__creneau-14-00-1">
                  <p className="bureauaccueil__14-00-2">{"14:00"}</p>
                </div>
                <div className="bureauaccueil__creneau-16-30-1">
                  <p className="bureauaccueil__16-30-2">{"16:30"}</p>
                </div>
                <div className="bureauaccueil__bouton-continuer-1">
                  <p className="bureauaccueil__continuer-2">{"Continuer"}</p>
                </div>
              </div>
            </div>
            <img className="bureauaccueil__anneau-loupe-1" src={svg27edfce5} alt="" aria-hidden="true" />
            <div className="bureauaccueil__etiquette-apres-1">
              <p className="bureauaccueil__apres-2">{"Après"}</p>
            </div>
          </div>
          <div className="bureauaccueil__zone-survol-l1c1-1" />
          <div className="bureauaccueil__zone-survol-l1c2-1" />
          <div className="bureauaccueil__zone-survol-l1c3-1" />
          <div className="bureauaccueil__zone-survol-l1c4-1" />
          <div className="bureauaccueil__zone-survol-l1c5-1" />
          <div className="bureauaccueil__zone-survol-l2c1-1" />
          <div className="bureauaccueil__zone-survol-l2c2-1" />
          <div className="bureauaccueil__zone-survol-l2c3-1" />
          <div className="bureauaccueil__zone-survol-l2c4-1" />
          <div className="bureauaccueil__zone-survol-l2c5-1" />
          <div className="bureauaccueil__zone-survol-l3c1-1" />
          <div className="bureauaccueil__zone-survol-l3c2-1" />
          <div className="bureauaccueil__zone-survol-l3c3-1" />
          <div className="bureauaccueil__zone-survol-l3c4-1" />
          <div className="bureauaccueil__zone-survol-l3c5-1" />
          <div className="bureauaccueil__zone-survol-l4c1-1" />
          <div className="bureauaccueil__zone-survol-l4c2-1" />
          <div className="bureauaccueil__zone-survol-l4c3-1" />
          <div className="bureauaccueil__zone-survol-l4c4-1" />
          <div className="bureauaccueil__zone-survol-l4c5-1" />
          <div className="bureauaccueil__zone-survol-l5c1-1" />
          <div className="bureauaccueil__zone-survol-l5c2-1" />
          <div className="bureauaccueil__zone-survol-l5c3-1" />
          <div className="bureauaccueil__zone-survol-l5c4-1" />
          <div className="bureauaccueil__zone-survol-l5c5-1" />
        </div>
        <div className="bureauaccueil__pastille-a-1">
          <p className="bureauaccueil__a-1">{"A"}</p>
        </div>
        <p className="bureauaccueil__avant-3-testeurs-sur-5-sont--1">{"Avant : 3 testeurs sur 5 sont bloqués."}</p>
        <div className="bureauaccueil__pastille-b-1">
          <p className="bureauaccueil__b-1">{"B"}</p>
        </div>
        <p className="bureauaccueil__apres-le-bouton-se-voit-1">{"Après : le bouton se voit."}</p>
        <p className="bureauaccueil__deplacez-la-loupe-1">{"Déplacez la loupe"}</p>
        <div className="bureauaccueil__le-constat-fond-1" />
        <div className="bureauaccueil__cadre-table-1" />
        <div className="bureauaccueil__table-lumineuse-1">
          <div className="bureauaccueil__grille-1">
            <div className="bureauaccueil__v1-1" />
            <div className="bureauaccueil__v2-1" />
            <div className="bureauaccueil__v3-1" />
            <div className="bureauaccueil__v4-1" />
            <div className="bureauaccueil__v5-1" />
            <div className="bureauaccueil__v6-1" />
            <div className="bureauaccueil__v7-1" />
            <div className="bureauaccueil__v8-1" />
            <div className="bureauaccueil__v9-1" />
            <div className="bureauaccueil__v10-1" />
            <div className="bureauaccueil__v11-1" />
            <div className="bureauaccueil__v12-1" />
            <div className="bureauaccueil__v13-1" />
            <div className="bureauaccueil__v14-1" />
            <div className="bureauaccueil__v15-1" />
            <div className="bureauaccueil__v16-1" />
            <div className="bureauaccueil__v17-1" />
            <div className="bureauaccueil__v18-1" />
            <div className="bureauaccueil__v19-1" />
            <div className="bureauaccueil__v20-1" />
            <div className="bureauaccueil__v21-1" />
            <div className="bureauaccueil__v22-1" />
            <div className="bureauaccueil__v23-1" />
            <div className="bureauaccueil__v24-1" />
            <div className="bureauaccueil__v25-1" />
            <div className="bureauaccueil__v26-1" />
            <div className="bureauaccueil__v27-1" />
            <div className="bureauaccueil__v28-1" />
            <div className="bureauaccueil__v29-1" />
            <div className="bureauaccueil__v30-1" />
            <div className="bureauaccueil__v31-1" />
            <div className="bureauaccueil__v32-1" />
            <div className="bureauaccueil__v33-1" />
            <div className="bureauaccueil__v34-1" />
            <div className="bureauaccueil__h1-1" />
            <div className="bureauaccueil__h2-1" />
            <div className="bureauaccueil__h3-1" />
            <div className="bureauaccueil__h4-1" />
            <div className="bureauaccueil__h5-1" />
            <div className="bureauaccueil__h6-1" />
            <div className="bureauaccueil__h7-1" />
            <div className="bureauaccueil__h8-1" />
            <div className="bureauaccueil__h9-1" />
            <div className="bureauaccueil__h10-1" />
            <div className="bureauaccueil__h11-1" />
            <div className="bureauaccueil__h12-1" />
            <div className="bureauaccueil__h13-1" />
            <div className="bureauaccueil__h14-1" />
            <div className="bureauaccueil__h15-1" />
            <div className="bureauaccueil__h16-1" />
            <div className="bureauaccueil__h17-1" />
            <div className="bureauaccueil__h18-1" />
          </div>
          <div className="bureauaccueil__fiche-structure-01-1">
            <p className="bureauaccueil__structure-01-1">{"Structure 01"}</p>
            <img className="bureauaccueil__ecran-griffonne-1" src={svgad6b6f6f} alt="" aria-hidden="true" />
            <img className="bureauaccueil__gommette-1" src={svgc0c4bc85} alt="" aria-hidden="true" />
          </div>
          <img className="bureauaccueil__cercle-au-marqueur-1" src={svga3946a4f} alt="" aria-hidden="true" />
          <div className="bureauaccueil__fiche-structure-02-1">
            <p className="bureauaccueil__structure-02-1">{"Structure 02"}</p>
            <img className="bureauaccueil__ecran-griffonne-2" src={svg8ed83736} alt="" aria-hidden="true" />
            <img className="bureauaccueil__gommette-2" src={svgc342cec6} alt="" aria-hidden="true" />
          </div>
          <img className="bureauaccueil__cercle-au-marqueur-2" src={svg1cc433aa} alt="" aria-hidden="true" />
          <div className="bureauaccueil__fiche-structure-03-1">
            <p className="bureauaccueil__structure-03-1">{"Structure 03"}</p>
            <div className="bureauaccueil__ligne-1" />
            <div className="bureauaccueil__ligne-2" />
            <div className="bureauaccueil__ligne-3" />
            <div className="bureauaccueil__ligne-4" />
            <div className="bureauaccueil__ligne-5" />
            <img className="bureauaccueil__gommette-3" src={svgfed68164} alt="" aria-hidden="true" />
          </div>
          <div className="bureauaccueil__fiche-structure-04-1">
            <p className="bureauaccueil__structure-04-1">{"Structure 04"}</p>
            <img className="bureauaccueil__ecran-griffonne-3" src={svga53fe274} alt="" aria-hidden="true" />
            <img className="bureauaccueil__gommette-4" src={svg2844c2d6} alt="" aria-hidden="true" />
          </div>
          <img className="bureauaccueil__cercle-au-marqueur-3" src={svgd3d83efc} alt="" aria-hidden="true" />
          <div className="bureauaccueil__fiche-structure-05-1">
            <p className="bureauaccueil__structure-05-1">{"Structure 05"}</p>
            <img className="bureauaccueil__ecran-griffonne-4" src={svg0493e1c5} alt="" aria-hidden="true" />
            <img className="bureauaccueil__gommette-5" src={svg5142c611} alt="" aria-hidden="true" />
          </div>
          <img className="bureauaccueil__cercle-au-marqueur-4" src={svg38ae563d} alt="" aria-hidden="true" />
          <div className="bureauaccueil__fiche-structure-06-1">
            <p className="bureauaccueil__structure-06-1">{"Structure 06"}</p>
            <div className="bureauaccueil__ligne-6" />
            <div className="bureauaccueil__ligne-7" />
            <div className="bureauaccueil__ligne-8" />
            <div className="bureauaccueil__ligne-9" />
            <div className="bureauaccueil__ligne-10" />
          </div>
          <div className="bureauaccueil__fiche-structure-07-1">
            <p className="bureauaccueil__structure-07-1">{"Structure 07"}</p>
            <img className="bureauaccueil__ecran-griffonne-5" src={svgd90c464b} alt="" aria-hidden="true" />
            <img className="bureauaccueil__gommette-6" src={svgd90d072f} alt="" aria-hidden="true" />
          </div>
          <img className="bureauaccueil__cercle-au-marqueur-5" src={svg5150f050} alt="" aria-hidden="true" />
          <div className="bureauaccueil__fiche-structure-08-1">
            <p className="bureauaccueil__structure-08-1">{"Structure 08"}</p>
            <div className="bureauaccueil__ligne-11" />
            <div className="bureauaccueil__ligne-12" />
            <div className="bureauaccueil__ligne-13" />
            <div className="bureauaccueil__ligne-14" />
            <div className="bureauaccueil__ligne-15" />
          </div>
          <p className="bureauaccueil__note-5-8-1"><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 22}}>{"5/8"}</span><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 14}}>{" · les développeurs dessinent"}</span></p>
          <p className="bureauaccueil__note-6-8-1"><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 22}}>{"6/8"}</span><span style={{color: "var(--neutres-encre)", fontWeight: 600, fontSize: 14}}>{" · corrigent après la livraison"}</span></p>
          <p className="bureauaccueil__questionnaire-aira-28-octobr-1">{"Questionnaire AIRA, 28 octobre au 5 novembre 2026. Une tendance, pas une statistique."}</p>
          <p className="bureauaccueil__le-constat-8-structures-inte-1">{"Le constat · 8 structures interrogées"}</p>
          <h2 className="bureauaccueil__dans-5-structures-sur-8-ce-s-1">{"Dans 5 structures sur 8, ce sont les développeurs qui "}<Sig>{"dessinent"}</Sig>{" les écrans."}</h2>
          <p className="bureauaccueil__et-6-sur-8-corrigent-des-ecr-1">{"Et 6 sur 8 corrigent des écrans après la livraison. Vos développeurs développent. Nous dessinons les écrans."}</p>
        </div>
        <p className="bureauaccueil__l-exposition-piece-n-01-1">{"L'exposition · pièce n°01"}</p>
        <h2 className="bureauaccueil__des-ecrans-a-juger-sur-piece-1">{"Des écrans à juger sur "}<Sig>{"pièces."}</Sig></h2>
        <p className="bureauaccueil__visiter-l-exposition-6-proje-1">{"Visiter l'exposition · 6 projets →"}</p>
        <div className="bureauaccueil__soulignement-1" />
        <div className="bureauaccueil__cadre-exposition-1">
          <div className="bureauaccueil__passe-partout-1">
            <div className="bureauaccueil__visuel-jang-ia-1">
              <div className="bureauaccueil__visuels-1">
                <div className="bureauaccueil__apercu-projet-jang-ia-1">
                  <img className="bureauaccueil__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
                  <img className="bureauaccueil__ecran-jang-carte-1" src={img376860} alt="Écran jang carte" />
                  <img className="bureauaccueil__ecran-jang-cours-1" src={imgff7442} alt="Écran jang cours" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauaccueil__filet-rose-1" />
        <h2 className="bureauaccueil__jang-ia-1">{"Jàng IA"}</h2>
        <p className="bureauaccueil__2026-application-mobile-figm-1">{"2026 · Application mobile · Figma, Miro, Illustrator"}</p>
        <p className="bureauaccueil__une-application-pour-les-adu-1">{"Une application pour les adultes, de la première leçon à l'espace des formateurs. Le français et le wolof dès le départ."}</p>
        <p className="bureauaccueil__aussi-dans-l-exposition-1">{"Aussi dans l'exposition"}</p>
        <p className="bureauaccueil__02-1">{"02"}</p>
        <h2 className="bureauaccueil__ker-1">{"Kër"}</h2>
        <p className="bureauaccueil__concept-ui-1">{"Concept UI"}</p>
        <div className="bureauaccueil__filet-2" />
        <p className="bureauaccueil__03-1">{"03"}</p>
        <h2 className="bureauaccueil__wer-1">{"Wér"}</h2>
        <p className="bureauaccueil__site-web-1">{"Site web"}</p>
        <div className="bureauaccueil__filet-3" />
        <p className="bureauaccueil__04-1">{"04"}</p>
        <h2 className="bureauaccueil__yoon-1">{"Yoon"}</h2>
        <p className="bureauaccueil__application-mobile-1">{"Application mobile"}</p>
        <div className="bureauaccueil__filet-4" />
        <p className="bureauaccueil__05-1">{"05"}</p>
        <h2 className="bureauaccueil__ndawal-1">{"Ndawal"}</h2>
        <p className="bureauaccueil__site-web-2">{"Site web"}</p>
        <div className="bureauaccueil__filet-5" />
        <p className="bureauaccueil__06-1">{"06"}</p>
        <h2 className="bureauaccueil__natt-1">{"Natt"}</h2>
        <p className="bureauaccueil__application-mobile-2">{"Application mobile"}</p>
        <div className="bureauaccueil__filet-6" />
        <div className="bureauaccueil__preuve-1"><PreuveSociale bureau /></div>
        <div className="bureauaccueil__nos-offres-fond-1" />
        <p className="bureauaccueil__la-carte-prix-fixes-1">{"La carte · prix fixes"}</p>
        <h2 className="bureauaccueil__nos-offres-1">{"Nos "}<Sig>{"offres."}</Sig></h2>
        <p className="bureauaccueil__voyez-votre-prix-avant-de-la-1">{"Voyez votre prix avant de laisser vos coordonnées."}</p>
        <Link className="bureauaccueil__bouton-voir-la-carte-complet-1" to="/offres">
          <span className="bureauaccueil__voir-la-carte-complete-1">{"Voir la carte complète"}</span>
        </Link>
        <div className="bureauaccueil__carte-des-offres-1">
          <h2 className="bureauaccueil__maquettes-de-site-1">{"Maquettes de site"}</h2>
          <p className="bureauaccueil__des-150-000-fcfa-1">{"dès 150 000 FCFA"}</p>
          <img className="bureauaccueil__pointilles-1" src={svg222911d9} alt="" aria-hidden="true" />
          <p className="bureauaccueil__vous-lancez-ou-refaites-un-s-1">{"Vous lancez ou refaites un site · 3 pages simples, ordinateur et mobile"}</p>
          <h2 className="bureauaccueil__maquettes-d-application-1">{"Maquettes d'application"}</h2>
          <p className="bureauaccueil__des-200-000-fcfa-1">{"dès 200 000 FCFA"}</p>
          <img className="bureauaccueil__pointilles-2" src={svgff7dd3df} alt="" aria-hidden="true" />
          <p className="bureauaccueil__vos-developpeurs-attendent-l-1">{"Vos développeurs attendent les écrans · 8 écrans simples sur mobile"}</p>
          <h2 className="bureauaccueil__audit-ux-express-1">{"Audit UX express"}</h2>
          <p className="bureauaccueil__200-000-fcfa-1">{"200 000 FCFA"}</p>
          <img className="bureauaccueil__pointilles-3" src={svg9925904c} alt="" aria-hidden="true" />
          <p className="bureauaccueil__votre-produit-existe-mais-se-1">{"Votre produit existe, mais ses utilisateurs s'y perdent · rapport en 5 jours ouvrés"}</p>
        </div>
        <p className="bureauaccueil__le-chemin-1">{"Le chemin"}</p>
        <h2 className="bureauaccueil__de-votre-idee-a-la-decision-1">{"De votre idée à la "}<Sig>{"décision."}</Sig></h2>
        <img className="bureauaccueil__pointilles-du-chemin-1" src={svgaf532e3b} alt="" aria-hidden="true" />
        <div className="bureauaccueil__objet-1-votre-besoin-1">
          <p className="bureauaccueil__votre-besoin-1">{"Votre besoin"}</p>
          <div className="bureauaccueil__choix-site-1">
            <p className="bureauaccueil__site-1">{"Site"}</p>
          </div>
          <div className="bureauaccueil__choix-application-1">
            <p className="bureauaccueil__application-1">{"Application"}</p>
          </div>
          <div className="bureauaccueil__choix-audit-1">
            <p className="bureauaccueil__audit-1">{"Audit"}</p>
          </div>
          <div className="bureauaccueil__champ-pages-1">
            <p className="bureauaccueil__pages-1">{"Pages"}</p>
            <p className="bureauaccueil__3-1">{"− 3 +"}</p>
          </div>
          <div className="bureauaccueil__bouton-voir-mon-prix-1">
            <p className="bureauaccueil__voir-mon-prix-1">{"Voir mon prix"}</p>
          </div>
        </div>
        <div className="bureauaccueil__objet-2-devis-1">
          <h3 className="bureauaccueil__devis-1">{"Devis"}</h3>
          <p className="bureauaccueil__aira-dakar-1">{"AIRA · Dakar"}</p>
          <div className="bureauaccueil__filet-7" />
          <p className="bureauaccueil__maquettes-de-site-2">{"Maquettes de site"}</p>
          <p className="bureauaccueil__150-000-1">{"150 000"}</p>
          <p className="bureauaccueil__3-pages-simples-1">{"3 pages simples"}</p>
          <p className="bureauaccueil__inclus-1">{"inclus"}</p>
          <p className="bureauaccueil__ordinateur-et-mobile-1">{"Ordinateur et mobile"}</p>
          <p className="bureauaccueil__inclus-2">{"inclus"}</p>
          <img className="bureauaccueil__pointilles-4" src={svg0a6a6571} alt="" aria-hidden="true" />
          <p className="bureauaccueil__total-prix-fixe-1">{"Total · prix fixe"}</p>
          <p className="bureauaccueil__150-000-fcfa-1">{"150 000 FCFA"}</p>
        </div>
        <div className="bureauaccueil__objet-3-session-de-test-1">
          <p className="bureauaccueil__session-de-test-5-utilisateu-1">{"Session de test · 5 utilisateurs"}</p>
          <img className="bureauaccueil__testeur-1-1" src={svg88e8ec3f} alt="" aria-hidden="true" />
          <div className="bureauaccueil__alerte-1">
            <p className="bureauaccueil__x-1">{"!"}</p>
          </div>
          <img className="bureauaccueil__testeur-2-1" src={svg88e8ec3f} alt="" aria-hidden="true" />
          <div className="bureauaccueil__alerte-2">
            <p className="bureauaccueil__x-2">{"!"}</p>
          </div>
          <img className="bureauaccueil__testeur-3-1" src={svg88e8ec3f} alt="" aria-hidden="true" />
          <div className="bureauaccueil__alerte-3">
            <p className="bureauaccueil__x-3">{"!"}</p>
          </div>
          <img className="bureauaccueil__testeur-4-1" src={svg656151bf} alt="" aria-hidden="true" />
          <img className="bureauaccueil__testeur-5-1" src={svg656151bf} alt="" aria-hidden="true" />
          <p className="bureauaccueil__en-option-160-000-fcfa-1">{"En option · 160 000 FCFA"}</p>
          <h3 className="bureauaccueil__3-testeurs-sur-5-sont-bloque-1">{"3 testeurs sur 5 sont bloqués."}</h3>
        </div>
        <div className="bureauaccueil__objet-4-valide-1">
          <div className="bureauaccueil__tampon-1">
            <p className="bureauaccueil__valide-1">{"Validé"}</p>
            <p className="bureauaccueil__prix-ferme-1">{"Prix ferme"}</p>
          </div>
        </div>
        <p className="bureauaccueil__01-1">{"01"}</p>
        <h2 className="bureauaccueil__vous-expliquez-1">{"Vous expliquez"}</h2>
        <p className="bureauaccueil__votre-prix-s-affiche-avant-v-1">{"Votre prix s'affiche avant vos coordonnées."}</p>
        <p className="bureauaccueil__02-2">{"02"}</p>
        <h2 className="bureauaccueil__vous-recevez-un-devis-1">{"Vous recevez un devis"}</h2>
        <p className="bureauaccueil__en-moins-de-3-minutes-a-prix-1">{"En moins de 3 minutes, à prix fixe."}</p>
        <p className="bureauaccueil__03-2">{"03"}</p>
        <h2 className="bureauaccueil__des-utilisateurs-testent-1">{"Des utilisateurs testent"}</h2>
        <p className="bureauaccueil__en-option-des-utilisateurs-m-1">{"En option, des utilisateurs montrent ce qui bloque."}</p>
        <p className="bureauaccueil__04-2">{"04"}</p>
        <h2 className="bureauaccueil__vous-decidez-1">{"Vous décidez"}</h2>
        <p className="bureauaccueil__le-prix-est-ferme-quand-vous-1">{"Le prix est ferme quand vous validez."}</p>
        <div className="bureauaccueil__pied-de-page-1">
          <img className="bureauaccueil__vague-pied-1" src={svg353bcd4b} alt="" aria-hidden="true" />
        </div>
        <h2 className="bureauaccueil__titre-pied-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 120}}>{"Parlons de"}<br />{"votre "}</span><span style={{color: "var(--marque-rose)", fontWeight: 400, fontSize: 120}}><Sig>{"projet."}</Sig></span></h2>
        <Link className="bureauaccueil__bouton-demarrer-mon-projet-3" to="/devis">
          <span className="bureauaccueil__demarrer-mon-projet-3">{"Démarrer mon projet"}</span>
        </Link>
        <div className="bureauaccueil__bouton-ecrire-sur-whatsapp-1">
          <p className="bureauaccueil__ecrire-sur-whatsapp-1">{"Écrire sur WhatsApp"}</p>
        </div>
        <div className="bureauaccueil__filet-8" />
        <Link className="bureauaccueil__aira-2" to="/">{"AIRA"}</Link>
        <p className="bureauaccueil__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
        <div className="bureauaccueil__menu-pied-1">
          <Link className="bureauaccueil__offres-2" to="/offres">{"Offres"}</Link>
          <Link className="bureauaccueil__travaux-2" to="/travaux">{"Travaux"}</Link>
          <Link className="bureauaccueil__a-propos-2" to="/a-propos">{"À propos"}</Link>
        </div>
      </div>
    </Bureau>
  )
}
