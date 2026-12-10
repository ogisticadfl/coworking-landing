"use client";

import { useState } from "react";

export default function Header() {
  const [isOpen, setIsopen] = useState(false);

  return (
    <header className="w-full">
      <div className="flex justify-between items-center w-full p-4 md:px-6 md:max-w-4xl lg:max-w-6xl mx-auto">
        <p className="text-black text-4xl md:text-5xl font-bold z-20">
          Простір
        </p>
        <nav
          className={`
    ${isOpen ? "block" : "hidden"}
    absolute inset-0 border-b bg-white p-4
    md:static md:block md:w-auto md:border-0 md:p-0
  `}
        >
          <div className="h-full flex items-center justify-center">
            <ul className="flex flex-col items-center md:flex-row gap-4">
              <li>
                <a href="" className="text-4xl md:text-2xl font-medium">
                  Переваги
                </a>
              </li>
              <li>
                <a href="" className="text-4xl md:text-2xl font-medium">
                  Тарифи
                </a>
              </li>
              <li>
                <a href="" className="text-4xl md:text-2xl font-medium">
                  Питання
                </a>
              </li>
              <li>
                <a href="" className="text-4xl md:text-2xl font-medium">
                  Заявка
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <div
          className="md:hidden z-20"
          
        >
          {isOpen ? (
            <div className="flex flex-col justify-center items-center gap-1.5 rotate-90"
            onClick={() => setIsopen(false)}>
              <div className="w-7 h-0.5 bg-black"></div>
              <div className="w-2 h-0.5 bg-black"></div>
              <div className="w-7 h-0.5 bg-black"></div>
            </div>
          ) : (
              <div className="flex flex-col  gap-1.5 "
              onClick={() => setIsopen(true)}>
              <div className="w-7 h-0.5 bg-black"></div>
              <div className="w-7 h-0.5 bg-black"></div>
              <div className="w-7 h-0.5 bg-black"></div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
