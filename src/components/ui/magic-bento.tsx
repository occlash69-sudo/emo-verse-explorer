import * as React from "react";
import { cn } from "@/lib/utils";

interface MagicBentoProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  gradient?: boolean;
}

const MagicBento = React.forwardRef<HTMLDivElement, MagicBentoProps>(
  ({ className, children, gradient = true, ...props }, ref) => {
    const bentoRef = React.useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = React.useState(false);

    React.useImperativeHandle(ref, () => bentoRef.current as HTMLDivElement);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!bentoRef.current) return;
      const rect = bentoRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    return (
      <div
        ref={bentoRef}
        className={cn(
          "magic-bento group relative overflow-hidden rounded-xl border bg-card p-6 transition-all duration-300",
          "hover:scale-[1.02] hover:shadow-lg",
          className
        )}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        {...props}
      >
        {/* Animated background gradient */}
        {gradient && isHovered && (
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, hsl(var(--primary) / 0.1) 0%, transparent 50%)`,
            }}
          />
        )}
        
        {/* Border glow effect */}
        <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-sm" />
        </div>

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

MagicBento.displayName = "MagicBento";

interface MagicBentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const MagicBentoGrid = React.forwardRef<HTMLDivElement, MagicBentoGridProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "grid auto-rows-[minmax(200px,auto)] gap-4 md:gap-6",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

MagicBentoGrid.displayName = "MagicBentoGrid";

export { MagicBento, MagicBentoGrid };
