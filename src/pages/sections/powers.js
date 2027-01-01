import Copy from "../../../lib/Copy.js";
import { mixColor, shadeSongButton, suitStyle } from "../../aux/color.js";
import versify from "../../aux/versify.js";
import Card from "../../elements/Card.js";
import CardFloating from "../../elements/CardFloating.js";
import MediaFigure from "../../elements/MediaFigure.js";
import Song from "../../elements/Song.js";

const powerSections = [
  {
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
    p: versify(
      Copy.text({
        es: `14.5|
        Los centros con las flechas de intercambio
        te ofrecen sus artículos en venta.
        Los puntos de sus palos descartados
        que allí por tus diamantes se canjean.
        O aceptan de cualquiera de los palos
        si el símbolo que indican es la estrella.`,
        en: `9|
        Bring discards back to the fold, 
        every <b>J</b>ack will sell its suit.
        Browse the lot their houses hold,
        where you may obtain this loot.
        Pay enough for what is sold—
        see the markings underfoot.
        Note the asterisk in bold—
        any suit at all will suit.`,
      }),
    ),
    /*
    h5: Copy.text({
      es: "+ Comercio Interpersonal",
      en: "+ Interpersonal Trades",
    }),*/
    p_0: versify(
      Copy.text({
        es: `36|
        También se mercadea de tu mano 
        con alguien en el sitio en el que juegas. 
        Propones lo que quieras en un trato, 
        ya sea que le compres o le vendas.
        El precio por diamante es acordado
        y ocultan en las manos las ofertas.
        A quien se le compruebe que ha engañado, 
        después del intercambio se destierra.`,
        en: `36|
        You may trade with diamond cards—
        offer, bargain, execute.
        Sell or buy what others guard,
        on your turn where both set foot.
        Never show your hand’s rewards—
        strike a deal beyond dispute.
        If what's traded proves a farce,
        swindlers get the off-board boot.`,
      }),
    ),
  },
  {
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
    p: versify(
      Copy.text({
        es: [
          `12|
        Anúnciate en hexágonos de reinas
        y en donde zanahorias los decoren.
        Te esperan con su carta de nobleza
        o un mínimo de seis en corazones.
        Te expulsan al destierro si te retan
        y niegas que la mesa se cerciore.`,
          `40.5|
        Mas antes de mostrar tus pertenencias,
        enfrentas a cualquiera que se opone.
        Que muestre de primero por su cuenta
        lo mínimo de aquellas condiciones.
        Pues pierde lo mostrado y se destierra
        si pruebas que te acusa sin razones.
        Tampoco se permiten exigencias
        de quien en el destierro las expone.`,
        ],
        en: [
          `10.5|
        Guests arriving may be pressed
        at a queen or carrot’s throne:
        “Show six points to prove you're blest,
        adding hearts from cards you own.”
        Or proceed like honored guest, 
        if your carrot marks this zone.
        Those off-board may not protest—
        they’re not fit to cast a stone.`,
          `39.5|
      Yet who doubts your worth in cards
      must be first to prove their own.
      Even standing far apart,
      let their card or hearts be known.
      If you prove at least six hearts, 
      they'll discard the cards they've shown.
      Either one proved wrong departs—
      off the board the meddler's thrown.`,
        ],
      }),
    ),
  },
  {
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
    p: versify(
      Copy.text({
        es: [
          `12.5|
          Presentas a los reyes en las torres,
          un trébol al lanzar la <b>lotería</b>.
          Y eliges un destino en exteriores
          si no lo sobrepasa lo que tiras.
          La carta que mostraste la recoges
          y el premio si un acierto se confirma.`,
          `36.5|
          Si el tiro sobrepasa lo que expones,
          te vas a desterrar en las orillas.
          O pagas el <i>restante</i> que le sobre,
          logrando completar la <b>travesía</b>.
          Se cubre el resultado que te cobren
          con palos de la torre de partida.
          Si el símbolo es de tréboles entonces, 
          la carta que mostraste serviría.`,
        ],
        en: [
          `11|
          From a king before you roll,
          show one card to cross the skies.
          Name a surface hex as goal
          if it beats the dice or ties. 
          Crash off-board if short at all—
          play the <b>lottery</b> likewise.
          Be the <b>journey</b> flight or fall,
          tumblers keep the card that tries.`,
          `44.5|
          Make your flight and don’t fall off,
          if you pay to reach the dice. 
          Count how far your card was off—
          pay this shortfall to suffice. 
          Note the tower you leaped off, 
          just the suit from there applies.
          You may trade the shown card off—
          where the clubs befit the price.`,
        ],
      }),
    ),
  },
  {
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
    p: versify(
      Copy.text({
        es: [
          `15.5|
      Asalta en un combate sin empates
      a quien en el hexágono descansa.
      Se lucha superando los ataques,
      sumándose las picas descartadas.
      Y cuando se terminen los avances,
      destierra a la persona derrotada.`,
          `40|Si ganas el combate que empezaste,
      procedes al asalto de sus cartas.
      Le robas la primera que arrebates,
      a ciegas deberás seleccionarla.
      Te toca el <b>incremento</b> y que la marques,
      si robas y la carta es de monarca.
      También elegirás la que descartes
      si acaso de las nobles es tu cuarta.`,
        ],
        en: [
          `7|
      You may steal a card at random,
      kicking someone off the board. 
      You must meet to seize their item, 
      use your spades to wield a sword.
      Both go back and forth in tandem,
      adding spades to beat what's scored.
      When no cards are played to sum them, 
      then the fumbler's kicked off-board.`,
          `34.5|
      Note that tying scores is barred,
      and discard the spades outpoured.
      If your target wins the war,
      they can’t steal a card you hoard.
      If you steal a royal card,
      set the <b>acquisition</b> forth:
      place your carrot as the mark—
      give one up if it’s your fourth.`,
        ],
      }),
    ),
  },
];

powerSections.forEach((section, i) => Song.addSong(section, i + 4));
powerSections.sort(
  (a, b) =>
    Song.indexes.indexOf(a.dataLyrics) - Song.indexes.indexOf(b.dataLyrics),
);

export default powerSections;
