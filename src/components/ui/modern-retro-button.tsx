import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";

export interface ModernRetroButtonColors {
  textDefault?: string;
  textHover?: string;
  background?: string;
  boxShadow?: string;
  boxShadowHover?: string;
  svgRect?: string;
  svgRectFlicker?: string;
  elasticity?: string;
}

export interface ModernRetroButtonProps extends ModernRetroButtonColors {
  onClick?: () => void;
  label: string;
  className?: string;
}

const ModernRetroButton: React.FC<ModernRetroButtonProps> = ({
  onClick,
  label,
  className = "",
  textDefault = "var(--modern-retro-button-text-default)",
  textHover = "var(--modern-retro-button-text-hover)",
  background = "var(--modern-retro-button-background)",
  boxShadow = "var(--modern-retro-button-box-shadow)",
  boxShadowHover = "var(--modern-retro-button-box-shadow-hover)",
  svgRect = "var(--modern-retro-button-svg-rect)",
  svgRectFlicker = "var(--modern-retro-button-svg-rect-flicker)",
  elasticity = "elastic.out(12, 0.3)",
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [textColor, setTextColor] = useState(textDefault);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isHovered) {
      timer = setTimeout(() => {
        setTextColor(textHover);
      }, 1000);
    } else {
      setTextColor(textDefault);
    }
    return () => clearTimeout(timer);
  }, [isHovered, textDefault, textHover]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (buttonRef.current) {
      const rects = buttonRef.current.querySelectorAll<SVGRectElement>("rect.bar");
      gsap.to(rects, {
        duration: 0.8,
        ease: elasticity,
        x: "100%",
        stagger: 0.01,
        overwrite: true,
        onComplete: () => flickerEffect(rects),
      });
    }
  };

  const flickerEffect = (rects: NodeListOf<SVGRectElement>) => {
    gsap.fromTo(
      rects,
      { fill: svgRectFlicker },
      {
        fill: svgRect,
        duration: 0.1,
        ease: elasticity,
        repeat: -1,
        yoyo: true,
      }
    );
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (buttonRef.current) {
      const rects = buttonRef.current.querySelectorAll<SVGRectElement>("rect.bar");
      gsap.to(rects, {
        duration: 0.8,
        ease: elasticity,
        x: "-100%",
        stagger: 0.01,
        overwrite: true,
        onComplete: () => {
          rects.forEach((node) => node.setAttribute("fill", svgRect));
        },
      });
    }
  };

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`retro-button ${className}`}
      style={{
        boxShadow: isHovered ? boxShadowHover : boxShadow,
        position: "relative",
        background: "transparent",
        cursor: "pointer",
        display: "inline-flex",
        fontWeight: 500,
        fontStyle: "italic",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', 'IBM Plex Mono', monospace",
        height: 50,
        padding: "0 30px",
        borderRadius: 15,
        border: "none",
        outline: "none",
        transform: isHovered ? "scale(1.05) skew(-15deg)" : "skew(-15deg)",
        overflow: "hidden",
        transition: "transform 350ms, box-shadow 350ms",
      }}
    >
      {/* SVG Background */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
          borderRadius: 15,
          pointerEvents: "none",
        }}
      >
        <rect x="0" y="0" width="100%" height="100%" rx="15" fill={background} />
      </svg>

      {/* Animated Bars */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          borderRadius: 15,
          pointerEvents: "none",
        }}
      >
        <g>
          {[...Array(25)].map((_, index) => (
            <rect
              className="bar"
              key={index}
              x="-100%"
              y={index * 2}
              width="100%"
              height="2"
              fill={svgRect}
            />
          ))}
        </g>
      </svg>

      {/* Label */}
      <span
        style={{
          color: textColor,
          zIndex: 2,
          position: "relative",
          transition: "color 350ms",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </button>
  );
};

export default ModernRetroButton;
