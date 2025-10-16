import {
  NavigationProp,
  StackActions,
  useNavigation,
} from '@react-navigation/native';
import { Button, Image, View } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';

import {
  coordinates,
  customImageMarkerCoordinate,
  defaultMarkerCoordinate,
  initialRegion,
  localImageMarkerCoordinate,
  markerImage,
} from '~/values';

const MapScreen = () => {
  const navigation = useNavigation<NavigationProp<StackParamList>>();

  return (
    <View style={{ flex: 1 }}>
      <MapView
        provider={PROVIDER_GOOGLE}
        initialRegion={initialRegion}
        style={{ flex: 1 }}
      >
        <Marker coordinate={defaultMarkerCoordinate} zIndex={1} />

        <Marker
          coordinate={localImageMarkerCoordinate}
          image={markerImage}
          zIndex={2}
        />

        <Marker coordinate={customImageMarkerCoordinate} zIndex={3}>
          <Image source={markerImage} style={{ width: 60, height: 60 }} />
        </Marker>

        <Polyline
          coordinates={coordinates}
          strokeColor={'blue'}
          strokeWidth={5}
          zIndex={4}
        />
      </MapView>

      <Button
        title={'Push NextScreen'}
        onPress={() => navigation.dispatch(StackActions.push('Next'))}
      />
    </View>
  );
};

export default MapScreen;
