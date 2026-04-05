import PatientInfoCard from "@/components/dashboard/PatientInfoCard";
import VitalsChart from "@/components/dashboard/VitalsChart";
import PrescriptionNotes from "@/components/dashboard/PrescriptionNotes";
import { mockPatient, mockVitals, mockPrescriptions } from "@/data/mockPatientData";
import { Activity } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">MedTrack</h1>
              <p className="text-xs text-muted-foreground">Patient Monitoring Dashboard</p>
            </div>
          </div>
          <div className="text-sm text-muted-foreground">
            Dr. Ahmed Hassan — <span className="text-foreground font-medium">Cardiology</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <PatientInfoCard patient={mockPatient} />
        <VitalsChart vitals={mockVitals} />
        <PrescriptionNotes prescriptions={mockPrescriptions} />
      </main>
    </div>
  );
};

export default Index;
