
import { useEffect, useRef, useState, type ReactNode } from "react";

interface ProcessRevealProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export default function ProcessReveal({
    children,
    delay = 0,
    className = "",
}: ProcessRevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = elementRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px",
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={elementRef}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible
                    ? "translateY(0)"
                    : "translateY(35px)",
                transition: `
                    opacity 900ms ease ${delay}ms,
                    transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms
                `,
            }}
        >
            {children}
        </div>
    );
}
