import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import Song from "../elements/Song.js";
import powerSections from "./sections/powers.js";
import optionalSections from "./sections/options.js";
import HandSection from "../elements/HandSection.js";

const classicPage = {
  section_shuffle_suits: new HandSection({
    header: {
      p: versify(Copy.text({
        es: `Añades el capítulo restante
          después de que termines con el <a href="#basic"><b>básico</b></a>.
          Con este jugarás en lo adelante;
          sugiere el objetivo que es <a class="pop" onclick="popUp('endings', event)"><b>monárquico</b></a>.`,
        en: `Once you grasp the <a href="#basic"><b>basic game</b></a>,
          go for a <a class="pop" onclick="popUp('endings', event)"><b>monarchic</b></a> match.
          While the rules remain the same,
          every suit will have a catch.`
      })),
      h2: Copy.text({
        es: "Palos Clásicos",
        en: "Classic Suits",
      }),
      h2: Copy.text({
        en: "Powers of the Realm",
        es: "Poderes del reino",
      }),
    },
    section: powerSections,
    footer: {
      p: versify(Copy.text({
        es: `Si sales en tu turno del tablero,
        terminas sin tomar el <b>incremento</b>.
        Si empiezas con el turno en el destierro,
        tu fin de <b>travesía</b> es el subsuelo.`,
        en: `If your turn falls off the board,
        skip the <b>increment</b> this round.
        When your turn begins off-board,
        end the <b>journey</b> underground.`
      })),
      section_handSection: {
        class: "menu",
        header: {
          h2: Copy.text({
            es: "Reglas Opcionales",
            en: "Optional Rules",
          }),
          p: versify(Copy.text({
            es: `Renueva tus partidas habituales,
            con normas que te ayudan o entorpecen.
            Añádeles las reglas opcionales
            si quieres intentar lo que te ofrecen.`,
            en: `Try these optional additions,
            meant for friction or for aid.
            They'll refresh your future missions,
            every time the game is played.`
          })),
        },
        section_optional: optionalSections,
      }
    }
  }),
};

export default classicPage;