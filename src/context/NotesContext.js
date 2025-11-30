import React, {createContext, useState} from 'react';
import uuid from 'react-native-uuid';

export const NotesContext = createContext();

export const NotesProvider = ({children}) => {
  const [notes, setNotes] = useState([]);

  const addNote = ({title, description, latitude, longitude}) => {
    const newNote = {
      id: uuid.v4(),
      title,
      description,
      latitude,
      longitude,
      createdAt: new Date().toISOString(),
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
    return newNote;
  };

  const deleteNote = id => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  const getNoteById = id => {
    return notes.find(note => note.id === id);
  };

  return (
    <NotesContext.Provider value={{notes, addNote, deleteNote, getNoteById}}>
      {children}
    </NotesContext.Provider>
  );
};