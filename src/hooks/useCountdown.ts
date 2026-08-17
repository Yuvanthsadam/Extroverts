"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

export function useCountdown(
  initialSeconds = 30,
) {
  const [seconds, setSeconds] =
    useState(0);

  useEffect(() => {
    if (seconds <= 0) return;

    const timer = window.setInterval(() => {
      setSeconds((current) =>
        Math.max(current - 1, 0),
      );
    }, 1000);

    return () =>
      window.clearInterval(timer);
  }, [seconds]);

  const start = useCallback(
    (duration = initialSeconds) => {
      setSeconds(duration);
    },
    [initialSeconds],
  );

  return {
    seconds,
    isActive: seconds > 0,
    start,
  };
}