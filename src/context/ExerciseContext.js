import React, { createContext, useState, useContext } from 'react';
import { initialExercises } from '../data/exercises';

const ExerciseContext = createContext();

export const ExerciseProvider = ({ children }) => {
  const [exercises, setExercises] = useState(initialExercises);
  const [userProfile, setUserProfile] = useState({
    name: 'Zahoor Ahmed',
    email: 'zahoor.ahmed@example.com',
    phone: '+92 300 1234567',
    dob: '15 May 1998',
    height: '180 cm',
    weight: '75 kg',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zahoor'
  });

  const updateProfile = (newData) => {
    setUserProfile((prev) => ({ ...prev, ...newData }));
  };

  const addExercise = (newExercise) => {
    setExercises((prev) => [...prev, { ...newExercise, id: Date.now().toString(), completed: false }]);
  };

  const toggleComplete = (id) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, completed: !ex.completed } : ex))
    );
  };

  return (
    <ExerciseContext.Provider value={{ exercises, addExercise, toggleComplete, userProfile, updateProfile }}>
      {children}
    </ExerciseContext.Provider>
  );
};

export const useExercises = () => useContext(ExerciseContext);
