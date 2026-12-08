import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const BOOKING_URL = "https://booking.hotelpms.ru/b1a42b";

const HotelPmsWidget = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="w-full" style={{ minHeight: "800px" }}>
      {visible ? (
        <iframe
          src={BOOKING_URL}
          title="Онлайн-бронирование апартаментов"
          className="w-full h-[800px] border-0 rounded-lg bg-card"
          loading="lazy"
        />
      ) : (
        <div className="w-full h-[800px] bg-secondary/20 animate-pulse rounded-lg" />
      )}
      <p className="mt-4 text-center">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary hover:underline"
        >
          Открыть бронирование в новом окне
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </p>
    </div>
  );
};

export default HotelPmsWidget;
