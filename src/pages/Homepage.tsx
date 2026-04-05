import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Activity, BarChart3, FileText, Shield } from "lucide-react";

const features = [
  { icon: BarChart3, title: "تتبع الصحة", description: "سجّل المؤشرات الحيوية اليومية وتابع استجابة العلاج من خلال رسوم بيانية ديناميكية." },
  { icon: FileText, title: "وصفات رقمية", description: "يترك الأطباء ملاحظات سريرية ووصفات طبية مباشرة على ملفك الشخصي." },
  { icon: Shield, title: "سجلات آمنة", description: "التحكم بالوصول حسب الأدوار يضمن خصوصية وحماية بياناتك الطبية." },
];

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* الشريط العلوي */}
      <header className="border-b bg-card">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">ميدتراك</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login"><Button variant="ghost">تسجيل الدخول</Button></Link>
            <Link to="/register"><Button>ابدأ الآن</Button></Link>
          </div>
        </div>
      </header>

      {/* البطل */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
          ربط المرضى <span className="text-primary">بالأطباء</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          منصة رعاية صحية احترافية لتتبع استجابة العلاج، وتوحيد السجلات الطبية، وتمكين التواصل السلس بين الطبيب والمريض.
        </p>
        <div className="flex justify-center gap-4">
          <Link to="/register"><Button size="lg">إنشاء حساب</Button></Link>
          <Link to="/login"><Button size="lg" variant="outline">تسجيل الدخول</Button></Link>
        </div>
      </section>

      {/* المميزات */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border bg-card p-6 space-y-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Homepage;
