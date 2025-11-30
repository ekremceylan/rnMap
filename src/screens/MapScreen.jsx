import React, { useEffect, useState } from 'react';
import { View, StyleSheet, PermissionsAndroid, Platform, Alert } from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MapScreen = () => {
  const [region, setRegion] = useState({
    latitude: 39.9208,
    longitude: 32.8541,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  const [markers, setMarkers] = useState([]);

  // 📍 Konum izni ve kullanıcı konumunu al
  useEffect(() => {
    const requestLocationPermission = async () => {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          Geolocation.getCurrentPosition(
            (position) => {
              setRegion({
                ...region,
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              });
            },
            (error) => console.log(error),
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 },
          );
        } else {
          Alert.alert('Uyarı', 'Konum izni verilmedi.');
        }
      }
    };
    requestLocationPermission();
    loadMarkers();
  }, []);

  // 📍 Kayıtlı marker’ları yükle
  const loadMarkers = async () => {
    try {
      const saved = await AsyncStorage.getItem('markers');
      if (saved) setMarkers(JSON.parse(saved));
    } catch (e) {
      console.log('Marker yüklenemedi', e);
    }
  };

  // 📍 Marker ekleme
  const addMarker = async (event) => {
    const newMarker = {
      latitude: event.nativeEvent.coordinate.latitude,
      longitude: event.nativeEvent.coordinate.longitude,
      title: 'Yeni Konum',
      description: 'Elle eklendi',
    };

    const updated = [...markers, newMarker];
    setMarkers(updated);
    await AsyncStorage.setItem('markers', JSON.stringify(updated));
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={region}
        showsUserLocation
        onPress={addMarker}
        showsMyLocationButton
      >
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
          subdomains={['a', 'b', 'c']}
        />
        {markers.map((m, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: m.latitude,
              longitude: m.longitude,
            }}
            title={m.title}
            description={m.description}
          />
        ))}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default MapScreen;
