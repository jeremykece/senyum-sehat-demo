import { Card, CardContent } from "@/components/ui/card";
import {
  Waves,
  Puzzle,
  Scissors,
  AlignCenter,
  Gem,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Waves,
    title: "Scaling & Polishing",
    description: "Pembersihan karang gigi profesional untuk gigi bersih sehat.",
    price: "Mulai Rp 250.000",
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
  {
    icon: Puzzle,
    title: "Tambal Gigi",
    description:
      "Penanganan gigi berlubang dengan bahan komposit berkualitas tinggi.",
    price: "Mulai Rp 350.000",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: Scissors,
    title: "Cabut Gigi",
    description:
      "Pencabutan gigi dewasa dan anak dengan prosedur minimal trauma.",
    price: "Mulai Rp 200.000",
    color: "text-orange-500",
    bg: "bg-orange-50",
  },
  {
    icon: AlignCenter,
    title: "Behel / Kawat Gigi",
    description:
      "Perawatan ortodonti komprehensif untuk gigi yang rapi dan harmonis.",
    price: "Mulai Rp 6.000.000",
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    icon: Gem,
    title: "Veneer Gigi",
    description:
      "Perbaikan estetika gigi depan dengan lapisan porselen tipis premium.",
    price: "Mulai Rp 2.500.000",
    color: "text-pink-500",
    bg: "bg-pink-50",
  },
  {
    icon: Zap,
    title: "Pemutihan Gigi",
    description:
      "Bleaching profesional untuk senyum lebih cerah dan percaya diri.",
    price: "Mulai Rp 1.500.000",
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Layanan Kami
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Perawatan Gigi Lengkap
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
            Kami menyediakan berbagai layanan perawatan gigi untuk memenuhi
            kebutuhan kesehatan dan estetika seluruh keluarga Anda.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 group bg-white"
              >
                <CardContent className="p-7">
                  <div
                    className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className={`w-6 h-6 ${service.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="pt-3 border-t border-slate-100">
                    <span className="text-sky-600 font-bold text-sm">
                      {service.price}
                    </span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
