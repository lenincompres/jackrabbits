import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import transferSections from "./sections/transfers.js";
import turnSections from "./sections/turns.js";
import Song from "../elements/Song.js";
import HandSection from "../elements/HandSection.js";
import MediaFigure from "../elements/MediaFigure.js";

const basicPage = {
  article: new HandSection({
    dataLyrics: 2,
    header: {
      p: versify(Copy.text({
        es: `Practica con un juego introductorio
          cumpliendo el objetivo que es <a class="pop" onclick="popUp('endings', event)"><b>sencillo</b></a>.
          Trásladate a través del territorio 
          y adquiere las figuras del castillo.`,
        en: `Play a speedy pratice game, 
          with a <a class="pop" onclick="popUp('endings', event)"><b>simple</b></a> quest to win.
          Learn each section’s role and name—
          <b>classic games</b> may then begin.`,
      })),
      h2: versify(Copy.text({
        es: "Fases del turno",
        en: "Phases of a Turn",
      })),
    },
    section: turnSections,
    footer: {
      a_button_song: Song.List[2].link,
      section: new HandSection({
        dataLyrics: 3,
        header: {
          a: {
            name: "basic/transfers",
          },
          img: new MediaFigure("roadTiles"),
          h2: Copy.text({
            es: "Trucos del camino",
            en: "Off the Road",
          }),
        },
        section: transferSections,
        footer: {
          a_button_song: {
            marginBottom: "3rem",
            content: Song.List[3].link,
          },
          p: versify(Copy.text({
            es: `Practica por un juego con lo básico.
              Después lo complementas con el <a href="#classic"><b><big>clásico</big></b></a>.`,
            en: `First this practice’s understood.
              Then the <a href="#classic"><b><big>classic game</big></b></a>’s pursued.`,
          })),
        },
      }),
    },
  }),
};

export default basicPage;