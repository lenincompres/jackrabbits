import Copy from "../../../lib/Copy.js";
import versify from "../../aux/versify.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const boardSection = {
  dataLyrics: 8,
  id: "guides",
  h2: Copy.text({
    es: "Un nuevo territorio",
    en: "Build the Landscape",
  }),
  p: versify(Copy.text({
    es: [
      `7|Colocas a la ficha <i>Ciudadela</i>,
      y el resto las revuélves bocabajo.
      Separas el <i>subsuelo</i>, que es la negra,
      de hexágonos, de rombos y de triángulos.
      Repártelas por formas geométricas:
      iguales cantidades en el cálculo.`,
      `32|Elige libremente voltearlas, 
      sin turnos ni descansos al ponerlas;
      o en turnos sucesivos, colocarlas: 
      la pieza que voltees, la conectas.
      Igual se recomienda al conectarlas
      contar con las siguientes sugerencias:`,
    ],
    en: [
      `0|Place the <i>Citadel</i> tile first. 
      Leave aside the <i>underground</i>. 
      Group and shuffle all the rest:
      twelve of all three shapes facedown.
      Deal by shape to every guest,
      each will get the same amount.`,
      `49.5|Take your turns to place a tile—
      pick a tile to flip and place.
      Or set out in loose freestyle—
      flip all tiles to see their face.
      These suggestions are worthwhile,
      loosely meant in either case:`,
    ]
  })),
  figure: {
    position: 'relative',
    width: 'fit-content',
    margin: '0 auto',
    p: {
      position: 'absolute',
      top: 0,
      left: '-1.3rem',
      width: '52%',
      color: 'var(--home)',
      textAlign: 'center',
      textShadow: '0 0 3px black',
      text: Copy.text({
        en: 'Citadel',
        es: 'Ciudadela',
      }),
    },
    img: new MediaFigure("guides"),
  },
  p_0: versify(Copy.text({
    es: [`56,98.5|
      Evita callejones sin salidas,<sup class="warning rotated">T</sup>
      los vínculos de dos hexagonales,<sup class="warning">x</sup>
      y hacer la conexión consecutiva
      de piezas triangulares similares.<sup class="warning">!</sup>`,
      `84|
      Las islas que desees las inicias
      con una hexagonal a la que apartes.
      Observa que el subsuelo, en exclusiva,
      se queda sin uniones laterales.`
    ],
    en: `20,70.5|
      Don’t make dead-ends on the road,<sup class="warning rotated">T</sup>
      or connect roads from two hexes.<sup class="warning">x</sup>
      Place triangles scattered broad,
      not the ones alike connected.<sup class="warning">!</sup>
      Hexes may be placed abroad, 
      starting islands disconnected.
      But the underground is odd—
      only rabbit holes connect it.`,
  })),
  a_button_song: {
    marginTop: "0.5em",
    content: Song.List[8].link,
  },
};

export default boardSection;