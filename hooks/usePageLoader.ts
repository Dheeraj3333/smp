"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export function usePageLoader() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Check if user has already seen the intro loader this session
    const hasSeenLoader = sessionStorage.getItem("smp_loader_shown");
    if (hasSeenLoader) {
      setIsLoading(false);
      setProgress(100);
      return;
    }

    if (prefersReducedMotion) {
      sessionStorage.setItem("smp_loader_shown", "true");
      setIsLoading(false);
      setProgress(100);
      return;
    }

    const duration = 1200; // 1.2s
    const steps = 60;
    const intervalTime = duration / steps;
    let currentProgress = 0;

    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 4) + 1;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
          sessionStorage.setItem("smp_loader_shown", "true");
        }, 400);
      } else {
        setProgress(currentProgress);
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return { isLoading, progress };
}
