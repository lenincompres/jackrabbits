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
    es: "Poner sobre la mesa",
    en: "Put on the table",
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
    es: "Traslado hacia el exilio",
    en: "Transfer upon Summons",
  }),
  p_: versify(Copy.text({
    es: `56|Si pagas dondequiera y lo declaras,
    confina a tu rival al aislamiento.
    Su torre es la de cuevas conectadas
    que cobran con campanas por su acceso.
    Ninguno de los usos de campanas
    aplica en el subsuelo ni el destierro.`, 
    /* La marca de campanas es sagrada,
      se enfoca en el servicio y transparencia. */
    en: `51|Every bell cave leads to three—
    pay for transfer from your pile.
    There's a transfer by decree—
    you can cause someone's exile.
    Pay wherever you may be—
    strand them on the marked X isle.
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
    es: "Llevar un lastre",
    en: "Weigh them down",
  }),
  p: versify(Copy.text({
    es: `12.5|Es válido con una de tus anclas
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
    en: "Transfer via Sailboat",
  }),
  p_: versify(Copy.text({
    es: `41|Si abordas por la vía del velero, 
      navégalo sin costo y libremente.
      Si pagas a la orilla del tablero, 
      lo mueves al que quieras de sus muelles.
      Incluso a su mercado heterogéneo
      te lleva en el trayecto si lo quieres.`,
      /* La marca de las anclas es pirata,
        los bandos y sus códigos de guerra. */
    en: `42.5|If you board the sailboat’s deck,
      sail her anywhere for free.
      If you pay at sea-bound treks, 
      ride with her or oversee.
      She must reach an anchor hex—
      block a road that meets the sea.
      Maybe check the tower’s specs—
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
    es: "Echar al mar",
    en: "Cast to the deep",
  }),
  p: versify(Copy.text({
    es: `6|La gruta coralina de la costa
      se extiende del subsuelo en sus orillas.
      Podrás desembarcar si te transportas,
      pues cuenta con un puerto de visitas.
      También es el destino de tus conchas: 
      las cambia por el doble de la pila.
      La cuenta de sus números se ignora;
      descártalas y el doble le retiras.`,
    en: `5|There’s a grotto underground,
      one that’s set when games begin.
      It’s a coastal landing ground—
      boats depart and venture in.
      You may draw when you're around,
      by discarding shells within.
      Twice as many cards abound,
      let the pile provide therein.`,
  })),
  h4_shells_: Copy.text({
    es: "Traslado desde el mar",
    en: "Transfer at Sea",
  }),
  p_: versify(Copy.text({
    es: `51.5|En turnos en que sales al destierro,
      por conchas te rescatan en el mar.
      Tu pago te traslada en el momento
      y arribas a su torre en altamar.
      Contempla a la salida de su puerto
      la barca en la que viajas sin pagar.`,
      /* La marca de las conchas es pirata,
        los bandos y sus códigos de guerra. */
    en: `44.5|If you pay with shells at sea, 
      you will not end up off-board. 
      You'll be rescued for that fee—
      wash ashore its tower's port.
      Reach this cay for a retreat,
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
    es: "Tocar tierra firme",
    en: "Slide into place",
  }),
  p: versify(Copy.text({
    es: `11|Presentas un carámbano al lanzar
      en donde tratarás la <b>lotería</b>.
      Procedes si superas el azar
      o pagas lo <i>restante</i> de la cifra.
      Conectas a un camino por el mar
      su torre que en las aguas se desliza.
      Si queda diferencia sin pagar,
      la torre en el océano se aísla.`,
    en: `9|Tip the tower to the shore,
      when you roll from any piece.
      You must show a card before,
      one that matches or exceeds.
      Bring to any road its port,
      otherwise it drifts at sea.
      If your card has fallen short,
      you may pay the missing fee.`,
  })),
  h4_icicles_: Copy.text({
    es: "Traslado ante el vórtice",
    en: "Transfer over the Vortex",
  }),
  p_: versify(Copy.text({
    es: `56|Si pagas dondequiera con carámbanos,
      al vórtice le das un paradero.
      Retén sus visitantes invocándolo,
      mas nunca lo traslades al subsuelo.
      Si intentan escaparse del hexágono,
      saldrán precipitándose al destierro.`,
    en: `45|Pay from anywhere you please,
      and you may select a hex.
      Bring the vortex to that piece,
      have the blizzard trap its guests.
      Any renegade who flees
      goes off-board from its effects.
      Leave the underground in peace—
      it's no place where this affects.`,
  })),
}];

offshoreSections.forEach((section, i) => Song.addSong(section, i + 13));
offshoreSections.sort((a, b) => Song.indexes.indexOf(a.dataLyrics) - Song.indexes.indexOf(b.dataLyrics));

export default offshoreSections;
