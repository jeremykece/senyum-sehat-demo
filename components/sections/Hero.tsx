import { Button } from "@/components/ui/button";
import { Star, Clock } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-sky-50 via-white to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
              Menerima Pasien Baru
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight mb-5">
              Senyum Sehat,{" "}
              <span className="text-sky-500 whitespace-nowrap">Hidup Bahagia</span>
            </h1>
            <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-lg">
              Klinik gigi modern di Surabaya dengan dokter berpengalaman dan
              teknologi terkini. Layanan lengkap untuk seluruh keluarga.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <a href="#booking">
                <Button
                  size="lg"
                  className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-8"
                >
                  Booking Sekarang
                </Button>
              </a>
              <a href="#layanan">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-sky-300 text-sky-600 hover:bg-sky-50 font-semibold px-8"
                >
                  Lihat Layanan
                </Button>
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-700">
                  4.9/5
                </span>
                <span className="text-sm text-slate-500">dari 500+ pasien</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-sm">
                <Clock className="w-4 h-4 text-sky-500" />
                <span>Buka 7 hari, 09.00–21.00</span>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-sky-200 rounded-full blur-3xl opacity-30 scale-110" />
              <Image
                src="/images/hero-doctor.jpg"
                alt="Dokter Senyum Sehat Dental Care"
                width={520}
                height={520}
                className="relative rounded-2xl object-cover shadow-2xl"
                priority
              />
              {/* Floating badge */}
              <div className="hidden md:flex absolute -bottom-4 left-6 bg-white rounded-2xl shadow-lg px-4 py-3 items-center gap-3">
                <div className="w-10 h-10 bg-sky-100 rounded-full flex items-center justify-center">
                  <span className="text-sky-600 font-bold text-sm">15+</span>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Dokter</p>
                  <p className="text-sm font-semibold text-slate-800">
                    Spesialis
                  </p>
                </div>
              </div>
              <div className="hidden md:block absolute -top-4 right-6 bg-white rounded-2xl shadow-lg px-4 py-3">
                <p className="text-xs text-slate-500">Kepuasan Pasien</p>
                <p className="text-lg font-bold text-sky-600">98%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
