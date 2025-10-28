export const calculateAge = (birthdate) => {
  const today = new Date();
  const birth = new Date(birthdate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
};

export const calculateDaysUntilBirthday = (birthdate) => {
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

export const isBirthdayToday = (birthdate) => {
  const today = new Date();
  const birth = new Date(birthdate);
  
  return today.getDate() === birth.getDate() && today.getMonth() === birth.getMonth();
};