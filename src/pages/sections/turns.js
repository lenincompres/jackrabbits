import Copy from "../../../lib/Copy.js";
import versify from "../../aux/versify.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const imageStyle = {
  height: "6em",
};

const turnSections = [
  {
    a_button_play_song: Song.List[2].btn,
    img: new MediaFigure("lottery", imageStyle),
    h3: Copy.text({
      es: "Lotería",
      en: "Lottery",
    }),
    p: versify(
      Copy.text({
        es: [
          `3.5|Tu turno empezará con un presente,
      rifado de la pila tras los dados.
      Reclámalo si un dado, independiente,
      coincide con un número en tus manos.
      Demuestra con la carta pertinente
      que ganas la que rifan de regalo.`,
          `22|El límite de cartas es de nueve. 
      Discúlpate y descarta el excedente.`,
          `30|Conserva el resultado de los dados. 
      Los usas en el <a onclick="popUp('price')"><b>precio</b></a> de traslados.`,
        ],
        en: [
          `5|Start your turns by rolling dice,
      so that two results unfold.
      You may draw a one-card prize
      if you show a card you hold. 
      Prove it matches, value-wise, 
      either number you just rolled.`,
          `21|Please discard if caught with ten.
      Bring your hand to nine again.`,
          `26|Keep the outcome of the dice.
      Transfers use it as the <a onclick="popUp('price')"><b>price</b></a>.`,
        ],
      }),
    ),
    b_nextArrow: "➧",
  },
  {
    img: new MediaFigure("journey", imageStyle),
    h3: Copy.text({
      es: "Travesía",
      en: "Journey",
    }),
    p: versify(
      Copy.text({
        es: [
          `38|Del sitio hexagonal en el que empiezas,
      escoge si te irás por un camino.
      Señala el recorrido por <a class="pop" onclick="popUp('roadTiles', event)">las piezas</a>
      llevando tu conejo peregrino.
      Termina el movimiento si tropiezas
      con una hexagonal en su destino.`,
          `56.5|Moverte de la pieza es opcional. 
      Depende de tu meta a visitar.`,
          `64.5|Podrías expandir tus travesías. 
      Consulta los <a href="#practice/transfers"><b>traslados</b></a> en las vías.`,
        ],
        en: [
          `37|You may choose a path to exit, 
      from the current hex you’re on.
      Move along the road selected, 
      let your rabbit venture on.
      Cross  <a class="pop" onclick="popUp('roadTiles', event)">small tiles</a> but stop at hexes—
      reach the nearest hexagon.`,
          `53|Move on closer to your goal.
      Or perhaps don't move at all.`,
          `58|You may switch your travel mode.
      See the transfers <a href="#practice/transfers"><b>off the road</b></a>.`,
        ],
      }),
    ),
    b_nextArrow: "➧",
  },
  {
    img: new MediaFigure("acquisition", imageStyle),
    h3: Copy.text({
      es: "Adquisición",
      en: "Acquisition",
    }),
    p: versify(
      Copy.text({
        es: [
          `72.5|Tu meta es visitar a la nobleza
      si nadie se ha apropiado de sus cartas.
      Un mínimo de diez es lo que cuestan,
      pagado con las cartas de sus marcas.
      Se dejan zanahorias en las piezas,
      que indican los conejos que las cargan.`,
          `91|Es gratis acceder a los hexágonos. 
      Procura detenerte visitándolos.`,
          `99|Conserva lo que adquieras en tu mano. 
      Reclama el <b>incremento</b> de inmediato.`,
        ],
        en: [
          `69|It’s your goal to claim a card—
      claim a royal you salute.
      You must visit and discard:
      ten or more in that card's suit.
      Place a carrot as your mark,
      and you'll end this card's pursuit.  `,
          `85|You may always be a guest.
      Make no claim and stop to rest.`,
          `90|Keep the royals in your hands.
      Get the <b>increment</b> at once.`,
        ],
      }),
    ),
    b_nextArrow: "➧",
  },
  {
    img: new MediaFigure("increment", imageStyle),
    h3: Copy.text({
      es: "Incremento",
      en: "Increment",
    }),
    p: versify(
      Copy.text({
        es: [
          `107|Termina en un hexágono tus vueltas,
      a menos de que salgas a la orilla.
      Te toca reclamar tu recompensa:
      la carta que prosigue de la pila.
      Si llegas con la pila ya desierta,
      barajas el descarte y recopilas.`,
          `126|Respeta lo del límite de cartas. 
      O ignóralo si nadie se percata.`,
          `133.5|Podrías terminar sin incremento. 
      Revísate el <a href="#practice/off"><b>destierro</b></a> en su segmento.`,
        ],
        en: [
          `101|End your turns on hex-shaped tiles—
      or <a href="#practice/off">off-board</a> beyond the shore.
      Draw the card atop the pile, 
      and your turn will be no more. 
      You may need to first repile:
      shuffle what was spent before.`,
          `117|Hands should not exceed nine cards.
      Anyone who’s caught discards.`,
          `121.5|Off the board there's no reward.
      See the rules about <a href="#practice/off"><b>off-board</b></a>.`,
        ],
      }),
    ),
  },
];

export default turnSections;
