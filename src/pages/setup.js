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
    section: [
      {
        a_button_play_song: Song.List[1].btn,
        h3: Copy.text({
          es: "Tablero",
          en: "Board",
        }),
        p: versify(
          Copy.text({
            es: [
              `5|
              El mapa que usarás en la partida
              lo creas de improviso y previamente.
              Las piezas se conectan por sus vías
              en cientos de maneras diferentes.`,
              `15.5|
              Ensamblas un diseño aleatorio
              del reino de las cartas y sus templos.
              Intenta con <a class="pop" onclick="popUp('board', event)"><b>un nuevo territorio</b></a>
              o inicia con el mapa del ejemplo.`,
            ],
            en: [
              `4.5|
              At the start of every match,
              you must first complete a board.
              Map it randomly from scratch,
              or revisit one explored.`,
              `12|Link the houses from each throne—
              hexes with their card within. 
              <a class="pop" onclick="popUp('board', event)"><b>Build the landscape</b></a> on your own,
              or the sample to begin.`,
            ],
          }),
          new MediaFigure("sampleThumbnail", {
            height: "8em",
            onclick: (e) => popUp("sample"),
          }),
          Copy.text({
            es: `25.5|
            Limítate al ensamble de las tierras
            si juegas con menores de los nueve.
            Que intenten recorrer las carreteras
            llevando los conejos que se mueven.
            Añádeles las cartas y sus reglas
            si entienden a medida que las prueben.`,
            en: `20.5|
            If there's children under nine,
            only play to build the land.
            Let them wander their design—
            with a rabbit in their hand.
            Bring the cards in down the line,
            and the rules they understand.`,
          }),
        ),
        b_nextArrow: "➧",
      },
      {
        h3: Copy.text({
          es: "Cartas",
          en: "Cards",
        }),
        css: {
          ":nth-child(3)": {
            marginTop: "-0.5em",
          },
        },
        p: versify(
          Copy.text({
            es: [
              `49.5|
              En cuanto el territorio se defina,
              preparas el espacio de los naipes.`,
              `62.5,98.5,134|
              La <i>corte</i> se separa bocarriba
              con cartas de los <i>jókers</i> y <i>reales</i>:
              las dos de comodines exclusivas
              y doce que contienen personajes.`,
            ],
            en: `42|
              Lay the <i>court</i> in any order,
              after placing every tile.
              These are <i>royal</i> cards and <i>jokers</i>,
              and they'll form a faceup aisle.
              What remains are <i>pips</i> in number,
              and the <i>aces</i> of each style.
              Give a shuffle as in poker—
              set a facedown drawing <i>pile</i>.`,
          }),
          new MediaFigure("cards", {
            height: "9em",
          }),
          Copy.text({
            es: `78.5|
            Recoge las que restan en la <i>pila</i>,
            los <i>palos numerales</i> y los <i>ases</i>.
            Después de barajarlas y reunirlas,
            del mazo bocabajo las repartes.
            Entrégales las <i>manos</i> de partida,
            secretas y de a tres por concursante.
            Con estas tramarán la <b>travesía</b>
            y harán la <b>adquisición</b> de las reales.`,
            en: `58|
            Every player gets three cards— 
            that's their <i>hand</i> to start the chase.
            These resources each one guards
            fund the <b>journey</b> they will face.
            They pay royals their regards
            in the <b>acquisition</b> phase.`,
          }),
        ),
        b_nextArrow: "➧",
      },
      {
        h3: Copy.text({
          es: "Fichas",
          en: "Tokens",
        }),
        p: versify(
          Copy.text({
            es: `109.5|
            Asigna a las personas un conejo,
            y allí en la <a class="pop" onclick="popUp('citadel', event)"><i>Ciudadela</i></a> los colocan.
            Les das las zanahorias de su juego,
            las tres de los colores que les tocan.`,
            en: `79.5|
            Players choose their token rabbits, 
            set them on the <a class="pop" onclick="popUp('citadel', event)"><i>Citadel</i></a>.
            And collect their matching carrots—
            they get three of these as well.`,
          }),
          new MediaFigure("tokens", {
            height: "7.5em",
          }),
          Copy.text({
            es: `120|
            Escoge el <a class="pop" onclick="popUp('endings', event)"><b>objetivo</b></a> de las reglas
            y el círculo deseado en el castillo.
            Su sello marcará la Ciudadela;
            procura practicar con el <b>Sencillo</b>.`,
            en: `87|
            An <a class="pop" onclick="popUp('endings', event)"><b>objective</b></a> is defined—
            <b>Simple</b> for a <b>basic game</b>.
            Let the Citadel be signed
            with the circle for this aim.`,
          }),
          new MediaFigure("endings", {
            height: "3em",
          }),
          Copy.text({
            es: `144.5|
            Elige a la persona que comienza
          y el orden de los turnos que le siguen.
          Me importa en lo absoluto tu sistema,
          que lo hagas al azar o lo designes.`,
            en: `95|
            Now select the starting player, 
          and the order of the turns.
          Choose your ways for this endeavor—
          none of which are my concerns.`,
          }),
        ),
      },
    ],
    footer: {
      a_button_song: {
        marginBottom: "3rem",
        content: Song.List[1].link,
      },
      p: versify(
        Copy.text({
          es: `Ya tienes preparado tu tablero.
            Practica con lo <a href="#basic"><b><big>básico</big></b></a> primero.`,
          en: `This concludes the setup frame. 
            Now complete the  <a href="#basic"><b><big>basic game</big></b></a>.`,
        }),
      ),
    },
  }),
};

export default setupPage;
