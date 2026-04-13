import React, { createContext, useState, useCallback, useEffect, useRef } from 'react';
import { notesApi } from '../api/notesApi';
import { tagsApi } from '../api/tagsApi';
import { useAuth } from './AuthContext';

export const NotesContext = createContext(null);

export const NotesProvider = ({ children }) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('saved');
  const [pagination, setPagination] = useState(null);
  const [filters, setFilters] = useState({ search: '', tagId: '', page: 1 });
  const saveTimerRef = useRef(null);

  const fetchNotes = useCallback(async (params = {}) => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await notesApi.getAll({ ...filters, ...params });
      setNotes(res.data.data);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
    } finally {
      setLoading(false);
    }
  }, [user, filters]);

  const fetchTags = useCallback(async () => {
    if (!user) return;
    try {
      const res = await tagsApi.getAll();
      setTags(res.data.data);
    } catch (err) {
      console.error('Failed to fetch tags:', err);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchNotes();
      fetchTags();
    } else {
      setNotes([]);
      setTags([]);
      setActiveNote(null);
    }
  }, [user, fetchNotes, fetchTags]);

  useEffect(() => {
    if (user) fetchNotes(filters);
  }, [filters]);

  const createNote = async () => {
    try {
      const res = await notesApi.create({ title: 'Untitled Note', content: '' });
      const newNote = res.data.data;
      setNotes((prev) => [newNote, ...prev]);
      setActiveNote(newNote);
      return newNote;
    } catch (err) {
      console.error('Failed to create note:', err);
    }
  };

  const selectNote = async (noteId) => {
    if (activeNote?.id === noteId) return;
    try {
      const res = await notesApi.getById(noteId);
      setActiveNote(res.data.data);
    } catch (err) {
      console.error('Failed to load note:', err);
    }
  };

  const updateActiveNote = (changes) => {
    setActiveNote((prev) => prev ? { ...prev, ...changes } : prev);
    setSaveStatus('unsaved');

    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

    saveTimerRef.current = setTimeout(async () => {
      if (!activeNote) return;
      setSaving(true);
      setSaveStatus('saving');
      try {
        const res = await notesApi.update(activeNote.id, changes);
        const updated = res.data.data;
        setNotes((prev) =>
          prev.map((n) => (n.id === updated.id ? updated : n))
        );
        setSaveStatus('saved');
      } catch (err) {
        setSaveStatus('error');
        console.error('Auto-save failed:', err);
      } finally {
        setSaving(false);
      }
    }, 800);
  };

  const saveNoteNow = async (noteData = null) => {
    if (!activeNote) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    setSaving(true);
    setSaveStatus('saving');
    try {
      const payload = noteData || {
        title: activeNote.title,
        content: activeNote.content,
      };
      const res = await notesApi.update(activeNote.id, payload);
      const updated = res.data.data;
      setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
      setActiveNote(updated);
      setSaveStatus('saved');
    } catch (err) {
      setSaveStatus('error');
    } finally {
      setSaving(false);
    }
  };

  const deleteNote = async (noteId) => {
    try {
      await notesApi.delete(noteId);
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
      if (activeNote?.id === noteId) setActiveNote(null);
    } catch (err) {
      console.error('Failed to delete note:', err);
    }
  };

  const createTag = async (tagData) => {
    try {
      const res = await tagsApi.create(tagData);
      setTags((prev) => [...prev, res.data.data]);
      return res.data.data;
    } catch (err) {
      console.error('Failed to create tag:', err);
    }
  };

  const deleteTag = async (tagId) => {
    try {
      await tagsApi.delete(tagId);
      setTags((prev) => prev.filter((t) => t.id !== tagId));
      fetchNotes();
    } catch (err) {
      console.error('Failed to delete tag:', err);
    }
  };

  const updateNoteTags = async (tagIds) => {
    if (!activeNote) return;
    try {
      const res = await notesApi.update(activeNote.id, { tagIds });
      const updated = res.data.data;
      setActiveNote(updated);
      setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    } catch (err) {
      console.error('Failed to update tags:', err);
    }
  };

  const togglePin = async (noteId) => {
    const note = notes.find((n) => n.id === noteId);
    if (!note) return;
    try {
      const res = await notesApi.update(noteId, { isPinned: !note.isPinned });
      const updated = res.data.data;
      setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
      if (activeNote?.id === noteId) setActiveNote(updated);
    } catch (err) {
      console.error('Failed to toggle pin:', err);
    }
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        tags,
        activeNote,
        loading,
        saving,
        saveStatus,
        pagination,
        filters,
        setFilters,
        fetchNotes,
        createNote,
        selectNote,
        updateActiveNote,
        saveNoteNow,
        deleteNote,
        createTag,
        deleteTag,
        updateNoteTags,
        togglePin,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};