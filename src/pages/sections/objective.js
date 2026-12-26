import Copy from "../../../lib/Copy.js";
import versify from "../../aux/versify.js";
import MediaFigure from "../../elements/MediaFigure.js";

const objectiveSection = {
  media: new MediaFigure("citadel", {
    model: {
      height: Copy.text({
        es: "9.5em",
        en: "9em",
      }),
      onclick: (e) => popUp("citadel"),
    },
  }),
  h3: Copy.text({
    es: "Objetivo",
    en: "Objective",
  }),
  p: versify(
    Copy.text({
      es: [
        `109|
        Serás protagonista del festejo 
        si aquí a la <i>Ciudadela</i> te regresas 
        y muestras en tus manos un concejo 
        con tres representantes de nobleza.`,
        `122.5|
        Tan pronto se repartan los conejos,
        presenta las opciones a la mesa.
        Que escoja de lo simple a lo complejo
        la clase de concejo que interesa:`,
      ],
      en: [
        `109.5|
        Reach the <i>Citadel</i> again, 
        with three royal cards in hand.
        Be the first to seal the reign,
        hailed as champion of the land.`,
        `124.5|
        But before the quest may start, 
        choose a pattern for the mission.
        Set its circle as a mark,
        for the trio's win condition:`,
      ],
    }),
  ),
  ul_exception: {
    dataOn: Copy.text({
      es: "28.5,81.5,136.5",
      en: "34,85,138",
    }),
    li: versify(
      Copy.text({
        es: [
          `<b>Sencillo</b>: con reales cualesquiera;`,
          `<b>diverso</b>: que varíen en su palo;`,
          `<b>monárquico</b>: distintas en su letra;`,
          `<b>monárquico</b> y <b>diverso</b> combinado;`,
          `<b>tribal</b>: con las de palo que concuerda, 
        que al fin es desafiante de lograrlo.`,
        ],
        en: [
          `<b>Simple</b>: any royal cards.`,
          `Or <b>diverse</b>: three different suits.`,
          `Or <b>monarchic</b>: <b>k</b>ing, <b>q</b>ueen, <b>j</b>ack.`,
          `Or <b>diverse</b>-<b>monarchic</b> too.`,
          `Or the <b>tribal</b>: suits that match.`,
        ],
      }),
    ),
  },
  p_: versify(`49.5,100.5,154|Pick a suitable pursuit.`),
};

export default objectiveSection;
