
export enum OrderStatus {
  REQUESTED = 'Aguardando Análise',
  PENDING = 'Pendente',
  PRINTING = 'Imprimindo',
  COMPLETED = 'Concluído',
  SHIPPED = 'Enviado',
  CANCELLED = 'Cancelado'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT'
}

export interface User {
  name: string;
  email: string;
  role: UserRole;
}

export interface Filament {
  id: string;
  brand: string;
  type: string; // PLA, ABS, PETG, etc.
  color: string; // Nome descritivo (ex: "Azul Bebê")
  colorHex: string; // Valor hexadecimal para UI (ex: "#87CEEB")
  weightGrams: number;
  remainingGrams: number;
  pricePerSpool: number;
}

export interface Order {
  id: string;
  customerName: string;
  projectName: string;
  status: OrderStatus;
  filamentId: string;
  estimatedGrams: number;
  estimatedHours: number;
  price: number;
  deadline: string;
  createdAt: string;
  paymentMethod?: string;
}

export interface PrintSettings {
  electricityPriceKwh: number;
  printerWattage: number;
  hourlyRate: number;
  profitMargin: number; // percentage
}
