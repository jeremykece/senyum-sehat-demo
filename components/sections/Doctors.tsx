import { Card, CardContent } from "@/components/ui/card";
import { BadgeCheck } from "lucide-react";
import Image from "next/image";

const doctors = [
  {
    name: "drg. Andika Pratama",
    specialty: "Dokter Gigi Umum",
    experience: "8 tahun pengalaman",
    image: "/images/dr-andika.jpg",
  },
  {
    name: "drg. Sarah Wijaya, Sp.Ort",
    specialty: "Spesialis Ortodonti",
    experience: "6 tahun pengalaman",
    image: "/images/dr-sarah.jpg",
  },
  {
    name: "drg. Reza Mahendra, Sp.KG",
    specialty: "Spesialis Konservasi Gigi",
    experience: "10 tahun pengalaman",
    image: "/images/dr-reza.jpg",
  },
];

export default function Doctors() {
  return (
    <section id="dokter" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Tim Medis
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Dokter Berpengalaman Kami
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
            Ditangani oleh dokter gigi spesialis bersertifikat PDGI dengan
            pengalaman bertahun-tahun.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <Card
              key={doctor.name}
              className="border-slate-200 hover:border-sky-200 hover:shadow-lg transition-all duration-300 text-center group"
            >
              <CardContent className="p-8">
                <div className="flex justify-center mb-5">
                  <div className="relative">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      width={120}
                      height={120}
                      className="rounded-full object-cover ring-4 ring-sky-100 group-hover:ring-sky-300 transition-all"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-sky-500 rounded-full p-1">
                      <BadgeCheck className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {doctor.name}
                </h3>
                <p className="text-sky-600 font-medium text-sm mb-2">
                  {doctor.specialty}
                </p>
                <p className="text-slate-400 text-sm">{doctor.experience}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
