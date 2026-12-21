"use client";

import { useEffect, useState } from "react";

const useScreenSize = () => {
  // Start as undefined so the first client render matches the server render.
  const [screenSize, setScreenSize] = useState();

  useEffect(() => {
    let frame = null;

    setScreenSize(window.innerWidth);

    function handleResize() {
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        setScreenSize(window.innerWidth);
      });
    }

    window.addEventListener("resize", handleResize);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return screenSize;
};

export default useScreenSize;
