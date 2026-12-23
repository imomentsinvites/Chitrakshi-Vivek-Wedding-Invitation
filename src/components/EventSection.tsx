
import { useEffect, useRef } from "react";
import type { WeddingEvent } from "../data/events";

const eventImageById: Record<string, string> = {
  kirtan: "kirtan",
  sagan: "sagan",
  bhatt: "bhatt",
  cocktail: "cocktail",
  haldi: "haldi",
  mehndi: "mehndi",
  lagan: "lagan",
  samaroh: "samaroh",
};

export default function EventSection({ event }: { event: WeddingEvent }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const imageName = eventImageById[event.id];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Retry when the event becomes visible again.
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <section
      className={`event-scene event-${event.id}`}
      id={event.id}
    >
      {imageName && (
        <div className="event-image-blend">
          <video
            ref={videoRef}
            className="event-poster-image"
            src={`${import.meta.env.BASE_URL}images/scenes/${imageName}.mp4`}
            poster={`${import.meta.env.BASE_URL}images/scenes/${imageName}.jpg`}
            autoPlay
            muted
            defaultMuted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-label={`${event.title} event invitation`}
          />
        </div>
      )}
    </section>
  );
}
