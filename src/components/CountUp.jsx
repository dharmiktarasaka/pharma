import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const CountUp = ({ to, duration = 2, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(to, 10);
    if (isNaN(end)) return;
    if (start === end) return;

    const totalDuration = duration * 1000;
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);
      
      // Ease Out Quad interpolation
      const ease = progress * (2 - progress);
      
      setCount(Math.floor(ease * (end - start) + start));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, to, duration]);

  return <span ref={nodeRef}>{count.toLocaleString()}{suffix}</span>;
};

export default CountUp;
