import React from 'react';
import BirthdayCelebration from '../components/BirthdayCelebration';
import CountdownDisplay from '../components/CountdownDisplay';

const DashboardPage = ({ user, onLogout, onClearAllData }) => {
  const calculateAge = (birthdate) => {
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  const calculateDaysUntilBirthday = (birthdate) => {
    const today = new Date();
    const birth = new Date(birthdate);
    
    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    const diffTime = nextBirthday - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return { days: diffDays, nextBirthday };
  };

  const isBirthdayToday = (birthdate) => {
    const today = new Date();
    const birth = new Date(birthdate);
    
    return today.getDate() === birth.getDate() && today.getMonth() === birth.getMonth();
  };

  const age = calculateAge(user.birthdate);
  const { days: daysUntil, nextBirthday } = calculateDaysUntilBirthday(user.birthdate);
  const isToday = isBirthdayToday(user.birthdate);

  return (
    <>
      <div className="absolute top-4 right-4 z-20 flex gap-2">
        <button
          onClick={onClearAllData}
          className="bg-red-500/20 backdrop-blur-lg text-red-300 px-4 py-2 rounded-full hover:bg-red-500/30 transition-all border border-red-500/30 text-sm"
        >
          Clear All Data
        </button>
        <button
          onClick={onLogout}
          className="bg-white/20 backdrop-blur-lg text-white px-6 py-2 rounded-full hover:bg-white/30 transition-all border border-white/30"
        >
          Logout
        </button>
      </div>

      {isToday ? (
        <BirthdayCelebration name={user.name} age={age} />
      ) : (
        <CountdownDisplay name={user.name} daysUntil={daysUntil} nextBirthday={nextBirthday} />
      )}
    </>
  );
};

export default DashboardPage;
