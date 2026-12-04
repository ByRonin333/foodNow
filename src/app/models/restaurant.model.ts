export interface Restaurant {
  id: number;
  name: string;
  cuisine: string; // tipus de cuina: «Italiana», «Japonesa»...
  rating: number; // de 0 a 5
  deliveryTime: number; // minuts
  deliveryCost: number; // euros
  isOpen: boolean;
  image: string; // ruta dins de /public
}
