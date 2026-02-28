"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { useEffect, useState, useCallback, useMemo, memo } from "react";
import { Clock, Zap, Star, Gift } from "lucide-react";

// Function to get the next 24-hour target (resets daily)
const getNext24HourTarget = () => {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0); // Set to midnight
  return tomorrow;
};

// Memoized calculation function outside component to prevent recreation
const calculateTimeRemaining = () => {
  const currentTime = new Date();
  const targetTime = getNext24HourTarget();
  const timeDifference = Math.max(Number(targetTime) - Number(currentTime), 0);

  return {
    hours: Math.floor(timeDifference / (1000 * 60 * 60)),
    minutes: Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((timeDifference % (1000 * 60)) / 1000),
  };
};

const DailyDealsCountdown = () => {
  const [time, setTime] = useState<ReturnType<
    typeof calculateTimeRemaining
  > | null>(null);
  const [mounted, setMounted] = useState(false);

  // Memoized timer update function
  const updateTimer = useCallback(() => {
    const newTime = calculateTimeRemaining();
    setTime(newTime);
  }, []);

  // Memoized effect dependencies
  const timerEffect = useCallback(() => {
    if (!mounted) return;

    // Calculate initial time
    updateTimer();

    // Set up interval
    const timerInterval = setInterval(updateTimer, 1000);

    // Cleanup function
    return () => {
      clearInterval(timerInterval);
    };
  }, [mounted, updateTimer]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      return timerEffect();
    }
  }, [mounted, timerEffect]);

  // Memoized loading content
  const loadingContent = useMemo(
    () => (
      <section className="">
        <div className="relative overflow-hidden">
          <TapeContainer>
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                <Clock className="text-yellow-400" size={40} />
                تخفيضات اليوم
                <Gift className="text-yellow-400" size={40} />
              </h2>
              <p className="text-gray-300 text-lg">جاري التحميل...</p>
            </div>
          </TapeContainer>
        </div>
      </section>
    ),
    [],
  );

  // Memoized timer display values to prevent unnecessary re-renders of child components
  const timerValues = useMemo(() => {
    if (!time) return null;
    return {
      hours: time.hours,
      minutes: time.minutes,
      seconds: time.seconds,
    };
  }, [time]);

  // Memoized main content
  const mainContent = useMemo(() => {
    if (!timerValues) return null;

    return (
      <section className="my-20">
        <div className="relative overflow-hidden">
          <TapeContainer>
            <div className="max-w-6xl mx-auto px-8">
              <HeaderSection />
              <TimerSection values={timerValues} />
              <ActionSection />
            </div>
            <TapeOverlay />
          </TapeContainer>
          <TapeShadow />
        </div>
      </section>
    );
  }, [timerValues]);

  // Early return for loading state
  if (!mounted || !time) {
    return loadingContent;
  }

  return mainContent;
};

// Memoized Tape Container Component
const TapeContainer = ({ children }: { children: React.ReactNode }) => {
  return useMemo(
    () => (
      <div className="bg-gray-900 text-white py-8 px-6 relative shadow-2xl">
        <TapeHoles side="left" />
        <TapeHoles side="right" />
        {children}
      </div>
    ),
    [children],
  );
};

// Memoized Tape Holes Component
const TapeHoles = ({ side }: { side: "left" | "right" }) => {
  return useMemo(
    () => (
      <div
        className={`absolute ${side}-0 top-0 w-6 h-full bg-gray-800 flex flex-col justify-around`}
      >
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="w-3 h-3 bg-gray-700 rounded-full mx-auto shadow-inner"
          ></div>
        ))}
      </div>
    ),
    [side],
  );
};

// Memoized Header Section
const HeaderSection = () => {
  return useMemo(
    () => (
      <div className="text-center mb-8">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3 text-white">
          <Zap className="text-primary animate-pulse" size={48} />
          تخفيضات اليوم
          <Star className="text-primary animate-pulse" size={48} />
        </h2>
        <p className="text-gray-300 text-lg">
          عروض حصرية لمدة 24 ساعة فقط - لا تفوت الفرصة!
        </p>
      </div>
    ),
    [],
  );
};

// Memoized Timer Section with optimized timer units
const TimerSection = ({
  values,
}: {
  values: { hours: number; minutes: number; seconds: number };
}) => {
  return useMemo(
    () => (
      <div className="flex justify-center items-center gap-4 md:gap-8 mb-8">
        <TimerUnit value={values.hours} label="ساعة" />
        <TimerSeparator />
        <TimerUnit value={values.minutes} label="دقيقة" />
        <TimerSeparator />
        <TimerUnit value={values.seconds} label="ثانية" />
      </div>
    ),
    [values.hours, values.minutes, values.seconds],
  );
};

// Memoized Action Section
const ActionSection = () => {
  return useMemo(
    () => (
      <div className="text-center">
        <Button
          asChild
          className="text-primary hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          <Link href="/">
            تسوق الآن
            <Gift className="mr-2" size={20} />
          </Link>
        </Button>
      </div>
    ),
    [],
  );
};

// Memoized Timer Unit Component - React.memo to prevent unnecessary re-renders
const TimerUnit = memo(({ value, label }: { value: number; label: string }) => {
  // Memoize the formatted value to prevent string operations on every render
  const formattedValue = useMemo(
    () => value.toString().padStart(2, "0"),
    [value],
  );

  return (
    <div className="text-center">
      <div className="bg-gradient-to-b from-yellow-400 to-yellow-500 text-gray-900 rounded-lg p-4 md:p-6 shadow-lg min-w-[80px] md:min-w-[100px]">
        <div className="text-3xl md:text-4xl font-bold font-mono">
          {formattedValue}
        </div>
      </div>
      <div className="text-gray-300 text-sm md:text-base mt-2 font-medium">
        {label}
      </div>
    </div>
  );
});

TimerUnit.displayName = "TimerUnit";

// Memoized Timer Separator Component
const TimerSeparator = memo(() => (
  <div className="text-yellow-400 text-3xl md:text-4xl font-bold animate-pulse">
    :
  </div>
));

TimerSeparator.displayName = "TimerSeparator";

// Memoized Tape Overlay
const TapeOverlay = () => {
  return useMemo(
    () => (
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-transparent to-gray-900 opacity-50 pointer-events-none"></div>
    ),
    [],
  );
};

// Memoized Tape Shadow
const TapeShadow = () => {
  return useMemo(
    () => (
      <div className="absolute -bottom-2 left-4 right-4 h-4 bg-black opacity-20 blur-sm rounded-lg"></div>
    ),
    [],
  );
};

export default DailyDealsCountdown;
