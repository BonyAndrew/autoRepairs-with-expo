import { Quote } from "../models/Quote";

const quotes: Quote[] = [
  { id: 'Q-001', amount: 120.5, date: '2023-01-14' },
  { id: 'Q-002', amount: 450.0, date: '2023-02-02' },
  { id: 'Q-003', amount: 89.99, date: '2023-03-10' },
  { id: 'Q-004', amount: 230.0, date: '2023-03-21' },
  { id: 'Q-005', amount: 520.5, date: '2023-04-11' },
  { id: 'Q-006', amount: 75.0, date: '2023-05-02' },
  { id: 'Q-007', amount: 310.0, date: '2023-06-17' },
  { id: 'Q-008', amount: 199.99, date: '2023-07-05' },
  { id: 'Q-009', amount: 144.0, date: '2023-08-09' },
  { id: 'Q-010', amount: 980.0, date: '2023-09-20' },
  { id: 'Q-011', amount: 410.0, date: '2024-01-10' },
  { id: 'Q-012', amount: 59.99, date: '2024-02-14' },
  { id: 'Q-013', amount: 220.0, date: '2024-03-19' },
  { id: 'Q-014', amount: 145.5, date: '2024-04-23' },
  { id: 'Q-015', amount: 330.0, date: '2024-05-30' },
  { id: 'Q-016', amount: 88.0, date: '2024-06-11' },
  { id: 'Q-017', amount: 270.0, date: '2024-07-04' },
  { id: 'Q-018', amount: 199.0, date: '2024-08-15' },
  { id: 'Q-019', amount: 499.0, date: '2024-09-01' },
  { id: 'Q-020', amount: 129.0, date: '2024-10-12' },
];

export async function getQuotes() {
  return quotes;
}

export const quoteService = {
  getQuotes,
};
