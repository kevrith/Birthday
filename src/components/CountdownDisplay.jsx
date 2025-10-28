import React from 'react';
import { Calendar, Gift, Sparkles } from 'lucide-react';

const CountdownDisplay = ({ name, daysUntil, nextBirthday }) => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20 max-w-2xl w-full">
        <div className="text-center mb-8">
          <Calendar className="w-16 h-16 text-purple-300 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">Hello, {name}!</h2>
          <p className="text-xl text-purple-200">Your Birthday Countdown</p>
        </div>

        <div className="bg-gradient-to-r from-purple-600/50 to-pink-600/50 rounded-2xl p-8 mb-6">
          <div className="text-center">
            <p className="text-2xl text-white mb-4">Days Until Your Birthday</p>
            <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 animate-gradient">
              {daysUntil}
            </div>
            <p className="text-xl text-purple-200 mt-4">
              {nextBirthday.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric' 
              })}
            </p>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <Gift className="w-8 h-8 text-yellow-300 animate-bounce" />
          <Sparkles className="w-8 h-8 text-pink-300 animate-spin-slow" />
          <Gift className="w-8 h-8 text-yellow-300 animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default CountdownDisplay;