"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export const FloatingWhatsApp = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="https://wa.me/254742350399"
        target="_blank"
        rel="noreferrer"
        className={`group inline-flex transform items-center gap-3 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-105 md:px-6 md:py-3 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <FaWhatsapp size={20} />
        <span className="hidden md:inline">Chat with us</span>
      </a>
    </div>
  );
};
