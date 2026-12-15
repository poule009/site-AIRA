import { useState } from 'react'
import './AvantApres.css'

export default function AvantApres({ className }) {
  const [vue, setVue] = useState('avant')
  return (
    vue === 'avant' ? (
        <div className={'avantapres__vue-avant-1' + (className ? ' ' + className : '')}>
          <div className="avantapres__choix-avant-apres-1">
            <button className="avantapres__onglet-avant-1" type="button" role="tab" aria-selected={vue === 'avant'} onClick={() => setVue('avant')}>
              <p className="avantapres__avant-1">{"Avant"}</p>
            </button>
            <button className="avantapres__onglet-apres-1" type="button" role="tab" aria-selected={vue === 'apres'} onClick={() => setVue('apres')}>
              <p className="avantapres__apres-1">{"Après"}</p>
            </button>
          </div>
          <div className="avantapres__ecran-avant-1">
            <div className="avantapres__haut-1">
              <div className="avantapres__titre-1">
                <p className="avantapres__votre-commande-1">{"‹  Votre commande"}</p>
                <p className="avantapres__etape-2-sur-3-1">{"Étape 2 sur 3"}</p>
              </div>
              <div className="avantapres__barre-1">
                <div className="avantapres__rectangle-1" />
              </div>
              <div className="avantapres__plat-1">
                <div className="avantapres__ligne-1">
                  <p className="avantapres__thieboudienne-1-1">{"Thiéboudienne × 1"}</p>
                  <p className="avantapres__2-500-fcfa-1">{"2 500 FCFA"}</p>
                </div>
              </div>
              <div className="avantapres__champ-1">
                <p className="avantapres__adresse-de-livraison-1">{"Adresse de livraison"}</p>
                <div className="avantapres__zone-1">
                  <p className="avantapres__rue-10-porte-24-1">{"Rue 10, porte 24|"}</p>
                </div>
              </div>
            </div>
            <div className="avantapres__bas-1">
              <div className="avantapres__zone-reperee-1">
                <p className="avantapres__continuer-est-dessous-1">{"« Continuer » est dessous"}</p>
                <div className="avantapres__clavier-1">
                  <div className="avantapres__touches-1">
                    <div className="avantapres__touche-1">
                      <p className="avantapres__a-1">{"A"}</p>
                    </div>
                    <div className="avantapres__touche-2">
                      <p className="avantapres__z-1">{"Z"}</p>
                    </div>
                    <div className="avantapres__touche-3">
                      <p className="avantapres__e-1">{"E"}</p>
                    </div>
                    <div className="avantapres__touche-4">
                      <p className="avantapres__r-1">{"R"}</p>
                    </div>
                    <div className="avantapres__touche-5">
                      <p className="avantapres__t-1">{"T"}</p>
                    </div>
                    <div className="avantapres__touche-6">
                      <p className="avantapres__y-1">{"Y"}</p>
                    </div>
                    <div className="avantapres__touche-7">
                      <p className="avantapres__u-1">{"U"}</p>
                    </div>
                    <div className="avantapres__touche-8">
                      <p className="avantapres__i-1">{"I"}</p>
                    </div>
                    <div className="avantapres__touche-9">
                      <p className="avantapres__o-1">{"O"}</p>
                    </div>
                    <div className="avantapres__touche-10">
                      <p className="avantapres__p-1">{"P"}</p>
                    </div>
                  </div>
                  <div className="avantapres__touches-2">
                    <div className="avantapres__touche-11">
                      <p className="avantapres__q-1">{"Q"}</p>
                    </div>
                    <div className="avantapres__touche-12">
                      <p className="avantapres__s-1">{"S"}</p>
                    </div>
                    <div className="avantapres__touche-13">
                      <p className="avantapres__d-1">{"D"}</p>
                    </div>
                    <div className="avantapres__touche-14">
                      <p className="avantapres__f-1">{"F"}</p>
                    </div>
                    <div className="avantapres__touche-15">
                      <p className="avantapres__g-1">{"G"}</p>
                    </div>
                    <div className="avantapres__touche-16">
                      <p className="avantapres__h-1">{"H"}</p>
                    </div>
                    <div className="avantapres__touche-17">
                      <p className="avantapres__j-1">{"J"}</p>
                    </div>
                    <div className="avantapres__touche-18">
                      <p className="avantapres__k-1">{"K"}</p>
                    </div>
                    <div className="avantapres__touche-19">
                      <p className="avantapres__l-1">{"L"}</p>
                    </div>
                    <div className="avantapres__touche-20">
                      <p className="avantapres__m-1">{"M"}</p>
                    </div>
                  </div>
                  <div className="avantapres__touches-3">
                    <div className="avantapres__touche-21">
                      <p className="avantapres__w-1">{"W"}</p>
                    </div>
                    <div className="avantapres__touche-22">
                      <p className="avantapres__x-1">{"X"}</p>
                    </div>
                    <div className="avantapres__touche-23">
                      <p className="avantapres__c-1">{"C"}</p>
                    </div>
                    <div className="avantapres__touche-24">
                      <p className="avantapres__v-1">{"V"}</p>
                    </div>
                    <div className="avantapres__touche-25">
                      <p className="avantapres__b-1">{"B"}</p>
                    </div>
                    <div className="avantapres__touche-26">
                      <p className="avantapres__n-1">{"N"}</p>
                    </div>
                  </div>
                  <div className="avantapres__rectangle-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
    ) : (
        <div className={'avantapres__vue-apres-1' + (className ? ' ' + className : '')}>
          <div className="avantapres__choix-avant-apres-2">
            <button className="avantapres__onglet-avant-2" type="button" role="tab" aria-selected={vue === 'avant'} onClick={() => setVue('avant')}>
              <p className="avantapres__avant-2">{"Avant"}</p>
            </button>
            <button className="avantapres__onglet-apres-2" type="button" role="tab" aria-selected={vue === 'apres'} onClick={() => setVue('apres')}>
              <p className="avantapres__apres-2">{"Après"}</p>
            </button>
          </div>
          <div className="avantapres__ecran-apres-1">
            <div className="avantapres__haut-2">
              <div className="avantapres__titre-2">
                <p className="avantapres__votre-commande-2">{"‹  Votre commande"}</p>
                <p className="avantapres__etape-2-sur-3-2">{"Étape 2 sur 3"}</p>
              </div>
              <div className="avantapres__barre-2">
                <div className="avantapres__rectangle-3" />
              </div>
              <div className="avantapres__plat-2">
                <div className="avantapres__ligne-2">
                  <p className="avantapres__thieboudienne-1-2">{"Thiéboudienne × 1"}</p>
                  <p className="avantapres__2-500-fcfa-2">{"2 500 FCFA"}</p>
                </div>
              </div>
              <div className="avantapres__champ-2">
                <p className="avantapres__adresse-de-livraison-2">{"Adresse de livraison"}</p>
                <div className="avantapres__zone-2">
                  <p className="avantapres__rue-10-porte-24-2">{"Rue 10, porte 24|"}</p>
                </div>
              </div>
            </div>
            <div className="avantapres__bas-2">
              <div className="avantapres__zone-reperee-2">
                <div className="avantapres__bouton-1">
                  <p className="avantapres__continuer-1">{"Continuer"}</p>
                </div>
              </div>
              <div className="avantapres__clavier-2">
                <div className="avantapres__touches-4">
                  <div className="avantapres__touche-27">
                    <p className="avantapres__a-2">{"A"}</p>
                  </div>
                  <div className="avantapres__touche-28">
                    <p className="avantapres__z-2">{"Z"}</p>
                  </div>
                  <div className="avantapres__touche-29">
                    <p className="avantapres__e-2">{"E"}</p>
                  </div>
                  <div className="avantapres__touche-30">
                    <p className="avantapres__r-2">{"R"}</p>
                  </div>
                  <div className="avantapres__touche-31">
                    <p className="avantapres__t-2">{"T"}</p>
                  </div>
                  <div className="avantapres__touche-32">
                    <p className="avantapres__y-2">{"Y"}</p>
                  </div>
                  <div className="avantapres__touche-33">
                    <p className="avantapres__u-2">{"U"}</p>
                  </div>
                  <div className="avantapres__touche-34">
                    <p className="avantapres__i-2">{"I"}</p>
                  </div>
                  <div className="avantapres__touche-35">
                    <p className="avantapres__o-2">{"O"}</p>
                  </div>
                  <div className="avantapres__touche-36">
                    <p className="avantapres__p-2">{"P"}</p>
                  </div>
                </div>
                <div className="avantapres__touches-5">
                  <div className="avantapres__touche-37">
                    <p className="avantapres__q-2">{"Q"}</p>
                  </div>
                  <div className="avantapres__touche-38">
                    <p className="avantapres__s-2">{"S"}</p>
                  </div>
                  <div className="avantapres__touche-39">
                    <p className="avantapres__d-2">{"D"}</p>
                  </div>
                  <div className="avantapres__touche-40">
                    <p className="avantapres__f-2">{"F"}</p>
                  </div>
                  <div className="avantapres__touche-41">
                    <p className="avantapres__g-2">{"G"}</p>
                  </div>
                  <div className="avantapres__touche-42">
                    <p className="avantapres__h-2">{"H"}</p>
                  </div>
                  <div className="avantapres__touche-43">
                    <p className="avantapres__j-2">{"J"}</p>
                  </div>
                  <div className="avantapres__touche-44">
                    <p className="avantapres__k-2">{"K"}</p>
                  </div>
                  <div className="avantapres__touche-45">
                    <p className="avantapres__l-2">{"L"}</p>
                  </div>
                  <div className="avantapres__touche-46">
                    <p className="avantapres__m-2">{"M"}</p>
                  </div>
                </div>
                <div className="avantapres__touches-6">
                  <div className="avantapres__touche-47">
                    <p className="avantapres__w-2">{"W"}</p>
                  </div>
                  <div className="avantapres__touche-48">
                    <p className="avantapres__x-2">{"X"}</p>
                  </div>
                  <div className="avantapres__touche-49">
                    <p className="avantapres__c-2">{"C"}</p>
                  </div>
                  <div className="avantapres__touche-50">
                    <p className="avantapres__v-2">{"V"}</p>
                  </div>
                  <div className="avantapres__touche-51">
                    <p className="avantapres__b-2">{"B"}</p>
                  </div>
                  <div className="avantapres__touche-52">
                    <p className="avantapres__n-2">{"N"}</p>
                  </div>
                </div>
                <div className="avantapres__rectangle-4" />
              </div>
            </div>
          </div>
        </div>
    )
  )
}
