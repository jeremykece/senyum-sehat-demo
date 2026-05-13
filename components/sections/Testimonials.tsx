import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    text: "Pelayanannya ramah, dokternya teliti. Harga juga reasonable. Sangat puas dengan hasilnya!",
    name: "Ibu Diana",
    age: "34 tahun",
    avatar: "https://i.pravatar.cc/150?img=44",
    rating: 5,
  },
  {
    text: "Tempat bersih, peralatan modern. Anak saya yang biasanya takut ke dokter gigi jadi nyaman di sini.",
    name: "Bapak Hendra",
    age: "42 tahun",
    avatar: "https://i.pravatar.cc/150?img=12",
    rating: 5,
  },
  {
    text: "Booking via WhatsApp gampang, gak perlu antri lama. Dokternya profesional. Recommended!",
    name: "Mbak Citra",
    age: "28 tahun",
    avatar: "https://i.pravatar.cc/150?img=23",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Testimoni
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Apa Kata Pasien Kami
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
            Kepuasan pasien adalah prioritas utama kami. Lihat apa yang mereka
            katakan tentang pengalaman di klinik kami.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card
              key={t.name}
              className="border-slate-200 hover:shadow-lg transition-all duration-300 bg-white"
            >
              <CardContent className="p-7">
                <Quote className="w-8 h-8 text-sky-200 mb-4" />
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 text-sm">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={44}
                    height={44}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      {t.name}
                    </p>
                    <p className="text-slate-400 text-xs">{t.age}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "500+", label: "Pasien Puas" },
            { value: "4.9", label: "Rating Google" },
            { value: "15+", label: "Dokter Spesialis" },
            { value: "10+", label: "Tahun Berpengalaman" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-sky-600 mb-1">
                {stat.value}
              </p>
              <p className="text-slate-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
