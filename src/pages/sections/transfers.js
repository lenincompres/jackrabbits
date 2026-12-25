import Copy from "../../../lib/Copy.js";
import imgCropStyle from "../../aux/imgCropStyle.js";
import versify, {
  classifyChars
} from "../../aux/versify.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const transferSections = [{
  a_button_play_song: Song.List[3].btn,
  h3: Copy.text({
    es: "Traslados",
    en: "Transfers",
  }),
  p: versify(Copy.text({
    es: `2.5|Es gratis desplazarte a los hexágonos
      si sigues por los vínculos continuos.
      Incluso las montañas por debajo,
      se cruzan con sus túneles gratuitos.
      Se pagan solamente los traslados,
      marcados a mitad de los polígonos.
      El <a onclick="popUp('price')"><b>precio</b></a> es el fijado por los dados
      y pagas con las cartas de sus símbolos.`,
    en: `2|You must venture on the paths
      to move freely on your round.
      This includes the underpass,
      found in mountains farther down.
      Other moves demand the <a onclick="popUp('price')"><b>price</b></a>,
      paid in suits upon the ground.
      Pay the total on your dice—
      that's the minimum amount.`,
  })),
  h4: Copy.text({
    es: classifyChars("Entre vericuetos", "clubs", "spades", " hearts"),
    en: classifyChars("Across Trailways", "clubs", "spades", " hearts"),
  }),
  p_: versify(Copy.text({
    es: `25|Los bosques, las montañas y los ríos,
      se encuentran con sus símbolos abajo.
      Permiten que te cambies de camino
      cruzando por el centro en un atajo.
       <a onclick="popUp('price')">Si pagas</a> con cualquiera de los símbolos,
      te cambias del camino que te trajo.`,
    en: `30.5|At the mountains, rivers, woods,
      two roads lie not far apart.
      You may hike between these two,
      cutting through the middle part.
      <a onclick="popUp('price')">Pay with cards</a> and mind the suits—
      note the club, the spade and heart.`,
  })),
  img: new MediaFigure("roads", {
    img: imgCropStyle("17rem", "5.5rem", "left"),
  }),
}, {
  h4: Copy.text({
    es: classifyChars("Desde mercaderes",  "spades", "diamonds"),
    en: classifyChars("From Merchants",  "spades", "diamonds"),
  }),
  p: versify(Copy.text({
    es: `46|<a onclick="popUp('price')">Si pagas</a> en los cruces triangulares, 
      trasládate por aguas o por tierras.
      Por tierra galopando sin pararte,
      moviéndote a la pieza que prefieras.
      Por agua navegando por los mares
      y arribas por alguna carretera.
      Se zarpa solamente de su calle
      si linda con un lado a las afueras.
      Los cruces te trasladan al instante,
      partiendo tras el pago que les dieras.`,
    en: `49.5|Stationed where the road is forked,
      there's a horse and boat to ride. 
      Reach a place across the board,
      over tiles at gallop stride.
      Or select a road to port,
      gliding on the seas outside.
      Landlocked merchants can’t launch boats,
      since they're not by the seaside.
      Merchants send you from their post,
      once  you <a onclick="popUp('price')">pay what dice decide</a>.`,
  }), {
    tag: "h4",
    html: Copy.text({
      es: classifyChars("Con comodines", "hearts", "diamonds"),
      en: classifyChars("With Jokers",  "hearts", "diamonds"),
    }),
  }, Copy.text({
    es: `74|Un jóker se te otorga de pasaje,
       <a onclick="popUp('price')">si pagas</a> al pasar por las tabernas.
      Lo sueltas de tu mano al trasladarte,
      moviéndote en el turno que lo quieras.`,
    en: `79|Taverns let you <a onclick="popUp('price')">pay the cost</a>
      for a ride you set aside.
      Hold a joker card they host,
      to release and claim their ride.`,
  })),
  img: new MediaFigure("roads", {
    img: imgCropStyle("17rem", "5.5rem"),
  }),
}, {
  h4: Copy.text({
    es: classifyChars("Por madrigueras",  "clubs", "diamonds"),
    en: classifyChars("Down Rabbit holes",  "clubs", "diamonds"),
  }),
  p: versify(Copy.text({
    es: `89|<a onclick="popUp('price')">Si pagas</a> en la entrada de las cuevas,
      saldrás por la que quieras de inmediato.
      Si quieres evitarte lo que cuesta,
      detente en el <a class="pop" onclick="popUp('underground', event)"><i>subsuelo</i></a> por un rato.
      De allí la <b>travesía</b> que renuevas
      la inicias por la cueva de tu agrado.`,
    en: `89.5|<a onclick="popUp('price')">Pay to travel</a> cave to cave, 
      use this trick to hop around. 
      But if you prefer to save, 
      pay a visit <a class="pop" onclick="popUp('underground', event)"><i>underground</i></a>.
      There the travel fee they waive— 
      hop on out the coming round.`,
  })),
  a: {
    name: "basic/off",
  },
  h3: {
    html: Copy.text({
      es: "Destierro",
      en: "Off-board",
    })
  },
  p_: versify(Copy.text({
    es: `110|
      Se pueden alcanzar las madrigueras
      cayendo de un camino a las orillas.
      Olvida el <b>incremento</b> si salieras
      y acaba con el turno a la deriva.
      Mantén la <b>lotería</b> en las afueras, 
      de donde partirá la <b>travesía</b>.
      Dirígete al <a class="pop" onclick="popUp('underground', event)"><i>subsuelo</i></a> en el que esperas
      y eliges a la vuelta la salida.`,
    en: `108|
      You may venture off the board,
      on a road that leads outbound.
      End your <b>journey</b> overboard,
      where no <b>increment</b> is found.
      Next your <b>lottery</b>'s off-board,
      and you'll <b>journey</b> <a class="pop" onclick="popUp('underground', event)"><i>underground</i></a>!
      There your <b>increment</b>’s restored—
      leave through any cave next round.`,
  })),
  figure: new MediaFigure("roads", {
    img: imgCropStyle("17rem", "5.5rem", "right"),
  }),
}];

export default transferSections;