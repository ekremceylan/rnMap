import React from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';

const App = () => {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 41.119681,  // İstanbul
          longitude: 28.777386,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* OpenStreetMap tile URL */}
        <UrlTile
          urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maximumZ={19}
        />

        {/* Marker */}
        <Marker
          coordinate={{ latitude: 41.119681, longitude: 28.777386 }}
          title="İstanbul"
          
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});

export default App;
