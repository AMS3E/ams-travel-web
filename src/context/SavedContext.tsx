import React, { createContext, useContext, useState, useEffect } from "react";
import { Place } from "../data/mockData";

interface SavedContextType {
  savedPlaces: Place[];
  toggleSaved: (place: Place) => void;
  isSaved: (id: string) => boolean;
}

const SavedContext = createContext<SavedContextType | undefined>(undefined);

export const SavedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedPlaces, setSavedPlaces] = useState<Place[]>(() => {
    const saved = localStorage.getItem("ams_saved_places");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("ams_saved_places", JSON.stringify(savedPlaces));
  }, [savedPlaces]);

  const toggleSaved = (place: Place) => {
    setSavedPlaces((prev) => {
      const exists = prev.some((p) => p.id === place.id);
      if (exists) {
        return prev.filter((p) => p.id !== place.id);
      } else {
        return [...prev, place];
      }
    });
  };

  const isSaved = (id: string) => savedPlaces.some((p) => p.id === id);

  return (
    <SavedContext.Provider value={{ savedPlaces, toggleSaved, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
};

export const useSaved = () => {
  const context = useContext(SavedContext);
  if (context === undefined) {
    throw new Error("useSaved must be used within a SavedProvider");
  }
  return context;
};
