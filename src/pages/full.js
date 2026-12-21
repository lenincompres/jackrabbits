import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import Song from "../elements/Song.js";
import strategySections from "./sections/strategies.js";
import optionalSections from "./sections/options.js";
import HandSection from "../elements/HandSection.js";

const fullPage = {
  section_shuffle_suits: new HandSection({
    header: {
      h2: Copy.text({
        es: "Palos Clásicos",
        en: "Classic Suits",
      }),
      h2: Copy.text({
        en: "Powers of the Realm",
        es: "Poderes del reino",
      }),
      p: versify(Copy.text({
        es: `Añades el capítulo restante.
          Con este jugarás en lo adelante.`,
        en: `Once you’ve had a <a href="#full"><b>practice game</b></a>,
          go for a <a class="pop" onclick="popUp('endings', event)"><b>monarchic</b></a> match.
          Winning won’t quite be the same—
          every suit will have a catch.`
      })),
    },
    section: strategySections,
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
            con normas que te ayudan o entorpecen. <sup>+/-</sup>
            Añádeles las reglas opcionales
            si quieres intentar lo que te ofrecen.`,
            en: `Try these optional additions,
            meant for friction or for aid. <sup>-/+</sup>
            They'll refresh your future missions,
            every time the game is played.`
          })),
        },
        section_optional: optionalSections,
      }
    }
  }),
};

export default fullPage;