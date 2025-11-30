import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { NotesContext } from '../context/NotesContext';
import { useNavigation } from '../navigation/NavigationContext';

const NoteDetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const { getNoteById, deleteNote } = useContext(NotesContext);
  const { noteId } = route?.params || {};

  const note = getNoteById(noteId);

  if (!note) {
    return (
      <View style={styles.centerContainer}>
        <Text>Not bulunamadı</Text>
      </View>
    );
  }

  const createdDate = new Date(note.createdAt);
  const formattedDate = createdDate.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = createdDate.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const goToMapLocation = () => {
    navigation.navigate('Map', {
      latitude: note.latitude,
      longitude: note.longitude,
    });
  };

  const handleDelete = () => {
    Alert.alert(
      'Notu Sil',
      `"${note.title}" notunu silmek istediğinize emin misiniz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => {
            deleteNote(note.id);
            navigation.navigate('Map');
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.noteDetailContainer}>
        <Text style={styles.noteTitle}>{note.title}</Text>
        {note.description && (
          <Text style={styles.noteDescription}>{note.description}</Text>
        )}
        <Text style={styles.noteDate}>
          Oluşturulma: {formattedDate} {formattedTime}
        </Text>
        <Text style={styles.noteLocation}>
          📍 {note.latitude.toFixed(6)}, {note.longitude.toFixed(6)}
        </Text>

        <TouchableOpacity style={styles.mapButton} onPress={goToMapLocation}>
          <Text style={styles.mapButtonText}>Haritada Göster</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Notu Sil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default NoteDetailScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  noteDetailContainer: {
    backgroundColor: 'white',
    margin: 16,
    padding: 20,
    borderRadius: 12,
  },
  noteTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 4 },
  noteDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  noteDate: { fontSize: 12, color: '#999' },
  noteLocation: { fontSize: 12, color: '#2196F3', marginTop: 8 },
  mapButton: {
    marginTop: 20,
    backgroundColor: '#2196F3',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  mapButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  deleteButton: {
    marginTop: 12,
    backgroundColor: '#f44336', // kırmızı
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});