import Copy from "../../../lib/Copy.js";
import { mixColor, shadeSongButton, suitStyle } from "../../aux/color.js";
import versify from "../../aux/versify.js";
import Card from "../../elements/Card.js";
import CardFloating from "../../elements/CardFloating.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const strategySections = [{
  style: suitStyle(Card.SUIT.D),
  img: new MediaFigure("diamonds"),
  h3_diamonds: Copy.text({
    es: "Diamantes",
    en: "Diamonds",
  }),
  h4_diamonds: Copy.text({
    es: "Comprar y vender",
    en: "Buy and sell",
  }),
  p: versify(Copy.text({
    es: `14.5|Los centros con las flechas de intercambio
      te ofrecen sus artículos en venta.
      Los puntos de sus palos descartados
      que allí por tus diamantes se canjean.
      O aceptan de cualquiera de los palos
      si el símbolo que indican es la estrella.`,
    en: `9|Bring discards back to the fold, 
      every <b>J</b>ack will sell its suit.
      Browse the lot their houses hold,
      where you may obtain this loot.
      Pay enough for what is sold;
      see the markings underfoot.
      Note the asterisk in bold—
      any suit at all will suit.`,
  })),
  /*
    h5: Copy.text({
      es: "+ Comercio Interpersonal",
      en: "+ Interpersonal Trades",
    }),*/
  p_0: versify(Copy.text({
    es: `36.5|También se mercadea de tu mano
    con alguien en el sitio en el que juegas. 
    Propones lo que quieras en un trato, 
    ya sea que le compres o le vendas.
    El precio por diamante es acordado
    y ocultan en las manos las ofertas.
    A quien se le compruebe que ha engañado, 
    después del intercambio se destierra.`,
    en: `38.5|You may trade with diamond cards—
    offer, bargain, execute.
    Sell or buy what others guard,
    on your turn where both set foot.
    Never show your hand’s rewards—
    strike a deal beyond dispute.
    If what's traded proves a farce,
    swindlers get the off-board boot.`,
  })),
}, {
  style: suitStyle(Card.SUIT.H),
  img: new MediaFigure("hearts"),
  h3_hearts: Copy.text({
    es: "Corazones",
    en: "Hearts",
  }),
  h4_hearts: Copy.text({
    es: "Probar tu nobleza",
    en: "Prove Your Nobility",
  }),
  p: versify(Copy.text({
    es: [
      `8|Anúnciate en la entrada de las reinas,
      permite que la mesa se cuestione.
      Te esperan con su carta de nobleza
      o un mínimo de seis en corazones.
      Te expulsan al destierro si te retan
      y niegas que la mesa se cerciore.`,
      `37.5|Mas antes de mostrar tus pertenencias,
      enfrentas a cualquiera que se opone.
      Que muestre de primero por su cuenta
      lo mínimo de aquellas condiciones.
      Pues pierde lo mostrado y se destierra
      si pruebas que te acusa sin razones.
      Tampoco se permiten exigencias
      de quien en el destierro las expone.`,
      /*
      Anúnciate en hexágonos de reinas
      y en donde zanahorias los decoren.
      */
    ],
    en: [
      `10.5|Any player may contest, 
      as you reach a queen’s own throne:
      “Show six points to prove you're blest,
      adding hearts from cards you own.”
      Or proceed like honored guest, 
      if your carrot marks this zone.
      Those off-board may not protest—
      they’re not fit to cast a stone.`,
      `41|Those who doubt your worth in cards
      must be first to prove their own.
      Even standing far apart,
      let their card or hearts be known.
      If you prove at least six hearts, 
      they'll discard the cards they've shown.
      Either one proved wrong departs—
      off the board the meddler's thrown.`, 
      /*
      Guests arriving may be pressed
      at a queen or carrot’s throne:
      */
    ]
  })),
}, {
  style: suitStyle(Card.SUIT.C),
  img: new MediaFigure("clubs"),
  h3_clubs: Copy.text({
    es: "Tréboles",
    en: "Clovers",
  }),
  h4_clubs: Copy.text({
    es: "Echar a volar",
    en: "Dare to Fly",
  }),
  p: versify(Copy.text({
    es: [
      `8.5|Presentas en la torre un pasaporte,
      un trébol al lanzar la <b>lotería</b>.
      Tendrás la <b>travesía</b> por las torres
      si no lo sobrepasa lo que tiras.
      Igual el pasaporte lo recoges
      y el premio si un acierto se confirma.`,
      `32.5|Si el tiro sobrepasa lo que expones,
      te vas a desterrar en las orillas.
      O pagas el <i>restante</i> que le sobre,
      logrando completar la <b>travesía</b>.
      Se cubre el resultado que te cobren
      con palos de la torre de partida.
      Si el símbolo es de tréboles entonces,
      tu propio pasaporte serviría.`
      /*
      visitas un destino en exteriores
      ...
      Si el trébol es el palo de la torre, 
      */
    ],
    en: [
      `12.5|Show one card before you roll,
      kings will launch a craft that flies.
      Name another king as goal,
      if it beats the dice or ties. 
      Crash off-board if short at all—
      play the <b>lottery</b> likewise.
      Be the <b>journey</b> flight or fall,
      tumblers keep the card that tries.`,
      `46|Make your flight and don’t fall off,
      if you pay to reach the dice. 
      Count how far your card was off—
      pay this shortfall to suffice. 
      Note the tower you leaped off, 
      just the suit from there applies.
      You may trade the shown card off—
      where the clubs befit the price.`,
      /*
      Name a surface hex as goal,
      */
    ]
  })),
}, {
  style: suitStyle(Card.SUIT.S),
  img: new MediaFigure("spades"),
  h3_spades: Copy.text({
    es: "Picas",
    en: "Spades",
  }),
  h4_spades: Copy.text({
    es: "Lanzar un ataque",
    en: "Pick a Fight",
  }),
  p: versify(Copy.text({
    es: [
      `11.5|Asalta en un combate sin empates
      a quien en el hexágono descansa.
      Se lucha superando los ataques,
      sumándose las picas descartadas.
      Y cuando se terminen los avances,
      destierra a la persona derrotada.`,
      `37|Si ganas el combate que empezaste,
      procedes al asalto de sus cartas.
      Le robas la primera que arrebates,
      a ciegas deberás seleccionarla.
      Te toca el <b>incremento</b> y que la marques,
      si robas y la carta es de monarca.
      También elegirás la que descartes
      si acaso de las nobles es tu cuarta.`,
    ],
    en: [
      `14.5|You may steal a card at random,
      kicking someone off the board. 
      You must meet to seize their item, 
      use your spades to wield a sword.
      Both go back and forth in tandem,
      adding spades to beat what's scored.
      When no cards are played to sum them, 
      then the fumbler's kicked off-board.`,
      `42|Note that tying scores is barred,
      and discard the spades outpoured.
      If your target wins the war,
      they can’t steal a card you hoard.
      If you steal a royal card,
      set the <b>acquisition</b> forth:
      place your carrot as the mark—
      give one up if it’s your fourth.`,
    ]
  })),
}];

strategySections.forEach((section, i) => Song.addSong(section, i + 4));
strategySections.sort((a, b) => Song.indexes.indexOf(a.dataLyrics) - Song.indexes.indexOf(b.dataLyrics));

export default strategySections;