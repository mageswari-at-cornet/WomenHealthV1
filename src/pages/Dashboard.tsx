import { TopNav } from '../components/layout/TopNav';
import { PatientList } from '../components/dashboard/PatientList';
import { mockPatients } from '../data/mockData';

export function Dashboard() {
  return (
    <div className="min-h-screen bg-theme">
      <TopNav title="Patient Dashboard" subtitle="Manage and monitor your fertility patients" />
      <div className="p-6 max-w-7xl mx-auto">
        <PatientList patients={mockPatients} />
      </div>
    </div>
  );
}