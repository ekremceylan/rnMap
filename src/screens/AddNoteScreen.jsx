import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { NotesContext } from '../context/NotesContext';
import { useNavigation } from '../navigation/NavigationContext';


const AddNoteScreen = ({ route }) => {
    const { addNote } = useContext(NotesContext);
    const navigation = useNavigation();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const { latitude, longitude } = route?.params || {};

    const handleSave = () => {
        if (!title.trim()) {
            Alert.alert('Hata', 'Başlık boş olamaz');
            return;
        }

        addNote({
            title: title.trim(),
            description: description.trim(),
            latitude,
            longitude,
        });

        Alert.alert('Başarılı', 'Not kaydedildi', [
            {
                text: 'Tamam',
                onPress: () => navigation.goBack(),
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.form}>
                <Text style={styles.label}>Başlık *</Text>
                <TextInput
                    style={styles.input}
                    value={title}
                    onChangeText={setTitle}
                    placeholder="Not başlığı girin"
                />

                <Text style={styles.label}>Açıklama</Text>
                <TextInput
                    style={[styles.input, styles.textArea]}
                    value={description}
                    onChangeText={setDescription}
                    placeholder="Not açıklaması (isteğe bağlı)"
                    multiline
                    numberOfLines={4}
                />

                <Text style={styles.locationText}>
                    📍 {latitude !== undefined ? latitude.toFixed(6) : '—'}, {longitude !== undefined ? longitude.toFixed(6) : '—'}
                </Text>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Not Kaydet</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default AddNoteScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    form: { backgroundColor: 'white', margin: 16, padding: 20, borderRadius: 12 },
    label: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 8, marginTop: 16 },
    input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: '#f9f9f9' },
    textArea: { height: 100, textAlignVertical: 'top' },
    locationText: { fontSize: 14, color: '#666', textAlign: 'center', marginVertical: 16 },
    saveButton: { backgroundColor: '#2196F3', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 20 },
    saveButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});