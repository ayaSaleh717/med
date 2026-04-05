import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity, User, Mail, Lock, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const [role, setRole] = useState<string>("patient");
  const { toast } = useToast();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "التسجيل", description: "المصادقة غير متصلة بعد. قم بتوصيل Lovable Cloud لتفعيلها." });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl">إنشاء حساب جديد</CardTitle>
          <CardDescription>انضم إلى ميدتراك كمريض أو طبيب</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label>أنا</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient">مريض</SelectItem>
                  <SelectItem value="doctor">طبيب</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">الاسم الكامل</Label>
                <div className="relative">
                  <User className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="fullName" placeholder="الاسم الكامل" className="pr-9" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <div className="relative">
                  <Mail className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="البريد الإلكتروني" className="pr-9" required />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">رقم الهاتف</Label>
              <div className="relative">
                <Phone className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="phone" type="tel" placeholder="+966 5XX XXX XXXX" className="pr-9" required />
              </div>
            </div>

            {role === "patient" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">العمر</Label>
                  <Input id="age" type="number" placeholder="العمر" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bloodType">فصيلة الدم</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="اختر" /></SelectTrigger>
                    <SelectContent>
                      {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bt => (
                        <SelectItem key={bt} value={bt}>{bt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">الوزن (كجم)</Label>
                  <Input id="weight" type="number" placeholder="كجم" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height">الطول (سم)</Label>
                  <Input id="height" type="number" placeholder="سم" />
                </div>
              </div>
            )}

            {role === "doctor" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="medicalId">الرقم الطبي / الترخيص</Label>
                  <Input id="medicalId" placeholder="رقم الترخيص" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="specialization">التخصص</Label>
                  <Input id="specialization" placeholder="مثال: أمراض القلب" required />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="certifications">الشهادات</Label>
                  <Input id="certifications" placeholder="شهادات البورد" />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <div className="relative">
                <Lock className="absolute right-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pr-9" required />
              </div>
            </div>

            <Button type="submit" className="w-full">إنشاء الحساب</Button>
          </form>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            لديك حساب بالفعل؟{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">سجّل الدخول</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
