import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import HandSection from "../elements/HandSection.js";
import Song from "../elements/Song.js";
import objectiveSection from "./sections/objective.js";
import greetingsSection from "./sections/greetings.js";
import overviewSection from "./sections/overview.js";
import splashSection from "./sections/splash.js";

const homePage = {
  section: new HandSection({
    dataLyrics: 0,
    header_margin:{
      h2: Copy.text({
        es: "Reglamento",
        en: "Rulebook",
      }),
    },
    section: [
      splashSection,
      //greetingsSection,
      overviewSection,
      objectiveSection
    ],
    footer: {
      a_button_song: {
        marginBottom: "3rem",
        content: Song.List[0].link,
      },
      p: versify(Copy.text({
        es: `Dirígete al inicio de <a href="#setup"><b><big>partida</big></b></a>.
        De un máximo de cuatro es permitida.`,
        en: `Up to four contenders race.
        Let's review the <a href="#setup"><b><big>Setup</big></b></a> phase. 
        `,
      })),
    },
  }),
};

export default homePage;