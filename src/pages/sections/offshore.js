import Copy from "../../../lib/Copy.js";
import {
  suitStyle
} from "../../aux/color.js";
import versify from "../../aux/versify.js";
import CardExpanded from "../../elements/CardExpanded.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const offshoreSections = [{
  style: suitStyle(CardExpanded.SUIT.NB),
  h3_bells: Copy.text({
    es: "Campanas",
    en: "Bells",
  }),
  img: new MediaFigure("bells"),
  h4_bells: Copy.text({
    es: "Poner cartas en la mesa",
    en: "Put cards on the table",
  }),
  p: versify(Copy.text({
    es: `12.5|Separa bocabajo tus campanas,
      ni juegan de tu mano ni se cuentan. 
      Quienquiera que sospeche las que guardas,
      que pida revisarlas si te encuentra.
      Que pague con campanas por espiarlas,
      un palo por cualquiera que comprueba.
      Si alguna es de la marca equivocada,
      tu espía te denuncia y se la queda.`,
    en: `7|Keep your bells facedown aside—
      they won't play nor count in hand.
      Those in doubt may pay to spy
      if they meet you where you stand.
      They discard their bells to pry—
      let one card per pip be scanned.
      Scourers keep the ones they eye
      if these bear another brand.`
  })),
  h4_bells_: Copy.text({
    es: "Traslado al aislamiento",
    en: "Transfer to the x-isle",
  }),
  p_: versify(Copy.text({
    es: `56|Si pagas dondequiera y lo declaras,
    confina a tu rival al aislamiento:
    la torre de las cuevas conectadas
    que cobran con campanas por su acceso.
    Ninguno de los usos de campanas
    aplica en el subsuelo ni el destierro.`, 
    /* La marca de campanas es sagrada,
      se enfoca en el servicio y transparencia. */
    en: `51|Every bell cave leads to three—
    pay for transfer from your pile.
    There's a transfer by decree—
    you can cause someone's exile:
    pay wherever you may be—
    strand them on the tower tile.
    Not from underground or sea—
    both exempt from bells or trial.`
    /* 
    underground skip bells and trial. 
     */
  })),
}, {
  style: suitStyle(CardExpanded.SUIT.NA),
  h3_anchors: Copy.text({
    es: "Anclas",
    en: "Anchors",
  }),
  img: new MediaFigure("anchors"),
  h4_anchors: Copy.text({
    es: "Lastrar a la Nobleza",
    en: "Weigh Nobles Down",
  }),
  p: versify(Copy.text({
    es: `12.5|Es válido, con una de tus anclas,
      usarla al visitar a la nobleza.
      Poniéndola debajo de su carta,
      la sumas al valor con que se adquiera.
      Y encima la sujetas con tu marca: 
      dispón tu zanahoria en su cabeza.
      La carta que pusiste se descarta 
      si pagan por el noble o la liberas.`,
    en: `15|When you're visiting a tile,
      make its claim hard to achieve.
      Set your carrot on the aisle, 
      so the noble sits beneath.
      Raise its price in anchor style—
      one card added underneath.
      You'll discard it from this pile—
      when you want or if they leave.`,
  })),
  h4_anchors_: Copy.text({
    es: "Traslado mediante el Velero",
    en: "Transfer by Sailboat",
  }),
  p_: versify(Copy.text({
    es: `41|Si abordas por la vía del velero, 
      navégalo sin costo y libremente.
      Si pagas a la orilla del tablero, 
      lo mueves al que quieras de sus muelles;
      incluso a su mercado heterogéneo; 
      de ida te recoge si lo quieres.`,
      /* La marca de las anclas es pirata,
        los bandos y sus códigos de guerra. */
    en: `42.5|If you board the sailboat’s deck,
      sail her anywhere for free.
      If you pay at sea-bound treks, 
      ride with her or oversee;
      she must reach an anchor hex—
      block a road that meets the sea.
      Check the anchor tower’s specs—
      trade the suits as you decree.`,
  })),
}, {
  style: suitStyle(CardExpanded.SUIT.NS),
  h3_shells: Copy.text({
    es: "Conchas",
    en: "Shells",
  }),
  img: new MediaFigure("shells"),
  h4_shells: Copy.text({
    es: "Echar cartas al mar",
    en: "Cast to the deep",
  }),
  p: versify(Copy.text({
    es: `6|La gruta coralina de la costa
      se extiende del subsuelo en sus orillas.
      Podrás desembarcar si te transportas,
      pues cuenta con un puerto de visitas.
      También, al deshacerte de tus conchas, 
      las cambias por el doble de la pila.
      La cuenta de sus números se ignora;
      descártalas y el doble le retiras.`,
    en: `5|There’s a grotto underground,
      one that’s set when games begin.
      It’s a coastal landing ground—
      boats depart and venture in.
      You may draw when you're around,
      by discarding shells within:
      twice as many cards abound,
      let the pile provide therein.`,
  })),
  h4_shells_: Copy.text({
    es: "Traslado desde el mar",
    en: "Transfer from the Sea",
  }),
  p_: versify(Copy.text({
    es: `51.5|En turnos en que sales al destierro,
      si pagas con tus conchas en el mar,
      trasládate a su islote en el momento:
      su torre que se encuentra en altamar.
      Contempla que la barca de su puerto
      te ofrece navegarla sin pagar.`,
      /* La marca de las conchas es pirata,
        los bandos y sus códigos de guerra. */
    en: `44.5|If you pay with shells at sea, 
      you won't end your turn off-board. 
      You'll be rescued for that fee—
      wash ashore its tower's port.
      Reach this isle for a retreat,
      or a traveler's resort.
      Rest and leave from there for free— 
      ferried all across the board.`,
  })),
}, {
  style: suitStyle(CardExpanded.SUIT.NI),
  h3_icicles: Copy.text({
    es: "Carámbanos",
    en: "Icicles",
  }),
  img: new MediaFigure("icicles"),
  h4_icicles: Copy.text({
    es: "Deslizar el Témpano",
    en: "Tip the Iceberg",
  }),
  p: versify(Copy.text({
    es: `11|Conectas a su témpano glaciar,
      la torre que en las aguas se desliza,
      si muestras un carámbano al lanzar
      en donde tratarás la lotería.
      Si alcanza el resultado del azar
      o pagas lo <i>restante</i> de la cifra,
      conéctalo a un camino por el mar,
      si no, en el océano se aísla.`,
    en: `9|Tip the tower to the shore,
      when you roll from any piece.
      If you show a card before,
      and it matches or exceeds:
      bring to any road its port,
      otherwise it drifts at sea.
      If your card has fallen short,
      ice may pay the shortfall fee.`,
  })),
  h4_icicles_: Copy.text({
    es: "Traslado ante el vórtice",
    en: "Transfer over the Vortex",
  }),
  p_: versify(Copy.text({
    es: `56|Si pagas dondequiera con carámbanos,
      al vórtice le das un paradero.
      Retén sus visitantes, congelándolo;
      mas esto es imposible en el subsuelo.
      Si intentan escaparse del hexágono,
      saldrán precipitándose al destierro.`,
    en: `45|Pay from anywhere you please,
      and you may select a hex.
      Bring the vortex to that piece—
      where the blizzard traps its guests.
      Any renegade who flees
      goes off-board from its effects.
      Leave the underground in peace—
      it's no place where this affects.`,
  })),
}];

offshoreSections.forEach((section, i) => Song.addSong(section, i + 13));
offshoreSections.sort((a, b) => Song.indexes.indexOf(a.dataLyrics) - Song.indexes.indexOf(b.dataLyrics));

export default offshoreSections;
