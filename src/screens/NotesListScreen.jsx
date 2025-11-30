import React, { useContext, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NotesContext } from '../context/NotesContext';
import { useNavigation } from '../navigation/NavigationContext';


const NotesListScreen = () => {
  const { notes, deleteNote } = useContext(NotesContext);
  const navigation = useNavigation();

  const formatDate = useCallback((dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }, []);

  const handleDeleteNote = useCallback((noteId, noteTitle) => {
    Alert.alert(
      'Not Sil',
      `"${noteTitle}" notunu silmek istediğinizden emin misiniz?`,
      [
        { text: 'İptal', style: 'cancel' },
        {
          text: 'Sil',
          style: 'destructive',
          onPress: () => deleteNote(noteId),
        },
      ]
    );
  }, [deleteNote]);

  const renderNoteItem = useCallback(({ item }) => (
    <TouchableOpacity
      style={styles.noteItem}
      onPress={() => navigation.navigate('NoteDetail', { noteId: item.id })}
    >
      <View style={styles.noteContent}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        {item.description && (
          <Text style={styles.noteDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}
        <Text style={styles.noteDate}>{formatDate(item.createdAt)}</Text>
      </View>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleDeleteNote(item.id, item.title)}
        >
          <Icon name="delete" size={20} color="#f44336" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  ), [navigation, formatDate, handleDeleteNote]);

  if (notes.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Icon name="note" size={64} color="#ccc" />
        <Text style={styles.emptyText}>Henüz not eklenmemiş</Text>
        <Text style={styles.emptySubText}>
          Haritaya tıklayarak yeni notlar ekleyin...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderNoteItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  listContainer: { padding: 16 },
  noteItem: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    ...Platform.select({
      android: { elevation: 2 },
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      },
    }),
  },
  noteContent: { flex: 1, marginRight: 8 },
  noteTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  noteDescription: { fontSize: 14, color: '#555', marginTop: 4 },
  noteDate: { fontSize: 12, color: '#999', marginTop: 8 },
  noteActions: { justifyContent: 'center', alignItems: 'center' },
  actionButton: { padding: 6 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 20, color: '#666', marginTop: 16 },
  emptySubText: { fontSize: 14, color: '#999', marginTop: 8, textAlign: 'center' },
});

export default NotesListScreen;