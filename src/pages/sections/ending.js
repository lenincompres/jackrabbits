import Copy from "../../../lib/Copy.js";
import versify from "../../aux/versify.js";
import MediaFigure from "../../elements/MediaFigure.js";

const endingSection = {
  h3: Copy.text({
    es: "Objetivo",
    en: "Objective",
  }),
  p: versify(
    Copy.text({
      es: `110.5|Serás protagonista del festejo 
      si aquí a la <i>Ciudadela</i> te regresas. 
      Te luces con las cartas del concejo: 
      tus tres representantes de nobleza.`,
      en: `109.5|Reach this <i>Citadel</i> again, 
      with three royal cards in hand.
      Be the first to seal the reign,
      hailed as champion of the land.`,
    }),
    new MediaFigure("citadel", {
      model: {
        height: '9.5em',
        onclick: e => popUp("citadel"),
      },
    }),
    Copy.text({
      es: `123.5|Tan pronto se repartan los conejos,
      consulta al colectivo de la mesa.
      Que escoja de lo simple a lo complejo
      la clase de final que le interesa:`,
      en: `124.5|But before the quest may start, 
      choose a challenge for the mission.
      Set its circle as a mark,
      for the trio's win condition:`,
    })),
  ul_exception: {
    dataOn: Copy.text({
      es: "31,83,138",
      en: "34,85,138",
    }),
    li: versify(Copy.text({
      es: [
        `<b>sencillo</b>: con reales cualesquiera;`, // .Ṡ.
        `<b>diverso</b>: que varíen en su palo;`, // .Ḋ.
        `<b>monárquico</b>: distintas en su letra;`, // KɈQ
        `<b>monárquico</b> y <b>diverso</b> combinado;`,
        `<b>tribal</b>: con las de palo que concuerda, 
        que al fin es desafiante de lograrlo.`,
      ],
      en: [
        `<b>simple</b>: any royal cards.`, // .Ṡ.
        `Or <b>diverse</b>: three different suits.`, // .Ḋ.
        `Or <b>monarchic</b>: <b>k</b>ing, <b>q</b>ueen, <b>j</b>ack.`, // KɈQ
        `Or <b>diverse</b>-<b>monarchic</b> too.`,
        `Or the <b>tribal</b>, which is hard:
        that’s the all-one-suit pursuit.`,
      ]
    })),
  }
};

export default endingSection;