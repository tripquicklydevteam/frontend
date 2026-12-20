import {
  Children,
  cloneElement,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';

const px = (value) => Number.parseFloat(value) || 0;

// Number of slides for this screen. breakpoints: [[width, slides], ...] = below that width
function slidesFor(show, breakpoints, list) {
  if (typeof show === 'function') return show(list);
  const match = [...breakpoints]
    .sort((a, b) => a[0] - b[0])
    .find(([width]) => window.innerWidth < width);
  return match ? match[1] : show;
}

/* Slider without any library (takes the place of jQuery Slick).
   Children must be <li> (or a component that passes className, style and inert to its <li>).
   The slick-* class names are kept so the existing CSS works as it is.
     show            slides on screen: a number (1.15 = peek of the next) or (listElement) => number
     breakpoints     [[1181, 4], [992, 3]]
     arrowsIn        element to put the arrows in (default: inside the slider)
     dotsBelow       show dots below this screen width */
export default function Slider({
  className,
  show,
  breakpoints = [],
  arrowsIn,
  dotsBelow = 0,
  speed = 300,
  children,
}) {
  const slides = Children.toArray(children);
  const listRef = useRef(null);
  const drag = useRef(null);
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [size, setSize] = useState({
    list: 0,
    slide: 0,
    gap: 0,
    visible: 1,
    dots: false,
  });

  // Keep the latest settings, so `measure` never has to change
  const settings = useRef({ show, breakpoints, dotsBelow });
  useLayoutEffect(() => {
    settings.current = { show, breakpoints, dotsBelow };
  });

  const measure = useCallback(() => {
    const list = listRef.current;
    const first = list?.querySelector('.slick-slide');
    if (!first) return;
    const now = settings.current;
    const visible = slidesFor(now.show, now.breakpoints, list) || 1;
    const style = getComputedStyle(first);
    let gap = px(style.marginLeft) + px(style.marginRight);
    if (style.boxSizing !== 'border-box') {
      gap += px(style.paddingLeft) + px(style.paddingRight);
      gap += px(style.borderLeftWidth) + px(style.borderRightWidth);
    }
    setSize({
      list: list.clientWidth,
      slide: list.clientWidth / visible,
      gap,
      visible,
      dots: window.innerWidth < now.dotsBelow,
    });
  }, []);

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    // also when the images arrive or the box itself changes size
    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(listRef.current);
    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [measure]);

  const total = size.slide * slides.length;
  const maxOffset = Math.max(0, total - size.list);
  const lastIndex = Math.max(0, Math.ceil(slides.length - size.visible - 0.01));
  const current = Math.min(index, lastIndex);
  const offset = Math.min(current * size.slide, maxOffset);
  const go = (to) => setIndex(Math.max(0, Math.min(lastIndex, to)));
  const canSlide = lastIndex > 0;

  // Drag with the mouse or a finger
  const onPointerDown = (event) => {
    if (!canSlide || event.button !== 0) return;
    drag.current = { x: event.clientX, id: event.pointerId, moved: false };
  };
  const onPointerMove = (event) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true;
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    if (state.moved) setDragX(dx);
  };
  const onPointerEnd = () => {
    const state = drag.current;
    if (!state) return;
    if (state.moved && Math.abs(dragX) > Math.min(60, size.slide / 4)) {
      go(
        current -
          Math.sign(dragX) * Math.max(1, Math.round(Math.abs(dragX) / size.slide)),
      );
    }
    setDragX(0);
    // let the click that follows the drag see `moved`, then forget the drag
    setTimeout(() => {
      drag.current = null;
    });
  };
  const onClickCapture = (event) => {
    if (drag.current?.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const arrow = (type, step, disabled) => (
    <button
      type="button"
      className={clsx(`slick-${type} slick-arrow`, disabled && 'slick-disabled')}
      aria-label={type === 'prev' ? 'Previous' : 'Next'}
      aria-disabled={disabled}
      onClick={() => go(current + step)}
    >
      {type === 'prev' ? 'Previous' : 'Next'}
    </button>
  );
  const prev = canSlide && arrow('prev', -1, current === 0);
  const next = canSlide && arrow('next', 1, current === lastIndex);
  const outside = arrowsIn !== undefined;

  return (
    <ul className={clsx(className, 'slick-initialized slick-slider')}>
      {!outside && prev}
      <div
        className={clsx('slick-list', dragX && 'dragging')}
        ref={listRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
      >
        <div
          className="slick-track"
          style={{
            width: total || undefined,
            transform: `translate3d(${dragX - offset}px, 0, 0)`,
            transition: dragX ? 'none' : `transform ${speed}ms ease`,
          }}
        >
          {slides.map((slide, i) => {
            const left = i * size.slide - offset;
            const isOutside =
              size.slide > 0 && (left <= 1 - size.slide || left >= size.list - 1);
            return cloneElement(slide, {
              className: clsx(slide.props.className, 'slick-slide'),
              style: { width: size.slide ? size.slide - size.gap : undefined },
              inert: isOutside, // slides off screen can't be reached with the keyboard
            });
          })}
        </div>
      </div>
      {!outside && next}
      {arrowsIn &&
        createPortal(
          <>
            {prev}
            {next}
          </>,
          arrowsIn,
        )}
      {size.dots && canSlide && (
        <li>
          <ul className="slick-dots">
            {Array.from({ length: lastIndex + 1 }, (_, i) => (
              <li key={i} className={clsx(i === current && 'slick-active')}>
                <button
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => go(i)}
                />
              </li>
            ))}
          </ul>
        </li>
      )}
    </ul>
  );
}
