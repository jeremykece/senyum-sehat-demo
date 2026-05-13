import { Card, CardContent } from "@/components/ui/card";
import { ShieldCheck, Sparkles, Heart } from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Dokter Bersertifikat",
    description:
      "Tim dokter spesialis dengan pengalaman 5+ tahun dan sertifikasi PDGI resmi.",
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: Sparkles,
    title: "Teknologi Modern",
    description:
      "Peralatan terbaru dari Jepang dan Jerman untuk hasil perawatan yang optimal.",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    icon: Heart,
    title: "Pelayanan Ramah",
    description:
      "Suasana nyaman dan staff yang siap membantu setiap kebutuhan Anda.",
    color: "text-rose-500",
    bg: "bg-rose-50",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Keunggulan Kami
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Mengapa Memilih Kami?
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
            Kami berkomitmen memberikan pengalaman perawatan gigi terbaik dengan
            standar medis internasional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="border-slate-200 hover:border-sky-200 hover:shadow-lg transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-7 h-7 ${item.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
