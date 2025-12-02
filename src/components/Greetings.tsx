import { useEffect, useState } from "react";

type GreetingsProps = {
  className?: string;
};

const GreetingsList = ["Hi!", "Hola!", "こんにちは!", "Kumusta!"];

export const Greetings = ({ className }: GreetingsProps) => {
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const greetingListLength = GreetingsList.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setGreetingIdx((prev) => (prev + 1) % greetingListLength);
        setFade(true);
      }, 300);
    }, 3000);

    return () => clearInterval(interval);
  }, [greetingListLength]);

  return (
    <span
      className={`transition-opacity duration-300 ${
        fade ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {GreetingsList[greetingIdx]}
    </span>
  );
};
