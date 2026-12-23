
import type { WeddingEvent } from "../data/events";

const eventImageById: Record<string, string> = {
  kirtan: "kirtan.mp4",
  sagan: "sagan.mp4",
  bhatt: "bhatt.mp4",
  cocktail: "cocktail.mp4",
  haldi: "haldi.mp4",
  mehndi: "mehndi.mp4",
  lagan: "lagan.mp4",
  samaroh: "samaroh.mp4",
};

export default function EventSection({ event }: { event: WeddingEvent }) {
  const imageName = eventImageById[event.id];

  return (
    <section
      className={`event-scene event-${event.id}`}
      id={event.id}
    >
      {imageName && (
        <div className="event-image-blend">
        <video
          className="event-poster-image"
          src={`${import.meta.env.BASE_URL}images/scenes/${imageName}`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label={`${event.title} event invitation`}
        />
        </div>
      )}
    </section>
  );
}
