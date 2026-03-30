"use client";
import { useState, useEffect, useRef } from "react";

/**
 * TypewriterText
 * Reveals `text` word-by-word at `speed` ms per word.
 * Shows a blinking cursor while typing, hides it when done.
 */
export default function TypewriterText({ text, speed = 35, style = {} }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);
  const prevTextRef = useRef("");

  useEffect(() => {
    // Reset when new text arrives
    if (text !== prevTextRef.current) {
      prevTextRef.current = text;
      setDisplayed("");
      setDone(false);
      indexRef.current = 0;
    }

    if (!text) return;

    const chars = text.split(""); // character by character
    if (indexRef.current >= chars.length) {
      setDone(true);
      return;
    }

    const timer = setInterval(() => {
      if (indexRef.current < chars.length) {
        setDisplayed((prev) => prev + chars[indexRef.current]);
        indexRef.current += 1;
      } else {
        setDone(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  if (!text) return null;

  return (
    <span style={{ whiteSpace: "pre-wrap", ...style }}>
      {displayed}
      {!done && <span className="typewriter-cursor" />}
    </span>
  );
}
