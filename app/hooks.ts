import { useEffect, useRef, useState, useMemo, useCallback } from 'react';

interface UseCountdownProps {
  totalSeconds: number;
  onTimerEnd?: () => void;
}

export const useCountdown = ({ totalSeconds, onTimerEnd }: UseCountdownProps) => {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const clear = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = useCallback(() => {
    clear();
    setSecondsLeft(totalSeconds);

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clear();
          if (onTimerEnd) {
            setTimeout(() => {
              onTimerEnd();
            }, 0);
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [totalSeconds, onTimerEnd]);

  const stop = useCallback(() => {
    clear();
  }, []);

  useEffect(() => {
    return clear;
  }, []);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;
  }, [secondsLeft]);

  return {
    formattedTime,
    secondsLeft,
    start,
    stop,
  };
};
