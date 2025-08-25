import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  children: React.ReactNode;
  duration?: number;
};

export default function FadeIn({ children, duration = 1 }: Props) {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (el.current) {
      gsap.fromTo(el.current, { opacity: 0 }, { opacity: 1, duration });
    }
  }, [duration]);

  return <div ref={el}>{children}</div>;
}
