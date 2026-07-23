export interface ChecklistItem {
  id: string;
  step: number;
  task: string;
  role: 'AXIONIK Team' | 'Store Owner' | 'Joint';
  timeline: string;
  description: string;
  category: 'Hardware' | 'Network' | 'Software' | 'Training' | 'Go-Live';
}

export interface HardwareItem {
  component: string;
  purpose: string;
  cost: string;
  whereToBuy: string;
}

export interface TroubleshootingItem {
  problem: string;
  cause: string;
  fix: string;
  category?: string;
}

export interface TableStatusInfo {
  code: string;
  name: string;
  colorClass: string;
  hex: string;
  badgeBg: string;
  textColor: string;
  description: string;
  actionRequired: string;
}

export interface TableOrder {
  id: string;
  tableNumber: number;
  customerName: string;
  phone: string;
  status: 'empty' | 'seated' | 'ordered' | 'preparing' | 'ready' | 'served' | 'bill_pending' | 'paid';
  items: { name: string; qty: number; price: number }[];
  totalAmount: number;
  paymentMethod?: 'Cash' | 'Card' | 'UPI';
  timestamp: string;
}

export interface TrainingStep {
  timeframe: string;
  title: string;
  duration: string;
  objective: string;
  script: string;
  actionItems: string[];
  trainerTips: string;
}
