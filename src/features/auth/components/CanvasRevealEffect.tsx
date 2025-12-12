import React, { useEffect, useMemo, useRef } from "react";

interface CanvasRevealEffectProps {
  animationSpeed?: number;
  opacities?: number[];
  colors?: number[][];
  containerClassName?: string;
  dotSize?: number;
  showGradient?: boolean;
  reverse?: boolean;
}

const CanvasRevealEffect: React.FC<CanvasRevealEffectProps> = ({
  animationSpeed = 10,
  opacities = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1],
  colors = [[0, 255, 255]],
  containerClassName,
  dotSize,
  showGradient = true,
  reverse = false,
}) => {
  return (
    <div className={`h-full relative w-full ${containerClassName || ""}`}>
      <div className="h-full w-full">
        <DotMatrix
          colors={colors ?? [[0, 255, 255]]}
          dotSize={dotSize ?? 3}
          opacities={
            opacities ?? [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1]
          }
          reverse={reverse}
          animationSpeed={animationSpeed}
          center={["x", "y"]}
        />
      </div>
      {showGradient && (
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
      )}
    </div>
  );
};

interface DotMatrixProps {
  colors?: number[][];
  opacities?: number[];
  totalSize?: number;
  dotSize?: number;
  reverse?: boolean;
  animationSpeed?: number;
  center?: ("x" | "y")[];
}

const DotMatrix: React.FC<DotMatrixProps> = ({
  colors = [[0, 0, 0]],
  opacities = [0.04, 0.04, 0.04, 0.04, 0.04, 0.08, 0.08, 0.08, 0.08, 0.14],
  totalSize = 20,
  dotSize = 2,
  reverse = false,
  animationSpeed = 10,
  center = ["x", "y"],
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();

  // Move useMemo outside useEffect to follow Rules of Hooks
  const colorsArray = useMemo(() => {
    let result = [
      colors[0],
      colors[0],
      colors[0],
      colors[0],
      colors[0],
      colors[0],
    ];
    if (colors.length === 2) {
      result = [
        colors[0],
        colors[0],
        colors[0],
        colors[1],
        colors[1],
        colors[1],
      ];
    } else if (colors.length === 3) {
      result = [
        colors[0],
        colors[0],
        colors[1],
        colors[1],
        colors[2],
        colors[2],
      ];
    }
    return result;
  }, [colors]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * 2;
      canvas.height = rect.height * 2;
      ctx.scale(2, 2);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const random = (x: number, y: number): number => {
      const PHI = 1.61803398874989484820459;
      return Math.abs(Math.sin(x * PHI + y) * 43758.5453123) % 1;
    };

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = (timestamp - startTimeRef.current) / 1000;
      const rect = canvas.getBoundingClientRect();

      ctx.clearRect(0, 0, rect.width, rect.height);

      const cols = Math.ceil(rect.width / totalSize);
      const rows = Math.ceil(rect.height / totalSize);
      const centerX = cols / 2;
      const centerY = rows / 2;

      for (let x = 0; x < cols; x++) {
        for (let y = 0; y < rows; y++) {
          const frequency = 5.0;
          const showOffset = random(x, y);
          const rand = random(
            x * Math.floor(elapsed / frequency + showOffset + frequency),
            y
          );
          const opacity = opacities[Math.floor(rand * opacities.length)] || 0;

          // Animation timing logic
          const distFromCenter = Math.sqrt(
            (x - centerX) ** 2 + (y - centerY) ** 2
          );
          const maxDist = Math.sqrt(centerX ** 2 + centerY ** 2);

          let timingOffset: number;
          let animatedOpacity = opacity;

          if (reverse) {
            timingOffset =
              (maxDist - distFromCenter) * 0.02 + random(x + 42, y + 42) * 0.2;
            animatedOpacity *=
              1 -
              Math.max(
                0,
                Math.min(
                  1,
                  (elapsed * (animationSpeed / 10) - timingOffset) / 0.1
                )
              );
          } else {
            timingOffset = distFromCenter * 0.01 + random(x, y) * 0.15;
            animatedOpacity *= Math.max(
              0,
              Math.min(
                1,
                (elapsed * (animationSpeed / 10) - timingOffset) / 0.1
              )
            );
          }

          if (animatedOpacity > 0) {
            const color =
              colorsArray[Math.floor(showOffset * colorsArray.length)];
            ctx.fillStyle = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${animatedOpacity})`;

            const dotX =
              x * totalSize +
              (center.includes("x") ? (totalSize - dotSize) / 2 : 0);
            const dotY =
              y * totalSize +
              (center.includes("y") ? (totalSize - dotSize) / 2 : 0);

            ctx.fillRect(dotX, dotY, dotSize, dotSize);
          }
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [
    colorsArray,
    opacities,
    totalSize,
    dotSize,
    reverse,
    animationSpeed,
    center,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ width: "100%", height: "100%" }}
    />
  );
};
export default CanvasRevealEffect;
