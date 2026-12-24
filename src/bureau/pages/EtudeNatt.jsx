import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import Sig from '../../signature/Sig.jsx'
import img1674f3 from '../../assets/img/1674f3053d.webp'
import img19bfd5 from '../../assets/img/19bfd5481f.webp'
import img27efb4 from '../../assets/img/27efb4bfa9.webp'
import img376860 from '../../assets/img/3768609ee9.webp'
import imge1ec4a from '../../assets/img/e1ec4af1f9.webp'
import imgff7442 from '../../assets/img/ff7442b3f1.webp'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg353bcd4b from '../../assets/svg/vague-pied-353bcd4b.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg77773b56 from '../../assets/svg/perforations-77773b56.svg'
import svga826525a from '../../assets/svg/grille-a826525a.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svgdd965f5a from '../../assets/svg/grille-dd965f5a.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './EtudeNatt.css'

export default function BureauEtudeNatt() {
  return (
    <Bureau hauteur={4945}>
      <div className="bureauetudenatt__racine">
        <div className="bureauetudenatt__en-tete-1">
          <Link className="bureauetudenatt__icone-aira-1" to="/">
            <div className="bureauetudenatt__group-1">
              <img className="bureauetudenatt__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
              <div className="bureauetudenatt__group-2">
                <img className="bureauetudenatt__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                <img className="bureauetudenatt__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
              </div>
            </div>
          </Link>
          <Link className="bureauetudenatt__aira-1" to="/">{"AIRA"}</Link>
          <Link className="bureauetudenatt__bouton-demarrer-mon-projet-1" to="/devis">
            <span className="bureauetudenatt__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
          <div className="bureauetudenatt__menu-1">
            <Link className="bureauetudenatt__offres-1" to="/offres">{"Offres"}</Link>
            <Link className="bureauetudenatt__travaux-1" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauetudenatt__a-propos-1" to="/a-propos">{"À propos"}</Link>
            <Link className="bureauetudenatt__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
        </div>
        <div className="bureauetudenatt__section-1-1">
          <p className="bureauetudenatt__travaux-natt-1"><span style={{color: "#ffffff", fontWeight: 500, fontSize: 12}}>{"← TRAVAUX"}</span><span style={{color: "#8f8698", fontWeight: 500, fontSize: 12}}>{" / "}</span><span style={{color: "#ffffff", fontWeight: 500, fontSize: 12}}>{"NATT"}</span></p>
          <p className="bureauetudenatt__etude-de-cas-n-06-applicatio-1">{"ÉTUDE DE CAS · N°06 · APPLICATION MOBILE · 2026"}</p>
          <h2 className="bureauetudenatt__natt-1"><Sig encre>{"Natt"}</Sig></h2>
          <p className="bureauetudenatt__une-application-de-tontine-d-1">{"Une application de tontine, de la création du groupe au suivi des cotisations."}</p>
        </div>
        <div className="bureauetudenatt__section-2-1">
          <div className="bureauetudenatt__table-lumineuse-1">
            <img className="bureauetudenatt__grille-1" src={svgdd965f5a} alt="" aria-hidden="true" />
            <div className="bureauetudenatt__tirage-1">
              <div className="bureauetudenatt__scotch-1" />
              <div className="bureauetudenatt__visuel-natt-1">
                <div className="bureauetudenatt__visuels-1">
                  <div className="bureauetudenatt__apercu-projet-natt-1">
                    <img className="bureauetudenatt__ecran-natt1-1" src={imge1ec4a} alt="Écran natt1" />
                    <img className="bureauetudenatt__ecran-natt2-1" src={img1674f3} alt="Écran natt2" />
                  </div>
                </div>
              </div>
            </div>
            <div className="bureauetudenatt__cadre-1">
              <p className="bureauetudenatt__mon-groupe-et-nouveau-groupe-1">{"Mon groupe"}<br />{"et nouveau groupe."}</p>
            </div>
            <div className="bureauetudenatt__feuille-1">
              <div className="bureauetudenatt__scotch-2" />
              <p className="bureauetudenatt__la-fiche-n-06-1">{"LA FICHE · N°06"}</p>
              <h2 className="bureauetudenatt__natt-2">{"Natt"}</h2>
              <div className="bureauetudenatt__cadre-2">
                <p className="bureauetudenatt__type-1">{"TYPE"}</p>
                <p className="bureauetudenatt__application-mobile-1">{"Application mobile"}</p>
              </div>
              <div className="bureauetudenatt__cadre-3">
                <p className="bureauetudenatt__role-1">{"RÔLE"}</p>
                <p className="bureauetudenatt__ui-designer-1">{"UI designer"}</p>
              </div>
              <div className="bureauetudenatt__cadre-4">
                <p className="bureauetudenatt__annee-1">{"ANNÉE"}</p>
                <p className="bureauetudenatt__2026-1">{"2026"}</p>
              </div>
              <div className="bureauetudenatt__cadre-5">
                <p className="bureauetudenatt__outils-1">{"OUTILS"}</p>
                <p className="bureauetudenatt__figma-1">{"Figma"}</p>
              </div>
            </div>
            <div className="bureauetudenatt__feuille-2">
              <div className="bureauetudenatt__scotch-3" />
              <h2 className="bureauetudenatt__un-projet-similaire-1">{"Un projet similaire ?"}</h2>
              <div className="bureauetudenatt__cadre-6">
                <p className="bureauetudenatt__demander-un-devis-1">{"Demander un devis"}</p>
              </div>
              <div className="bureauetudenatt__cadre-7">
                <p className="bureauetudenatt__discuter-sur-whatsapp-1">{"Discuter sur WhatsApp"}</p>
              </div>
            </div>
            <div className="bureauetudenatt__cadre-8" />
            <div className="bureauetudenatt__cadre-9" />
          </div>
        </div>
        <div className="bureauetudenatt__section-3-1">
          <p className="bureauetudenatt__le-projet-en-chiffres-1">{"LE PROJET EN CHIFFRES"}</p>
          <div className="bureauetudenatt__cadre-10">
            <h2 className="bureauetudenatt__2-1">{"2"}</h2>
            <p className="bureauetudenatt__ecrans-principaux-mon-groupe-1">{"écrans principaux : mon groupe, nouveau groupe"}</p>
          </div>
          <div className="bureauetudenatt__cadre-11">
            <h2 className="bureauetudenatt__250-000-1">{"250 000"}</h2>
            <p className="bureauetudenatt__fcfa-le-montant-du-groupe-af-1">{"FCFA : le montant du groupe, affiché en premier"}</p>
          </div>
          <div className="bureauetudenatt__cadre-12">
            <h2 className="bureauetudenatt__25-000-1">{"25 000"}</h2>
            <p className="bureauetudenatt__fcfa-par-personne-choisi-a-l-1">{"FCFA par personne, choisi à la création"}</p>
          </div>
        </div>
        <div className="bureauetudenatt__section-4-1">
          <div className="bureauetudenatt__table-lumineuse-2">
            <img className="bureauetudenatt__grille-2" src={svga826525a} alt="" aria-hidden="true" />
            <div className="bureauetudenatt__feuille-3">
              <div className="bureauetudenatt__scotch-4" />
              <p className="bureauetudenatt__contexte-1">{"CONTEXTE"}</p>
              <h2 className="bureauetudenatt__beaucoup-de-tontines-se-gere-1">{"Beaucoup de tontines se gèrent encore avec un cahier ou un groupe de discussion : qui a cotisé, quand, combien ?"}</h2>
            </div>
            <div className="bureauetudenatt__feuille-4">
              <p className="bureauetudenatt__le-besoin-1">{"LE BESOIN"}</p>
              <p className="bureauetudenatt__creer-un-groupe-suivre-les-c-1">{"Créer un groupe, suivre les cotisations de chacun et savoir à qui revient le tour."}</p>
            </div>
            <div className="bureauetudenatt__feuille-5">
              <p className="bureauetudenatt__pourquoi-ce-projet-1">{"POURQUOI CE PROJET"}</p>
              <p className="bureauetudenatt__la-confiance-d-un-groupe-rep-1">{"La confiance d’un groupe repose sur la transparence : l’écran doit montrer l’état des cotisations d’un coup d’œil."}</p>
            </div>
            <div className="bureauetudenatt__feuille-6">
              <div className="bureauetudenatt__scotch-5" />
              <div className="bureauetudenatt__cadre-13">
                <h2 className="bureauetudenatt__m-1">{"M"}</h2>
              </div>
              <p className="bureauetudenatt__pour-qui-mariama-1">{"POUR QUI · MARIAMA"}</p>
              <p className="bureauetudenatt__mariama-est-tresoriere-d-une-1">{"Mariama est trésorière d’une tontine de quartier. Elle note tout dans un cahier."}</p>
              <h2 className="bureauetudenatt__je-veux-que-chacun-voie-ou-o-1">{"« Je veux que chacun voie où on en est. »"}</h2>
            </div>
            <div className="bureauetudenatt__cadre-14">
              <div className="bureauetudenatt__cadre-15">
                <img className="bureauetudenatt__perforations-1" src={svg77773b56} alt="" aria-hidden="true" />
                <h2 className="bureauetudenatt__la-demarche-1">{"La démarche."}</h2>
                <div className="bureauetudenatt__cadre-16">
                  <p className="bureauetudenatt__01-1">{"01"}</p>
                  <h3 className="bureauetudenatt__parcours-creer-un-groupe-inv-1">{"Parcours : créer un groupe, inviter, cotiser"}</h3>
                </div>
                <div className="bureauetudenatt__cadre-17">
                  <p className="bureauetudenatt__02-1">{"02"}</p>
                  <h3 className="bureauetudenatt__ecran-mon-groupe-et-suivi-de-1">{"Écran « Mon groupe » et suivi des cotisations"}</h3>
                </div>
                <div className="bureauetudenatt__cadre-18">
                  <p className="bureauetudenatt__03-1">{"03"}</p>
                  <h3 className="bureauetudenatt__ecran-nouveau-groupe-1">{"Écran « Nouveau groupe »"}</h3>
                </div>
                <div className="bureauetudenatt__cadre-19">
                  <p className="bureauetudenatt__04-1">{"04"}</p>
                  <h3 className="bureauetudenatt__composants-et-couleurs-1">{"Composants et couleurs"}</h3>
                </div>
                <img className="bureauetudenatt__perforations-2" src={svg77773b56} alt="" aria-hidden="true" />
              </div>
            </div>
            <h2 className="bureauetudenatt__trois-choix-qui-font-le-proj-1">{"Trois "}<Sig>{"choix"}</Sig>{" qui font le projet."}</h2>
            <div className="bureauetudenatt__feuille-7">
              <div className="bureauetudenatt__scotch-6" />
              <h2 className="bureauetudenatt__01-2">{"01"}</h2>
              <h2 className="bureauetudenatt__le-montant-du-groupe-en-prem-1">{"Le montant du groupe en premier"}</h2>
              <p className="bureauetudenatt__le-chiffre-qui-compte-est-le-1">{"Le chiffre qui compte est le premier que l’on voit."}</p>
            </div>
            <div className="bureauetudenatt__feuille-8">
              <div className="bureauetudenatt__scotch-7" />
              <h2 className="bureauetudenatt__02-2">{"02"}</h2>
              <h2 className="bureauetudenatt__qui-a-cotise-d-un-coup-d-il-1">{"Qui a cotisé, d’un coup d’œil"}</h2>
              <p className="bureauetudenatt__un-repere-visuel-par-membre--1">{"Un repère visuel par membre, sans lire de tableau."}</p>
            </div>
            <div className="bureauetudenatt__feuille-9">
              <div className="bureauetudenatt__scotch-8" />
              <h2 className="bureauetudenatt__03-2">{"03"}</h2>
              <h2 className="bureauetudenatt__creer-un-groupe-en-peu-d-eta-1">{"Créer un groupe en peu d’étapes"}</h2>
              <p className="bureauetudenatt__le-formulaire-ne-demande-que-1">{"Le formulaire ne demande que l’essentiel."}</p>
            </div>
            <div className="bureauetudenatt__feuille-10">
              <div className="bureauetudenatt__scotch-9" />
              <h2 className="bureauetudenatt__livrables-1">{"Livrables"}</h2>
              <p className="bureauetudenatt__aira-natt-1">{"AIRA · NATT"}</p>
              <div className="bureauetudenatt__cadre-20">
                <p className="bureauetudenatt__ecrans-mobiles-1"><span style={{color: "#d81e5b", fontWeight: 700, fontSize: 16}}>{"✓  "}</span><span style={{color: "#1c1220", fontWeight: 400, fontSize: 16}}>{"Écrans mobiles"}</span></p>
              </div>
              <div className="bureauetudenatt__cadre-21">
                <p className="bureauetudenatt__composants-et-couleurs-2"><span style={{color: "#d81e5b", fontWeight: 700, fontSize: 16}}>{"✓  "}</span><span style={{color: "#1c1220", fontWeight: 400, fontSize: 16}}>{"Composants et couleurs"}</span></p>
              </div>
              <div className="bureauetudenatt__cadre-22">
                <p className="bureauetudenatt__prototype-figma-1"><span style={{color: "#d81e5b", fontWeight: 700, fontSize: 16}}>{"✓  "}</span><span style={{color: "#1c1220", fontWeight: 400, fontSize: 16}}>{"Prototype Figma"}</span></p>
              </div>
            </div>
          </div>
        </div>
        <div className="bureauetudenatt__section-5-1">
          <div className="bureauetudenatt__cadre-23">
            <div className="bureauetudenatt__cadre-24">
              <div className="bureauetudenatt__visuel-ndawal-1">
                <div className="bureauetudenatt__visuels-2">
                  <div className="bureauetudenatt__apercu-projet-ndawal-1">
                    <img className="bureauetudenatt__ecran-ndawald-1" src={img19bfd5} alt="Écran ndawalD" />
                  </div>
                </div>
              </div>
            </div>
            <p className="bureauetudenatt__projet-precedent-1">{"PROJET PRÉCÉDENT"}</p>
            <h2 className="bureauetudenatt__ndawal-site-web-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 26}}>{"Ndawal "}</span><span style={{color: "#f49bb8", fontWeight: 500, fontSize: 11, fontFamily: "'Chakra Petch'"}}>{"· SITE WEB"}</span></h2>
          </div>
          <div className="bureauetudenatt__cadre-25">
            <div className="bureauetudenatt__cadre-26">
              <div className="bureauetudenatt__visuel-jang-1">
                <div className="bureauetudenatt__visuels-3">
                  <div className="bureauetudenatt__apercu-projet-jang-ia-1">
                    <img className="bureauetudenatt__ecran-jang-parler-1" src={img27efb4} alt="Écran jang parler" />
                    <img className="bureauetudenatt__ecran-jang-carte-1" src={img376860} alt="Écran jang carte" />
                    <img className="bureauetudenatt__ecran-jang-cours-1" src={imgff7442} alt="Écran jang cours" />
                  </div>
                </div>
              </div>
            </div>
            <p className="bureauetudenatt__projet-suivant-1">{"PROJET SUIVANT"}</p>
            <h2 className="bureauetudenatt__jang-ia-application-mobile-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 26}}>{"Jàng IA "}</span><span style={{color: "#f49bb8", fontWeight: 500, fontSize: 11, fontFamily: "'Chakra Petch'"}}>{"· APPLICATION MOBILE"}</span></h2>
          </div>
        </div>
        <div className="bureauetudenatt__pied-de-page-1">
          <h2 className="bureauetudenatt__titre-pied-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 56}}>{"Parlons de"}<br />{"votre "}</span><span style={{color: "var(--marque-rose)", fontWeight: 400, fontSize: 56}}><Sig>{"projet."}</Sig></span></h2>
          <Link className="bureauetudenatt__bouton-demarrer-mon-projet-2" to="/devis">
            <span className="bureauetudenatt__demarrer-mon-projet-2">{"Démarrer mon projet"}</span>
          </Link>
          <div className="bureauetudenatt__bouton-ecrire-sur-whatsapp-1">
            <p className="bureauetudenatt__ecrire-sur-whatsapp-1">{"Écrire sur WhatsApp"}</p>
          </div>
          <div className="bureauetudenatt__filet-1" />
          <Link className="bureauetudenatt__aira-2" to="/">{"AIRA"}</Link>
          <p className="bureauetudenatt__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
          <div className="bureauetudenatt__menu-pied-1">
            <Link className="bureauetudenatt__offres-2" to="/offres">{"Offres"}</Link>
            <Link className="bureauetudenatt__travaux-2" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauetudenatt__a-propos-2" to="/a-propos">{"À propos"}</Link>
          </div>
        </div>
        <img className="bureauetudenatt__vague-pied-1" src={svg353bcd4b} alt="" aria-hidden="true" />
      </div>
    </Bureau>
  )
}
