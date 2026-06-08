import { Repair } from "../models/Repair";

const repairs: Repair[] = [
  { id: 'R-001', description: 'Remplacement batterie', date: '2023-01-10' },
  { id: 'R-002', description: 'Vidange moteur', date: '2023-01-18' },
  { id: 'R-003', description: 'Remplacement plaquettes', date: '2023-02-02' },
  { id: 'R-004', description: 'Pose pneus hiver', date: '2023-02-14' },
  { id: 'R-005', description: 'Révision générale', date: '2023-03-05' },
  { id: 'R-006', description: 'Remplacement alternateur', date: '2023-03-20' },
  { id: 'R-007', description: 'Diagnostic électronique', date: '2023-04-01' },
  { id: 'R-008', description: 'Réparation climatisation', date: '2023-04-15' },
  { id: 'R-009', description: 'Changement filtre à air', date: '2023-05-03' },
  { id: 'R-010', description: 'Contrôle freins', date: '2023-05-16' },
  { id: 'R-011', description: 'Refroidissement: purge', date: '2023-06-02' },
  { id: 'R-012', description: 'Remplacement bougies', date: '2023-06-18' },
  { id: 'R-013', description: 'Remplacement embrayage', date: '2023-07-04' },
  { id: 'R-014', description: 'Réparation suspension', date: '2023-07-21' },
  { id: 'R-015', description: 'Remplacement pare-brise', date: '2023-08-10' },
  { id: 'R-016', description: 'Mise au point moteur', date: '2023-08-28' },
  { id: 'R-017', description: 'Réparation échappement', date: '2023-09-12' },
  { id: 'R-018', description: 'Installation attelage', date: '2023-09-30' },
  { id: 'R-019', description: 'Remplacement filtre carburant', date: '2023-10-15' },
  { id: 'R-020', description: 'Révision pré-contrôle technique', date: '2023-11-01' },
];

export const repairService = {
  getRepairs: async () => repairs,
};
