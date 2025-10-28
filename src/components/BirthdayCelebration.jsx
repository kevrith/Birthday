import React, { useState, useEffect } from 'react';
import { Star, Heart, Gift, Cake } from 'lucide-react';

const BirthdayCelebration = ({ name, age }) => {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowMessage(true), 500);
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
      <div className="relative mb-8">
        <div className="w-64 h-64 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-spin-slow opacity-30 blur-2xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
        <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400 flex items-center justify-center animate-pulse-slow shadow-2xl shadow-purple-500/50">
          <Cake className="w-20 h-20 text-white fill-white animate-bounce" />
        </div>
      </div>

      <div className={`text-center transform transition-all duration-1000 ${showMessage ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        <h1 className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-gradient">
          Happy Birthday!
        </h1>
        <p className="text-3xl md:text-4xl text-white mb-2 font-light">{name}</p>
        <p className="text-5xl md:text-6xl text-pink-300 font-bold mb-6">{age} Years Old! 🎉</p>
        <p className="text-xl md:text-2xl text-white mb-6 font-light">
          May your day be as magical as the stars
        </p>
        <div className="flex gap-4 justify-center items-center">
          <Heart className="w-8 h-8 text-pink-300 animate-pulse" />
          <Gift className="w-8 h-8 text-yellow-300 animate-bounce" />
          <Heart className="w-8 h-8 text-pink-300 animate-pulse" />
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 animate-orbit">
          <Star className="w-6 h-6 text-yellow-200 fill-yellow-200" />
        </div>
        <div className="absolute top-1/3 right-1/4 animate-orbit-reverse">
          <Star className="w-5 h-5 text-blue-200 fill-blue-200" />
        </div>
        <div className="absolute bottom-1/3 left-1/3 animate-orbit-slow">
          <Star className="w-4 h-4 text-pink-200 fill-pink-200" />
        </div>
      </div>
    </div>
  );
};

export default BirthdayCelebration;