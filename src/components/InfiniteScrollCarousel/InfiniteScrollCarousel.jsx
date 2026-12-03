// Vendored from @obinesto/react-infinite-scroll-carousel 1.0.6 (MIT, see LICENSE),
// which is no longer available on npm. Converted from the original TypeScript
// source; the lucide-react chevrons are swapped for the same icons from react-icons.
import { useEffect, useState, useRef } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import "./InfiniteScrollCarousel.css";

export function Carousel({
  items,
  renderItem,
  keyExtractor,
  scrollInterval = 3000,
  scrollAmount = 300,
  itemClassName = "",
  containerClassName = "",
  navigationButtonClassName = "",
  loadMoreThreshold = 5,
}) {
  const [displayItems, setDisplayItems] = useState([...items]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }, scrollInterval);

    return () => {
      clearInterval(timer);
    };
  }, [scrollInterval]);

  useEffect(() => {
    const effectiveThreshold = Math.max(1, Math.min(loadMoreThreshold, items.length));

    if (currentIndex > 0 && currentIndex >= displayItems.length - effectiveThreshold) {
      setDisplayItems((prevItems) => [...prevItems, ...items]);
    }

    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  }, [currentIndex, displayItems.length, items, scrollAmount, loadMoreThreshold]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="infinite-scroll-carousel-body">
      <section
        ref={scrollContainerRef}
        className={`infinite-scroll-carousel-container scroll-bar-hide ${containerClassName}`}
      >
        {displayItems.map((item, index) => (
          <div key={keyExtractor ? keyExtractor(item, index) : index} className={itemClassName}>
            {renderItem(item, index)}
          </div>
        ))}
      </section>

      <button
        type="button"
        title="arrow left"
        className={`infinite-scroll-carousel-nav-button left-position ${navigationButtonClassName}`}
        onClick={scrollLeft}
      >
        <LuChevronLeft size={24} />
      </button>
      <button
        type="button"
        title="arrow right"
        className={`infinite-scroll-carousel-nav-button right-position ${navigationButtonClassName}`}
        onClick={scrollRight}
      >
        <LuChevronRight size={24} />
      </button>
    </div>
  );
}
