import { Link } from 'react-router-dom'
import Bureau from '../Bureau.jsx'
import Sig from '../../signature/Sig.jsx'
import LogoGrand from '../../logo/LogoGrand.jsx'
import imga49811 from '../../assets/img/a49811b113.jpg'
import svg03394717 from '../../assets/svg/grille-03394717.svg'
import svg156d37df from '../../assets/svg/vector-156d37df.svg'
import svg353bcd4b from '../../assets/svg/vague-pied-353bcd4b.svg'
import svg3b7f03b0 from '../../assets/svg/vector-3b7f03b0.svg'
import svg5b6a63db from '../../assets/svg/trace-5b6a63db.svg'
import svg5c8f0be8 from '../../assets/svg/vector-5c8f0be8.svg'
import svg650c980f from '../../assets/svg/vector-650c980f.svg'
import svg6682ec50 from '../../assets/svg/vector-6682ec50.svg'
import svg6f46ea9b from '../../assets/svg/vector-6f46ea9b.svg'
import svg830fa40c from '../../assets/svg/grille-830fa40c.svg'
import svg88c5657c from '../../assets/svg/trace-88c5657c.svg'
import svga5b974b6 from '../../assets/svg/trace-a5b974b6.svg'
import svgc36af558 from '../../assets/svg/vector-c36af558.svg'
import svgcfeb530e from '../../assets/svg/vector-cfeb530e.svg'
import svgd7ddd0a4 from '../../assets/svg/grille-d7ddd0a4.svg'
import svge3e59cd4 from '../../assets/svg/trace-e3e59cd4.svg'
import svge64e3486 from '../../assets/svg/vector-e64e3486.svg'
import './APropos.css'

export default function BureauAPropos() {
  return (
    <Bureau hauteur={8804}>
      <div className="bureauapropos__racine">
        <div className="bureauapropos__en-tete-1">
          <Link className="bureauapropos__icone-aira-1" to="/">
            <div className="bureauapropos__group-1">
              <img className="bureauapropos__vector-1" src={svg5c8f0be8} alt="" aria-hidden="true" />
              <div className="bureauapropos__group-2">
                <img className="bureauapropos__vector-2" src={svgc36af558} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-3" src={svgcfeb530e} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-4" src={svge64e3486} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-5" src={svg650c980f} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-6" src={svg6682ec50} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-7" src={svg6f46ea9b} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-8" src={svg3b7f03b0} alt="" aria-hidden="true" />
                <img className="bureauapropos__vector-9" src={svg156d37df} alt="" aria-hidden="true" />
              </div>
            </div>
          </Link>
          <Link className="bureauapropos__aira-1" to="/">{"AIRA"}</Link>
          <div className="bureauapropos__menu-1">
            <Link className="bureauapropos__offres-1" to="/offres">{"Offres"}</Link>
            <Link className="bureauapropos__travaux-1" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauapropos__a-propos-1" to="/a-propos">{"À propos"}</Link>
            <Link className="bureauapropos__mon-espace-1" to="/connexion">{"Mon espace"}</Link>
          </div>
          <Link className="bureauapropos__bouton-demarrer-mon-projet-1" to="/devis">
            <span className="bureauapropos__demarrer-mon-projet-1">{"Démarrer mon projet"}</span>
          </Link>
        </div>
        <div className="bureauapropos__section-1-1">
          <p className="bureauapropos__a-propos-2">{"À PROPOS"}</p>
          <h2 className="bureauapropos__nous-sommes-aira-1">{"Nous sommes "}<Sig>{"AIRA."}</Sig></h2>
          <p className="bureauapropos__l-equipe-design-externe-des--1">{"L'équipe design externe des agences tech au Sénégal."}</p>
        </div>
        <div className="bureauapropos__section-2-1">
          <div className="bureauapropos__table-lumineuse-1">
            <img className="bureauapropos__grille-1" src={svg830fa40c} alt="" aria-hidden="true" />
            <div className="bureauapropos__cadre-1">
              <div className="bureauapropos__scotch-1" />
              <p className="bureauapropos__notre-mission-1">{"NOTRE MISSION"}</p>
              <h2 className="bureauapropos__que-chaque-ecran-livre-soit--1">{"Que chaque écran livré soit clair pour celui qui l'utilise."}</h2>
              <img className="bureauapropos__trace-1" src={svg5b6a63db} alt="" aria-hidden="true" />
            </div>
            <div className="bureauapropos__cadre-2">
              <div className="bureauapropos__scotch-2" />
              <p className="bureauapropos__vos-developpeurs-developpent-1">{"Vos développeurs développent. Nous dessinons les écrans de vos sites et de vos applications, à la demande et à prix fixe."}</p>
            </div>
            <div className="bureauapropos__cadre-3">
              <div className="bureauapropos__scotch-3" />
              <LogoGrand className="bureauapropos__cadre-4" />
            </div>
            <p className="bureauapropos__notre-histoire-1">{"NOTRE HISTOIRE"}</p>
            <h2 className="bureauapropos__pourquoi-nous-existons-1">{"Pourquoi nous "}<br /><Sig>{"existons."}</Sig></h2>
            <div className="bureauapropos__cadre-5">
              <div className="bureauapropos__scotch-4" />
              <p className="bureauapropos__dans-beaucoup-d-agences-tech-1">{"Dans beaucoup d'agences tech du Sénégal, personne n'est chargé de dessiner les écrans. Alors ce sont les développeurs qui s'en occupent, entre deux tâches, et les écrans se corrigent après la livraison."}</p>
              <p className="bureauapropos__nous-avons-interroge-8-struc-1">{"Nous avons interrogé 8 structures. Dans 5, les développeurs dessinent les écrans. Dans 6, on corrige des écrans une fois le produit livré."}</p>
              <p className="bureauapropos__aira-est-nee-de-ce-constat-u-1">{"AIRA est née de ce constat : une équipe design que vous appelez quand vous en avez besoin, avec un prix que vous connaissez avant de nous écrire."}</p>
            </div>
            <h2 className="bureauapropos__ce-qui-nous-guide-1">{"Ce qui nous guide."}</h2>
            <img className="bureauapropos__trace-2" src={svga5b974b6} alt="" aria-hidden="true" />
            <div className="bureauapropos__cadre-6">
              <div className="bureauapropos__cadre-7">
                <p className="bureauapropos__1-1">{"1"}</p>
              </div>
              <h2 className="bureauapropos__la-clarte-d-abord-1">{"La clarté d'abord"}</h2>
              <p className="bureauapropos__un-ecran-doit-se-comprendre--1">{"Un écran doit se comprendre sans explication."}</p>
            </div>
            <div className="bureauapropos__cadre-8">
              <div className="bureauapropos__cadre-9">
                <p className="bureauapropos__2-1">{"2"}</p>
              </div>
              <h2 className="bureauapropos__le-test-quand-il-compte-1">{"Le test quand il compte"}</h2>
              <p className="bureauapropos__en-option-des-utilisateurs-m-1">{"En option, des utilisateurs montrent ce qui bloque."}</p>
            </div>
            <div className="bureauapropos__cadre-10">
              <div className="bureauapropos__cadre-11">
                <p className="bureauapropos__3-1">{"3"}</p>
              </div>
              <h2 className="bureauapropos__aucune-surprise-sur-le-prix-1">{"Aucune surprise sur le prix"}</h2>
              <p className="bureauapropos__il-est-ferme-quand-vous-vali-1">{"Il est ferme quand vous validez. Un écran ajouté a son propre devis."}</p>
            </div>
            <div className="bureauapropos__cadre-12">
              <div className="bureauapropos__cadre-13">
                <p className="bureauapropos__4-1">{"4"}</p>
              </div>
              <h2 className="bureauapropos__des-ecrans-prets-a-developpe-1">{"Des écrans prêts à développer"}</h2>
              <p className="bureauapropos__prototype-cliquable-fichier--1">{"Prototype cliquable, fichier Figma source et guide pour vos développeurs : ils n'ont rien à deviner."}</p>
            </div>
            <div className="bureauapropos__cadre-14">
              <div className="bureauapropos__cadre-15">
                <p className="bureauapropos__5-1">{"5"}</p>
              </div>
              <h2 className="bureauapropos__un-tour-de-retours-compris-1">{"Un tour de retours compris"}</h2>
              <p className="bureauapropos__apres-la-livraison-vous-nous-1">{"Après la livraison, vous nous dites ce qui ne va pas. Nos erreurs sont toujours corrigées gratuitement."}</p>
            </div>
            <div className="bureauapropos__cadre-16">
              <div className="bureauapropos__cadre-17">
                <p className="bureauapropos__6-1">{"6"}</p>
              </div>
              <h2 className="bureauapropos__pense-pour-ici-1">{"Pensé pour ici"}</h2>
              <p className="bureauapropos__le-francais-et-le-wolof-des--1">{"Le français et le wolof dès le départ, les usages d'ici avant les modèles d'ailleurs."}</p>
            </div>
          </div>
        </div>
        <div className="bureauapropos__section-3-1">
          <p className="bureauapropos__pourquoi-aira-1">{"POURQUOI AIRA."}</p>
          <h2 className="bureauapropos__derriere-chaque-ecran-il-y-a-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 56}}>{"Derrière chaque écran, il y a quelqu'un qui s'en sert. Au Sénégal, ils sont "}</span><span style={{color: "#d81e5b", fontWeight: 400, fontSize: 56}}>{"12,1 millions"}</span><span style={{color: "#ffffff", fontWeight: 400, fontSize: 56}}>{" à être en ligne."}</span></h2>
          <p className="bureauapropos__quand-un-ecran-est-mal-pense-1">{"Quand un écran est mal pensé, ce n'est pas le développeur qui renonce, c'est celui qui l'utilise. Nous voulons que les agences puissent confier cette partie à des gens dont c'est le métier."}</p>
          <div className="bureauapropos__cadre-18">
            <h2 className="bureauapropos__8-1">{"8"}</h2>
            <p className="bureauapropos__structures-interrogees-1">{"structures interrogées"}</p>
            <div className="bureauapropos__cadre-19">
              <h2 className="bureauapropos__5-2">{"5"}</h2>
              <p className="bureauapropos__ou-les-developpeurs-dessinen-1">{"où les développeurs dessinent les écrans"}</p>
            </div>
            <div className="bureauapropos__cadre-20">
              <h2 className="bureauapropos__6-2">{"6"}</h2>
              <p className="bureauapropos__qui-corrigent-des-ecrans-apr-1">{"qui corrigent des écrans après la livraison"}</p>
            </div>
          </div>
          <div className="bureauapropos__cadre-21">
            <h2 className="bureauapropos__3-2">{"3"}</h2>
            <p className="bureauapropos__minutes-pour-recevoir-votre--1">{"minutes pour recevoir votre devis"}</p>
            <div className="bureauapropos__cadre-22">
              <h2 className="bureauapropos__5-3">{"5"}</h2>
              <p className="bureauapropos__jours-ouvres-pour-un-audit-u-1">{"jours ouvrés pour un audit UX express"}</p>
            </div>
            <div className="bureauapropos__cadre-23">
              <h2 className="bureauapropos__1-2">{"1"}</h2>
              <p className="bureauapropos__tour-de-retours-compris-corr-1">{"tour de retours compris, corrigé gratuitement"}</p>
            </div>
          </div>
          <div className="bureauapropos__cadre-24">
            <p className="bureauapropos__sans-designer-1">{"SANS DESIGNER"}</p>
            <p className="bureauapropos__les-developpeurs-dessinent-l-1">{"Les développeurs dessinent les écrans entre deux tâches."}</p>
            <p className="bureauapropos__on-decouvre-ce-qui-bloque-un-1">{"On découvre ce qui bloque une fois le produit livré."}</p>
            <p className="bureauapropos__chaque-correction-coute-du-t-1">{"Chaque correction coûte du temps de développement."}</p>
            <p className="bureauapropos__personne-ne-sait-a-l-avance--1">{"Personne ne sait à l'avance ce que le design va coûter."}</p>
          </div>
          <div className="bureauapropos__cadre-25">
            <p className="bureauapropos__avec-aira-1">{"AVEC AIRA"}</p>
            <p className="bureauapropos__un-designer-dessine-vos-ecra-1">{"Un designer dessine vos écrans pendant que vos développeurs développent."}</p>
            <p className="bureauapropos__vos-utilisateurs-peuvent-tes-1">{"Vos utilisateurs peuvent tester avant que vous développiez."}</p>
            <p className="bureauapropos__vous-recevez-un-prototype-un-1">{"Vous recevez un prototype, un fichier Figma source et un guide."}</p>
            <p className="bureauapropos__vous-voyez-votre-prix-avant--1">{"Vous voyez votre prix avant de nous écrire, et il ne bouge plus."}</p>
          </div>
          <p className="bureauapropos__questionnaire-aira-28-octobr-1">{"Questionnaire AIRA, 28 octobre au 5 novembre 2026, une tendance seulement. DataReportal, Digital 2027 : Sénégal."}</p>
        </div>
        <div className="bureauapropos__section-4-1">
          <div className="bureauapropos__table-lumineuse-2">
            <img className="bureauapropos__grille-2" src={svg03394717} alt="" aria-hidden="true" />
            <h2 className="bureauapropos__comment-nous-travaillons-1">{"Comment nous travaillons."}</h2>
            <img className="bureauapropos__trace-3" src={svge3e59cd4} alt="" aria-hidden="true" />
            <div className="bureauapropos__cadre-26">
              <div className="bureauapropos__scotch-5" />
              <h2 className="bureauapropos__01-1">{"01"}</h2>
              <h2 className="bureauapropos__vous-nous-dites-ce-qu-il-vou-1">{"Vous nous dites ce qu'il vous faut"}</h2>
              <p className="bureauapropos__un-site-une-application-ou-u-1">{"Un site, une application ou un audit. Vous choisissez, et votre prix s'affiche tout de suite, avant même de nous laisser vos coordonnées."}</p>
            </div>
            <div className="bureauapropos__cadre-27">
              <div className="bureauapropos__scotch-6" />
              <h2 className="bureauapropos__02-1">{"02"}</h2>
              <h2 className="bureauapropos__vous-recevez-votre-devis-1">{"Vous recevez votre devis"}</h2>
              <p className="bureauapropos__en-moins-de-3-minutes-a-prix-1">{"En moins de 3 minutes, à prix fixe. Pas de rendez-vous à caler pour savoir combien ça coûte."}</p>
            </div>
            <div className="bureauapropos__cadre-28">
              <div className="bureauapropos__scotch-7" />
              <h2 className="bureauapropos__03-1">{"03"}</h2>
              <h2 className="bureauapropos__des-utilisateurs-essaient-1">{"Des utilisateurs essaient"}</h2>
              <p className="bureauapropos__si-vous-le-souhaitez-5-vraie-1">{"Si vous le souhaitez, 5 vraies personnes testent vos écrans et nous montrent là où elles bloquent. 160 000 FCFA."}</p>
            </div>
            <div className="bureauapropos__cadre-29">
              <div className="bureauapropos__scotch-8" />
              <h2 className="bureauapropos__04-1">{"04"}</h2>
              <h2 className="bureauapropos__vous-decidez-1">{"Vous décidez"}</h2>
              <p className="bureauapropos__le-prix-devient-ferme-quand--1">{"Le prix devient ferme quand vous validez. Un écran en plus ? Il a son propre devis : vous savez toujours ce que vous payez."}</p>
            </div>
            <div className="bureauapropos__cadre-30">
              <div className="bureauapropos__scotch-9" />
              <p className="bureauapropos__servi-avec-chaque-formule-de-1">{"SERVI AVEC CHAQUE FORMULE DE MAQUETTES"}</p>
              <p className="bureauapropos__un-prototype-cliquable-1">{"Un prototype cliquable"}</p>
              <p className="bureauapropos__x-1">{"✓"}</p>
              <p className="bureauapropos__le-fichier-figma-source-1">{"Le fichier Figma source"}</p>
              <p className="bureauapropos__x-2">{"✓"}</p>
              <p className="bureauapropos__un-guide-pour-les-developpeu-1">{"Un guide pour les développeurs"}</p>
              <p className="bureauapropos__x-3">{"✓"}</p>
              <p className="bureauapropos__un-tour-de-retours-1">{"Un tour de retours"}</p>
              <p className="bureauapropos__x-4">{"✓"}</p>
              <p className="bureauapropos__une-charte-de-base-1">{"Votre charte appliquée"}</p>
              <p className="bureauapropos__x-5">{"✓"}</p>
            </div>
            <h2 className="bureauapropos__vous-recevez-des-ecrans-pret-1"><span style={{color: "#1c1220", fontWeight: 400, fontSize: 54}}>{"Vous recevez des écrans "}</span><span style={{color: "#d81e5b", fontWeight: 400, fontSize: 54}}>{"prêts à développer"}</span><span style={{color: "#1c1220", fontWeight: 400, fontSize: 54}}>{", pas une image à deviner."}</span></h2>
            <p className="bureauapropos__nous-travaillons-dans-figma--1">{"Nous travaillons dans Figma pour les maquettes et les prototypes, dans Miro pour réfléchir ensemble, et dans Illustrator pour les illustrations."}</p>
          </div>
        </div>
        <div className="bureauapropos__section-6-1">
          <div className="bureauapropos__table-lumineuse-3">
            <img className="bureauapropos__grille-3" src={svgd7ddd0a4} alt="" aria-hidden="true" />
            <h2 className="bureauapropos__qui-est-derriere-aira-1">{"Qui est derrière AIRA."}</h2>
            <img className="bureauapropos__trace-4" src={svg88c5657c} alt="" aria-hidden="true" />
            <div className="bureauapropos__cadre-36">
              <div className="bureauapropos__scotch-10" />
              <img className="bureauapropos__cadre-37" src={imga49811} alt="Cadre" />
            </div>
            <div className="bureauapropos__cadre-38">
              <div className="bureauapropos__scotch-11" />
              <p className="bureauapropos__fondateur-1">{"FONDATEUR"}</p>
              <h2 className="bureauapropos__el-hadji-malick-aidara-badia-1">{"El Hadji Malick Aidara Badiane"}</h2>
              <p className="bureauapropos__designer-ui-ux-et-graphique--1">{"Designer UI/UX et graphique, installé à Dakar. C'est lui qui dessine vos écrans, de la première maquette jusqu'au guide remis à vos développeurs."}</p>
              <div className="bureauapropos__cadre-39">
                <p className="bureauapropos__ui-design-1">{"UI design"}</p>
              </div>
              <div className="bureauapropos__cadre-40">
                <p className="bureauapropos__ux-design-1">{"UX design"}</p>
              </div>
              <div className="bureauapropos__cadre-41">
                <p className="bureauapropos__graphisme-1">{"Graphisme"}</p>
              </div>
              <div className="bureauapropos__cadre-42">
                <p className="bureauapropos__figma-1">{"Figma"}</p>
              </div>
              <div className="bureauapropos__cadre-43">
                <p className="bureauapropos__miro-1">{"Miro"}</p>
              </div>
              <div className="bureauapropos__cadre-44">
                <p className="bureauapropos__illustrator-1">{"Illustrator"}</p>
              </div>
            </div>
            <div className="bureauapropos__cadre-45">
              <p className="bureauapropos__ou-1">{"OÙ"}</p>
              <h2 className="bureauapropos__a-dakar-1">{"À Dakar"}</h2>
              <p className="bureauapropos__design-ui-et-ux-pour-les-age-1">{"Design UI et UX, pour les agences tech du Sénégal."}</p>
            </div>
            <div className="bureauapropos__cadre-46">
              <p className="bureauapropos__pour-qui-1">{"POUR QUI"}</p>
              <h2 className="bureauapropos__les-agences-tech-1">{"Les agences tech"}</h2>
              <p className="bureauapropos__celles-qui-developpent-bien--1">{"Celles qui développent bien et n'ont personne pour dessiner les écrans."}</p>
            </div>
            <div className="bureauapropos__cadre-47">
              <p className="bureauapropos__comment-nous-joindre-1">{"COMMENT NOUS JOINDRE"}</p>
              <h2 className="bureauapropos__sur-whatsapp-1">{"Sur WhatsApp"}</h2>
              <p className="bureauapropos__ou-en-demarrant-votre-projet-1">{"Ou en démarrant votre projet : votre prix s'affiche avant vos coordonnées."}</p>
            </div>
          </div>
        </div>
        <div className="bureauapropos__section-7-1">
          <p className="bureauapropos__vos-questions-1">{"VOS QUESTIONS"}</p>
          <h2 className="bureauapropos__ce-qu-on-nous-demande-le-plu-1">{"Ce qu'on nous demande le "}<Sig>{"plus."}</Sig></h2>
          <div className="bureauapropos__cadre-48">
            <h2 className="bureauapropos__comment-le-prix-est-il-calcu-1">{"Comment le prix est-il calculé ?"}</h2>
            <p className="bureauapropos__selon-ce-que-vous-demandez-a-1">{"Selon ce que vous demandez : à partir de 150 000 FCFA pour un site, 200 000 pour une application, et 25 000, 50 000 ou 90 000 FCFA par écran selon sa complexité. Le calculateur l'affiche avant vos coordonnées."}</p>
          </div>
          <div className="bureauapropos__cadre-49">
            <h2 className="bureauapropos__quand-le-prix-devient-il-fer-1">{"Quand le prix devient-il ferme ?"}</h2>
            <p className="bureauapropos__au-moment-ou-vous-validez-le-1">{"Au moment où vous validez le devis. Après, il ne bouge plus. Si vous ajoutez un écran, il a son propre devis."}</p>
          </div>
          <div className="bureauapropos__cadre-50">
            <h2 className="bureauapropos__et-apres-le-tour-de-retours-1">{"Et après le tour de retours ?"}</h2>
            <p className="bureauapropos__apres-la-livraison-vous-nous-2">{"Après la livraison, vous nous dites ce qui ne va pas. Nos erreurs sont toujours corrigées gratuitement."}</p>
          </div>
          <div className="bureauapropos__cadre-51">
            <h2 className="bureauapropos__faut-il-faire-tester-ses-ecr-1">{"Faut-il faire tester ses écrans ?"}</h2>
            <p className="bureauapropos__non-c-est-une-option-a-160-0-1">{"Non, c'est une option à 160 000 FCFA. Elle sert quand vous voulez voir ce qui bloque avant de développer."}</p>
          </div>
          <div className="bureauapropos__cadre-52">
            <h2 className="bureauapropos__vous-developpez-aussi-1">{"Vous développez aussi ?"}</h2>
            <p className="bureauapropos__non-nous-dessinons-vos-devel-1">{"Non. Nous dessinons, vos développeurs développent. Ils reçoivent un fichier Figma source et un guide pour ne rien deviner."}</p>
          </div>
          <div className="bureauapropos__cadre-53">
            <h2 className="bureauapropos__ou-travaillez-vous-1">{"Où travaillez-vous ?"}</h2>
            <p className="bureauapropos__a-dakar-pour-les-agences-tec-1">{"À Dakar, pour les agences tech du Sénégal."}</p>
          </div>
        </div>
        <div className="bureauapropos__pied-de-page-1">
          <h2 className="bureauapropos__titre-pied-1"><span style={{color: "#ffffff", fontWeight: 400, fontSize: 120}}>{"Parlons de"}<br />{"votre "}</span><span style={{color: "var(--marque-rose)", fontWeight: 400, fontSize: 120}}><Sig>{"projet."}</Sig></span></h2>
          <Link className="bureauapropos__bouton-demarrer-mon-projet-2" to="/devis">
            <span className="bureauapropos__demarrer-mon-projet-2">{"Démarrer mon projet"}</span>
          </Link>
          <div className="bureauapropos__bouton-ecrire-sur-whatsapp-1">
            <p className="bureauapropos__ecrire-sur-whatsapp-1">{"Écrire sur WhatsApp"}</p>
          </div>
          <div className="bureauapropos__filet-1" />
          <Link className="bureauapropos__aira-2" to="/">{"AIRA"}</Link>
          <p className="bureauapropos__design-ui-et-ux-a-dakar-1">{"Design UI et UX à Dakar"}</p>
          <div className="bureauapropos__menu-pied-1">
            <Link className="bureauapropos__offres-2" to="/offres">{"Offres"}</Link>
            <Link className="bureauapropos__travaux-2" to="/travaux">{"Travaux"}</Link>
            <Link className="bureauapropos__a-propos-3" to="/a-propos">{"À propos"}</Link>
          </div>
        </div>
        <img className="bureauapropos__vague-pied-1" src={svg353bcd4b} alt="" aria-hidden="true" />
      </div>
    </Bureau>
  )
}
