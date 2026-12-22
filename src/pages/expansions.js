import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import Song from "../elements/Song.js";
import neoclassicSections from "./sections/neoclassic.js";
import frontierSections from "./sections/frontier.js";
import offshoreSections from "./sections/offshore.js";
import HandSection from "../elements/HandSection.js";
import {
  shadeSongButton
} from "../aux/color.js";

const expansionPage = {
  menu: {
    span: [{
      label: "Autoplay: ",
      input: {
        type: "checkbox",
        checked: Song._autoplay,
        onchange: (e) => Song.autoplay = e.target.checked,
      },
    }, {
      marginLeft: "1rem",
      label: "Repeat: ",
      input: {
        type: "checkbox",
        checked: Song._repeat,
        onchange: (e) => Song.repeat = e.target.checked,
      }
    }, {
      marginLeft: "1rem",
      label: "Shuffle: ",
      input: {
        type: "checkbox",
        checked: Song._shuffle,
        onchange: (e) => Song.shuffle = e.target.checked,
      }
    }],
  },
  section_shuffle_suits: [new HandSection({
    header: {
      h2: Copy.text({
        en: "Frontier Suits",
        es: "Palos fronterizos",
      }),
      h3: Copy.text({
        en: "Pressures bordering the Realm",
        es: "Presiones al borde del reino",
      }),
      p: versify(Copy.text({
        en: `Suits include their cards and tiles;
          plus a rodent with new styles.`,
        es: `Los palos incrementan la nobleza. 
          Recibes un rodente con sus piezas.`,
      })),
    },
    section: frontierSections,
    footer: {
      p: versify(Copy.text({
        en: `Hexes have a sea-blue side—
          leave it open to the tide.
          Circles have a suit inside—
          these grant transfers from outside.`,
        es: `Respétales el puerto en sus hexágonos;
          se deben mantener desconectados.
          Y fíjate en los círculos con palos;
          se pagan de lugares alejados.`,
      })),
    },
  }), new HandSection({
    header: {
      h2: Copy.text({
        en: "Offshore Suits",
        es: "Palos Insulares",
      }),
      h3: Copy.text({
        en: "Currents beyond the Realm",
        es: "Corrientes más allá del reino",
      }),
      p: versify(Copy.text({
        en: `Suits include their cards and tiles;
          plus a rodent with new styles.`,
        es: `Los palos incrementan la nobleza.
          Recibes un rodente con sus piezas.`,
      })),
    },
    section: offshoreSections,
    footer: {
      p: versify(Copy.text({
        en: `Hexes have a sea-blue side—
          leave it open to the tide.
          Circles have a suit inside—
          these grant transfers from outside.`,
        es: `Respétales el puerto en sus hexágonos;
          se deben mantener desconectados.
          Y fíjate en los círculos con palos;
          se pagan de lugares alejados.`,
      })),
    },
  }), new HandSection({
    header: {
      h2: Copy.text({
        en: "Neoclassic expansions",
        es: "Expansiones Neoclásicas",
      }),
      h3: Copy.text({
        en: "Reconfigurations of the Realm",
        es: "Reconfiguraciones del reino",
      }),
      p: versify(Copy.text({
        en: `Each includes unique conditions;
          pieces, tokens, cards or missions.`,
        es: `Incluyen diferentes condiciones.
          Consulta sus detalles o misiones.`,
      })),
    },
    section: neoclassicSections,
  })],
};

export default expansionPage;