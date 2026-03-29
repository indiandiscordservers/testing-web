import React, { useState, useRef, useEffect, useCallback } from "react";

/**
 * Slider constants
 */
const MIN_RANGE = 50;
const ROTATION_DEG = -2.76;
const THETA = ROTATION_DEG * (Math.PI / 180);
const COS_THETA = Math.cos(THETA);
const SIN_THETA = Math.sin(THETA);

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);

interface DragState {
  handle: "left" | "right";
  startX: number;
  startY: number;
  initialLeft: number;
  initialRight: number;
}

interface TextSliderProps {
  width: number;
  height?: number;
  handleSize?: number;
  label: string;
  onChange?: (data: { left: number; right: number; range: number }) => void;
}

/**
 * Two-handle slider that clips text with a rotated container.
 * Adapted for eCafe's gold/warm theme.
 */
function TextSlider({
  width: initialWidth,
  height = 70,
  handleSize = 28,
  label,
  onChange,
}: TextSliderProps) {
  const width = initialWidth > 0 ? initialWidth + 35 : 0;

  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(width);
  const [draggingHandle, setDraggingHandle] = useState<"left" | "right" | null>(
    null
  );
  const [dynamicRotation, setDynamicRotation] = useState(ROTATION_DEG);

  const leftRef = useRef(left);
  const rightRef = useRef(right);
  const dragRef = useRef<DragState | null>(null);

  useEffect(() => {
    leftRef.current = left;
    rightRef.current = right;
    onChange?.({ left, right, range: right - left });
  }, [left, right, onChange]);

  useEffect(() => {
    if (width > 0) {
      const handleMidpoint = (left + right) / 2;
      const sliderCenter = width / 2;
      const deviationFactor = (handleMidpoint - sliderCenter) / sliderCenter;
      const maxAdditionalTilt = 3;
      const newRotation = ROTATION_DEG + deviationFactor * maxAdditionalTilt;
      setDynamicRotation(newRotation);
    }
  }, [left, right, width]);

  useEffect(() => setRight(width), [width]);

  const startDrag = (handle: "left" | "right", e: React.PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      handle,
      startX: e.clientX,
      startY: e.clientY,
      initialLeft: leftRef.current,
      initialRight: rightRef.current,
    };
    setDraggingHandle(handle);
  };

  const moveDrag = useCallback(
    (e: PointerEvent) => {
      if (!dragRef.current) return;
      const { handle, startX, startY, initialLeft, initialRight } =
        dragRef.current;
      const dX = e.clientX - startX;
      const dY = e.clientY - startY;
      const projected = dX * COS_THETA + dY * SIN_THETA;
      if (handle === "left") {
        const newLeft = clamp(
          initialLeft + projected,
          0,
          rightRef.current - MIN_RANGE
        );
        setLeft(newLeft);
      } else {
        const newRight = clamp(
          initialRight + projected,
          leftRef.current + MIN_RANGE,
          width
        );
        setRight(newRight);
      }
    },
    [width]
  );

  const endDrag = useCallback(() => {
    dragRef.current = null;
    setDraggingHandle(null);
  }, []);

  useEffect(() => {
    window.addEventListener("pointermove", moveDrag);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      window.removeEventListener("pointermove", moveDrag);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [moveDrag, endDrag]);

  const nudgeHandle =
    (handle: "left" | "right") => (e: React.KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const delta = e.key === "ArrowLeft" ? -10 : 10;
      if (handle === "left") {
        setLeft((prev) =>
          clamp(prev + delta, 0, rightRef.current - MIN_RANGE)
        );
      } else {
        setRight((prev) =>
          clamp(prev + delta, leftRef.current + MIN_RANGE, width)
        );
      }
    };

  return (
    <div
      className="relative select-none transition-transform duration-300 ease-out"
      style={{ width, height, transform: `rotate(${dynamicRotation}deg)` }}
    >
      {/* Border outline */}
      <div className="absolute inset-0 rounded-2xl border border-primary pointer-events-none" />

      {/* Drag handles */}
      {(["left", "right"] as const).map((handle) => {
        const x = handle === "left" ? left : right - handleSize;
        const scaleClass =
          draggingHandle === handle ? "scale-125" : "hover:scale-110";

        return (
          <button
            key={handle}
            type="button"
            aria-label={handle === "left" ? "Adjust start" : "Adjust end"}
            onPointerDown={(e) => startDrag(handle, e)}
            onKeyDown={nudgeHandle(handle)}
            className={`z-20 absolute top-0 h-full w-7 rounded-full bg-card border border-primary flex items-center justify-center cursor-ew-resize focus:outline-none focus:ring-2 focus:ring-primary/50 transition-transform duration-150 ease-in-out ${scaleClass}`}
            style={{ left: x, touchAction: "none" }}
          >
            <span className="w-1 h-8 rounded-full bg-primary" />
          </button>
        );
      })}

      {/* Clipped text label */}
      <div
        className="flex z-10 items-center justify-center w-full h-full px-4 overflow-hidden pointer-events-none font-heading font-bold tracking-tighter text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary"
        style={{
          clipPath: `inset(0 ${width - right}px 0 ${left}px round 1rem)`,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export interface DynamicTextSliderProps {
  topLine: string;
  sliderText: string;
}

/**
 * DynamicTextSlider — Heading with an interactive two-handle text reveal slider.
 * The slider text is measured off-screen to always match the exact width.
 */
export function DynamicTextSlider({
  topLine,
  sliderText,
}: DynamicTextSliderProps) {
  const measureRef = useRef<HTMLSpanElement>(null);
  const [textWidth, setTextWidth] = useState(408);

  useEffect(() => {
    const measure = () =>
      setTextWidth(measureRef.current?.clientWidth ?? 408);
    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (measureRef.current) ro.observe(measureRef.current);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col items-center text-center">
      {/* Top line */}
      <span className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground">
        {topLine}
      </span>

      {/* Hidden measurement copy — must match slider font size */}
      <span
        ref={measureRef}
        className="absolute -left-[9999px] px-4 whitespace-nowrap font-heading font-bold tracking-tighter text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
      >
        {sliderText}
      </span>

      {/* Slider */}
      <div className="flex justify-center gap-4 mt-3 md:mt-4">
        <TextSlider width={textWidth} label={sliderText} />
      </div>
    </div>
  );
}

export default DynamicTextSlider;
