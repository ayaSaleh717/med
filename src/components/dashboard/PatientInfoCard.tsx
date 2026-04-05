import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Droplets, Phone, Mail, Ruler, Weight } from "lucide-react";
import type { PatientProfile } from "@/data/mockPatientData";

interface PatientInfoCardProps {
  patient: PatientProfile;
}

const PatientInfoCard = ({ patient }: PatientInfoCardProps) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
            <User className="h-7 w-7 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-xl font-semibold">{patient.fullName}</h2>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                <Droplets className="h-3 w-3 ml-1" />
                {patient.bloodType}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">رقم المريض: {patient.id}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <User className="h-3.5 w-3.5" />
                <span>{patient.age} سنة</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Weight className="h-3.5 w-3.5" />
                <span>{patient.weight} كجم</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Ruler className="h-3.5 w-3.5" />
                <span>{patient.height} سم</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Phone className="h-3.5 w-3.5" />
                <span>{patient.phone}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PatientInfoCard;
