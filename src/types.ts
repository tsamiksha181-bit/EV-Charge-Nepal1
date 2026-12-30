
export type UserRole = "customer" | "owner" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  address?: string;
  phone?: string;
  profilePhoto?: string;
}

// Charging category
export type ChargingType =
  | "Fast Charging"
  | "Normal Charging";

// Backward compatibility for existing files
export type ChargingSpeed = ChargingType;

// Connector types
export type ChargerType =
  | "AC Type 2"
  | "CCS2"
  | "CHAdeMO"
  | "GB/T";

export type StationStatus = "active" | "inactive";

export interface Station {
  id: number;
  name: string;
  city: string;
  province: string;
  address: string;
  price: number;
  chargingType: ChargingType;
  chargerTypes: ChargerType[];
  totalSlots: number;
  availableSlots: number;
  status: StationStatus;
  ownerId: number;
  latitude?: number;
  longitude?: number;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export type PaymentMethod =
  | "esewa"
  | "khalti"
  | "cash";

export type PaymentStatus =
  | "unpaid"
  | "pending"
  | "paid"
  | "refunded";

export type RefundStatus =
  | "not_applicable"
  | "pending"
  | "completed"
  | "rejected";

export interface Booking {
  id: number;
  userId: number;
  stationId: number;

  date: string;
  startTime: string;
  endTime: string;

  duration: number;

  chargingType: ChargingType;
  connectorType: ChargerType;

  totalAmount: number;

  advanceAmount?: number;
  remainingAmount?: number;

  paymentMethod?: PaymentMethod;
  paymentStatus: PaymentStatus;

  refundAmount?: number;
  refundStatus?: RefundStatus;

  status: BookingStatus;

  createdAt?: string;
  updatedAt?: string;
}

export interface Payment {
  id: number;
  bookingId: number;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  paidAt?: string;
  createdAt?: string;
}
