import Cover from "./sections/Cover";
import Story from "./sections/Story";
import Families from "./sections/Families";
import Calendar from "./sections/Calendar";
import Events from "./sections/Events";
import Gallery from "./sections/Gallery";
import Lightbox from "./sections/Lightbox";
import DressCode from "./sections/DressCode";
import Rsvp from "./sections/Rsvp";
import Wishes from "./sections/Wishes";
import Gift from "./sections/Gift";

export default function InviteView({ c }) {
  return (
    <>
      <Cover c={c} />
      <Story c={c} />
      <Families c={c} />
      <Calendar c={c} />
      <Events c={c} />
      <Gallery c={c} />
      <Lightbox c={c} />
      <DressCode c={c} />
      <Rsvp c={c} />
      <Wishes c={c} />
      <Gift c={c} />
    </>
  );
}
