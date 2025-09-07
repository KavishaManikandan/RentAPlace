export interface Reservation {
  id: number;
  propertyId: number;
  userId: number;
  checkIn: Date;
  checkOut: Date;
  status:string;
}
