export interface Homestay {
  id: string;
  name: string;
  area: string;
  price: number; // VND per night
  lat: number;
  lng: number;
  desc: string;
}

// Screens of the app and the params each one receives
export type RootStackParamList = {
  Home: undefined;
  Detail: { homestay: Homestay };
  Booking: { homestay: Homestay };
  Favorites: undefined;
};
