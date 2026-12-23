
import type { WeddingEvent } from "../data/events";

const eventImageById: Record<string, string> = {
  kirtan: "kirtan.jpg",
  sagan: "sagan.jpg",
  bhatt: "bhatt.jpg",
  cocktail: "cocktail.jpg",
  haldi: "haldi.jpg",
  mehndi: "mehndi.jpg",
  lagan: "lagan.jpg",
  samaroh: "samaroh.jpg",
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
          <img
            className="event-poster-image"
            src={`${import.meta.env.BASE_URL}images/scenes/${imageName}`}
            alt={`${event.title} event invitation`}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}
    </section>
  );
}
