import Copy from "../../lib/Copy.js";
import versify from "../aux/versify.js";
import HandSection from "../elements/HandSection.js";
import MediaFigure from "../elements/MediaFigure.js";
import Song from "../elements/Song.js";

const setupPage = {
  section: new HandSection({
    dataLyrics: 1,
    header: {
      h2: Copy.text({
        es: "Inicio de Partida",
        en: "Game Setup",
      }),
    },
    section: [{
      a_button_play_song: Song.List[1].btn,
      h3: "1. </br>" + Copy.text({
        es: "Arma el tablero",
        en: "Build the Board",
      }),
      p: versify(
        Copy.text({
          es: [`5|El mapa que usarás en la partida
          lo creas de improviso y previamente.
          Las piezas se conectan por sus vías
          en cientos de maneras diferentes.`,
            `15.5|Ensamblas un diseño aleatorio
          del reino de las cartas y sus templos.
          Intenta con <a class="pop" onclick="popUp('board', event)"><b>un nuevo territorio</b></a>
          o inicia replicando el del ejemplo.`,
          ],
          en: [`8|At the start of every match,
          you must first complete a board.
          Map it randomly from scratch,
          or revisit one explored.`,
            `16|Link the houses from each throne, 
          which are hexes in this spread. 
          <a class="pop" onclick="popUp('board', event)"><b>Build the landscape</b></a> on your own,
          or the sample right ahead.`,
          ],
        }),
        new MediaFigure("sampleThumbnail", {
          height: '8em',
          onclick: e => popUp("sample"),
        }),
        Copy.text({
          es: `26|Limítate al ensamble de las tierras
          si juegas con menores de los nueve.
          Que intenten recorrer las carreteras
          llevando los conejos que se mueven.
          Añádeles las cartas y sus reglas
          si entienden a medida que las prueben.`,
          en: `25|If there's children under nine,
          only play to build the land.
          Let them wander their design—
          with a rabbit in their hand.
          Bring the cards in down the line,
          and the rules they understand.`,
        })),
    }, {
      h3: "2. </br>" + Copy.text({
        es: "Prepara las cartas",
        en: "Prepare the cards",
      }),
      css: {
        ':nth-child(3)': {
          marginTop: "-0.5em",
        },
      },
      p: versify(
        Copy.text({
          es: [`49.5|Después de que el tablero se termina
          y estén establecidos los lugares,`,
          `62.5,99,138|la <i>corte</i> se separa bocarriba
          con cartas de los <i>jókers</i> y <i>reales</i>:
          las dos de comodines exclusivas
          y doce que contienen personajes.`],
          en: `48|Lay the <i>court</i> in any order,
          after placing every tile.
          These are <i>royal</i> cards and <i>jokers</i>,
          and they'll form a faceup aisle.
          What remains are <i>pips</i> in number,
          and the <i>aces</i> of each style.
          Give a shuffle as in poker—
          set a facedown drawing <i>pile</i>.`,
        }),
        new MediaFigure("cards", {
          height: '9em',
        }),
        Copy.text({
          es: `78.5|En cuanto a las que restan en la <i>pila</i>,
          los <i>palos numerales</i> y los <i>ases</i>,
          después de barajarlas y reunirlas,
          del mazo bocabajo las repartes.
          Entrégales las <i>manos</i> de partida,
          secretas y de a tres por concursante.
          Con estas tramarán la <b>travesía</b>
          y harán la <b>adquisición</b> de las reales.`,
          en: `64|Every player gets three cards, 
          that's their <i>hand</i> to start the chase.
          These resources, each one guards, 
          fund the <b>journey</b> they will face.
          And pay royals their regards—
          that's the <b>acquisition</b> phase.`,
        }))
    }, {
      h3: "3. </br>" + Copy.text({
        es: "Coloca las fichas",
        en: "Place the tokens",
      }),
      p: versify(
        Copy.text({
          es: `114.5|Asigna a las personas un conejo,
          y allí en la <a class="pop" onclick="popUp('citadel', event)"><i>Ciudadela</i></a> los colocan.
          Les das las zanahorias de su juego,
          las tres de los colores que les tocan.`,
          en: `87|Players choose their token rabbits, 
          set them on the <a class="pop" onclick="popUp('citadel', event)"><i>Citadel</i></a>.
          And collect their matching carrots—
          they get three of these as well.`,
        }),
        new MediaFigure("tokens", {
          height: '7.5em',
        }),
        Copy.text({
          es: `125|Escoge el <a class="pop" onclick="popUp('endings', event)"><b>objetivo</b></a> del castillo,
          que listan al principio de las reglas.
          A menos que se trate del sencillo,
          su sello se pondrá en la Ciudadela.`,
          /*
          ... democrático
          ... monárquico,
          */
          en: `95|For <a class="pop" onclick="popUp('endings', event)"><b>objective</b></a> of the game,
          choose the kind of quest you’re on.
          If a circle marks this aim, 
          set it on the hexagon.`,
        }),
        new MediaFigure("endings", {
          height: '3em',
        }),
        Copy.text({
          es: `154|Elige a la persona que comienza
          y el orden de los turnos que le siguen.
          Me importa en lo absoluto tu sistema,
          que lo hagas al azar o lo designes.`,
          en: `104|Now select the starting player, 
          and the order of the turns.
          Choose your ways for this endeavor—
          none of which are my concerns.`,
        })),
    }],
    footer: {
      a_button_song: {
        marginBottom: "3rem",
        content: Song.List[1].link,
      },
      p: versify(Copy.text({
        es: `Ya tienes la misión y el territorio.
        Comienza con el <a href="#intro"><b><big>juego introductorio</big></b></a>.`,
        en: `This concludes the setup frame. 
      Now complete the  <a href="#intro"><b><big>intro game</big></b></a>.`,
      })),
    },
  }),
};

export default setupPage;