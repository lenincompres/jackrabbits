import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import transferSections from "./sections/transfers.js";
import turnSections from "./sections/turns.js";
import Song from "../elements/Song.js";
import HandSection from "../elements/HandSection.js";
import MediaFigure from "../elements/MediaFigure.js";

const practicePage = {
  article: new HandSection({
    dataLyrics: 2,
    header: {
      h2: versify(Copy.text({
        es: "Fases del turno",
        en: "Phases of a Turn",
      })),
      p: versify(Copy.text({
        es: `Domina el material preliminar.
          Después completarás el regular.`,
        en: `Play a speedy intro game, 
          with a <a class="pop" onclick="popUp('endings', event)"><b>simple</b></a> quest to win.
          Learn each section’s role and name—
          <a href="#full"><b>classic games</b></a> may then begin.`,
      })),
    },
    section: turnSections,
    footer: {
      a_button_song: Song.List[2].link,
      section: new HandSection({
        dataLyrics: 3,
        header: {
          a: {
            name: "practice/transfers",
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
            es: `El <a href="#full"><b><big>juego completivo</big></b></a> es desafiante.
              Termina de primero el principiante.`,
            en: `First this practice’s understood.
              Then the <a href="#full"><b><big>classic game</big></b></a>’s pursued.`,
          })),
        },
      }),
    },
  }),
};

export default practicePage;