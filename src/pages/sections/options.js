import Copy from "../../../lib/Copy.js";
import versify from "../../aux/versify.js";

const optionalSections = [
  {
    h4: Copy.text({
      es: "Finales",
      en: "Endings",
    }),
    section: [
      {
        h5: Copy.text({
          es: "+ Partida corta",
          en: "+ Rabbits Hold’em",
        }),
        p: versify(
          Copy.text({
            es: `La búsqueda de cartas se aligera,
            si no hay que regresarlas al castillo.
            Si adquieres de tus nobles la tercera,
            descansa por un turno decisivo.
            Te quedas con tus cartas y por fuera;
            redúcelas a un máximo de cinco.
            Los tríos al final se consideran:
            <a onclick="popUp('endings', event)">tribales superando a los sencillos<a>.
            Las cartas numerales se contemplan
            si empatan en el orden recibido;
            se suman los valores que contengan,
            y veinte por un doble es añadido.`,
            en: `For a quick <b>Jack Rabbits</b> match,
            end before the courts arrive.
            Once you hold three royal cards,
            bring the cards you hold to five.
            Step off-board and simply watch—
            others get one turn to strive.
            Rank each court by rising match:
            from the <a onclick="popUp('endings', event)">simple to the tribe</a>.
            Number cards may boost the ranks,
            if you have to break a tie;
            higher cards mean higher marks,
            but a pair beats single high.`,
          }),
        ),
      },
      {
        h5: Copy.text({
          es: "± Objetivo tríada",
          en: "± Triad Objective",
        }),
        p: versify(
          Copy.text({
            es: `Un reto que al <a onclick="popUp('endings', event)">tribal</a> se le aproxima:
        tus nobles con la letra repetida.`,
            en: `Match three nobles by their letter.
            Only <a onclick="popUp('endings', event)">tribal courts</a> are rarer.`,
          }),
        ),
      },
    ],
  },
  {
    h4: Copy.text({
      es: "Desafíos",
      en: "Challenges",
    }),
    section: [
      {
        h5: Copy.text({
          es: `+ Ciudadela Avanzada`,
          en: `+ Advanced Citadel`,
        }),
        p: versify(
          Copy.text({
            es: `Si eliges la <a class="pop" onclick="popUp('advancedCitadel', event)">carátula de atrás</a>:
              canjeas lo que quieras con diamantes;
              cuestionas corazones al entrar;
              y vuelas, con cualquiera en el restante.`,
            en: `With the citadel <a class="pop" onclick="popUp('advancedCitadel', event)">flipped over</a>,
              buy with diamonds any loot,
              vet with hearts and fly with clovers—
              shortfall's paid with any suit.`,
          }),
        ),
      },
      /*
      {
        h5: Copy.text({
          es: "+ Ases Ambivalentes",
          en: "+ Ambivalent Aces",
        }),
        p: versify(
          Copy.text({
            es: `Elige los valores de tus ases,
        que cuentan por un <b>1</b> o por un <b>11</b>,
        ya sea en el momento en que los gastes
        o incluso en el momento que los compres.`,
            en: `Count their value as <b>11</b>,
      any time you play an <b>A</b>ce.
      Or a <b>1</b> when it's deserving—
      lottery or marketplace.`,
            es: `El as que dosembolses o que compres
            eliges si es un <b>1</b> o es un <b>11</b>.`,
            en: `You may play them as <b>11</b>. 
            Or assume a <b>1</b> to play them.`,
          }),
        ),
      },
      */
      {
        h5: Copy.text({
          es: "- Ases Capitales",
          en: "- Capital Aces",
        }),
        p: versify(
          Copy.text({
            es: `El as que de primero desembolses,
        descártalo y consérvalo en tu frente;
        pues éste se valora por un <b>11</b>
        y solo por un <b>1</b> tus siguientes.`,
            en: `Your first <b>A</b>ce is worth <b>11</b>,
        and the rest you'll use are <b>1</b>s.
        As a record that it’s spent then, 
        keep it laid before your hands.`,
          }),
        ),
      }, 
      {
        h5: Copy.text({
          es: "± Cartas Cortas",
          en: "± Tight Suits",
        }),
        p: versify(
          Copy.text({
            es: `Se juega con un palo por conejo
      y un <a class="pop" onclick="popUp('roadTiles', event)">set de carreteras</a> a su vez.
      Con tres participantes, por ejemplo,
      retírales un palo con un set.`,
            en: `Have as many suits as players—
      royals, pips and tiles reduced. 
      Say there's only three contenders, 
      then remove <a class="pop" onclick="popUp('roadTiles', event)">a set</a> and suit.`,
          }),
        ),
      }, /*{
    h5: Copy.text({
      es: "Capitales adicionales",
      en: "Additional capital",
    }),
    p: versify(Copy.text({
      es: `Los <b>ases capitales</b> que se exponen
        se cuentan por un <b>1</b> permanente.
        Si el palo que precisas corresponde,
        lo añades del que tienes en tu frente.`,
      en: `When you play <b>capital Aces</b>,
        add a stable bonus tip.
        At the suit-appropriate places,
        they will grant an extra pip.`,
    })),
  }*/,
    ],
  },
  {
    h4: Copy.text({
      es: "Cuentas",
      en: "Accounts",
    }),
    section: [
      {
        h5: Copy.text({
          es: "+ Lotería Gorda",
          en: "+ Windfall Lottery",
        }),
        p: versify(
          Copy.text({
            es: `Te premia por aciertos demostrados.
        Duplica con un doble de los dados.`,
            en: `Grant all matching cards you hold.
        Double gains per double rolled.`,
          }),
        ),
      },
      {
        h5: Copy.text({
          es: "- Manos Extralimitadas",
          en: "- Overtaxed Hands",
        }),
        p: versify(
          Copy.text({
            es: `Las cartas se tendrán en escasez.
        Se cuenta con un máximo de seis.`,
            en: `Trim the cards you hold on to. 
        Up to six you may accrue. `,
          }),
        ),
      },
      {
        h5: Copy.text({
          es: "± Excedente Expropiado",
          en: "± Seized Surplus",
        }),
        p: versify(
          Copy.text({
            es: `Cuidado de excederte en lo que tomas.        
        Quienquiera que lo note te lo roba.`,
            en: `Don't get caught with cards abound.
        Your revealer robs you down.`,
          }),
        ),
      },
      {
        h5: Copy.text({
          es: "- Valores Patriarcales",
          en: "- Patriarchal values",
        }),
        p: versify(
          Copy.text({
            es: `Valoras a los ases por <b>14</b>;
        los reyes, es por <b>13</b> que valoras;
        las reinas, subvalóralas por <b>12</b>;
        y es <b>11</b> (menos precio) por las jotas.`,
            en: `Have unequal value levels:
        <b>A</b>ce then <b>K</b>ing then <b>Q</b>ueen then <b>J</b>ack—
        from <b>14</b> until <b>11</b>—
        contemplate why this is whack.`,
          }),
        ),
      },
      /*}, {,{
      h5__: Copy.text({
        es: "Tablero Urbano",
        en: "Urban Board",
      }),
      p__: versify(Copy.text({
        es: `Conecta los hexágonos directo,
        y olvídate <a class="pop" onclick="popUp('roadTiles')">de rombos y de triángulos</a>;
        la falta de traslado en los trayectos
        hará que se incrementen los obstáculos.`,
        en: `To play this version correctly,
        make a land of shorter miles,
        connecting hexes directly
        and removing all <a class="pop" onclick="popUp('roadTiles')">road tiles</a>.`,
      }))
      },*/
    ],
  },/*
  {
    h4: Copy.text({
      es: "Potencias",
      en: "Boosts",
    }),
    section: [
      {
        h5_spades: Copy.text({
          es: "± Picas Potenciadas",
          en: "± Spades Boost",
        }),
        p: versify(
          Copy.text({
            es: `Se juega con un palo por conejo
      y un <a class="pop" onclick="popUp('roadTiles', event)">set de carreteras</a> a su vez.
      Con tres participantes, por ejemplo,
      retírales un palo con un set.`,
            en: `Have as many suits as players—
      royals, pips and tiles reduced. 
      Say there's only three contenders, 
      then remove <a class="pop" onclick="popUp('roadTiles', event)">a set</a> and suit.`,
          }),
        ),
      },
      {
        h5_clubs: Copy.text({
          es: "+ Tréboles Potenciados",
          en: "+ Clovers Boost",
        }),
        p: versify(
          Copy.text({
            es: `Las plazas, Ciudadela y los palacios
        se añaden al destino de los vuelos.
        Podrás aterrizar en los hexágonos,
        excepto por supuesto en el subsuelo.`,
            en: `When you fly from any tower, 
        find more places to touch down.
        Clubs expand their landing power—
        any hex but underground.`,
          }),
        ),
      },
      {
        h5_hearts: Copy.text({
          es: "- Corazones Potenciados",
          en: "- Hearts Boost",
        }),
        p: versify(
          Copy.text({
            es: `Si llegas a un lugar con zanahoria,
            te pueden cuestionar por lo que tengas;
            pedir validación satisfactoria,
            tal como en los palacios de las reinas.`,
            en: `Any hex a carrot marks 
            is a palace all the while.
            Anyone may vet with hearts—
            check the guests that reach the tile.`,
          }),
        ),
      } {
    h5: Copy.text({
      es: "Zanahorias ventajosas",
      en: "Trailing Carrots",
    }),
    p: versify(Copy.text({
      es: `Podrás incrementar la travesía
        si está tu zanahoria en un lugar.
        Permite que, en el turno que visitas,
        te vayas sin tener que descansar.`,
      en: `Once your carrot’s been in place,
        you won't need to wait around.
        Royals claimed provide a trace—
        you may leave in the same round.`,
    })),
  },
    ],
  },*/
];

export default optionalSections;
