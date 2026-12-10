export type RoomId = 'emerald-retreat' | 'canopy-suite' | 'grand-sanctuary';

export interface Room {
  id: RoomId;
  code: string;
  name: string;
  subtitle: string;
  capacityLabel: string;
  maxGuests: number;
  sizeSqm: number;
  bedConfig: string;
  ratePerNight: number;
  image: string;
  imageAlt: string;
  amenities: string[];
  description: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  detail: string;
  visualType: 'photo' | 'plate';
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  plateTone?: 'forest' | 'wood';
}

export interface QuizOption {
  id: string;
  label: string;
  hint: string;
  scores: Record<RoomId, number>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface BookingSummaryData {
  room: Room;
  checkInKey: string;
  checkOutKey: string;
  nights: number;
  adults: number;
  children: number;
  roomsCount: number;
  estimatedTotal: number;
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export type PolicyKey = 'privacy' | 'booking' | 'terms';

export interface PolicyContent {
  key: PolicyKey;
  title: string;
  eyebrow: string;
  sections: { heading: string; body: string }[];
}

export type PaymentMethod = 'card' | 'ewallet' | 'bank';

export type EWalletProvider = 'GCash' | 'Maya';

export interface PaymentFormValues {
  guestName: string;
  email: string;
  method: PaymentMethod;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
  ewalletProvider: EWalletProvider;
  ewalletMobile: string;
  bankName: string;
  bankReference: string;
}

export interface PaymentFormErrors {
  guestName?: string;
  email?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCvv?: string;
  ewalletMobile?: string;
  bankName?: string;
  bankReference?: string;
}

export interface ConfirmedBookingReceipt {
  reference: string;
  summary: BookingSummaryData;
  guestName: string;
  email: string;
  method: PaymentMethod;
  methodSummary: string;
  confirmedAtIso: string;
}

export type AmenityCategory = 'pool' | 'spa' | 'gym' | 'events';

export interface HotelAmenity {
  id: string;
  category: AmenityCategory;
  eyebrow: string;
  title: string;
  hours: string;
  accessLabel: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}


