import React from "react";
import { PrimaryButton } from "../../app/components/ui/PrimaryButton";

export default function StartPage() {
  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-white px-6 py-12 relative">
      {/* Иконки */}
      <div className="absolute top-28 right-16 flex flex-col gap-4">
        {/* <img src={coinIcon} alt="coin" className="w-8 h-8 drop-shadow-lg" /> */}
        {/* <img src={coinIcon} alt="coin" className="w-8 h-8 drop-shadow-lg" /> */}
      </div>

      {/* Лого + текст */}
      <div className="flex flex-col items-center text-center mt-24">
        {/* <img src={logo} alt="App Logo" className="w-16 h-16 mb-6" /> */}
        <h1 className="font-interBold text-2xl text-black">
          Welcome to AppName
        </h1>
        <p className="font-sfRegular text-gray-500 mt-2">
          Sign up to start using app
        </p>
      </div>

      <PrimaryButton>Sign</PrimaryButton>
    </div>
  );
}
