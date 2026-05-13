"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MessageCircle, CheckCircle } from "lucide-react";

const services = [
  "Scaling & Polishing",
  "Tambal Gigi",
  "Cabut Gigi",
  "Behel / Kawat Gigi",
  "Veneer Gigi",
  "Pemutihan Gigi",
];

type FormData = {
  name: string;
  whatsapp: string;
  service: string;
  date: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function BookingForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    whatsapp: "",
    service: "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Nama wajib diisi.";
    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = "Nomor WhatsApp wajib diisi.";
    } else if (!/^\d{10,15}$/.test(form.whatsapp.replace(/[\s-]/g, ""))) {
      newErrors.whatsapp = "Nomor WhatsApp tidak valid (min. 10 digit angka).";
    }
    if (!form.service) newErrors.service = "Pilih layanan yang diminati.";
    if (!form.date) newErrors.date = "Tanggal preferensi wajib dipilih.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedDate = new Date(form.date).toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const text = [
      `Halo, saya ingin booking konsultasi:`,
      `Nama: ${form.name}`,
      `Layanan: ${form.service}`,
      `Tanggal: ${formattedDate}`,
      form.message ? `Catatan: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const waNumber = "6281234567890";
    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

    setSubmitted(true);
    setTimeout(() => {
      window.open(waUrl, "_blank");
    }, 500);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-20 md:py-24 bg-sky-600">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <div className="text-white">
            <p className="text-sky-200 font-semibold text-sm uppercase tracking-widest mb-4">
              Booking Sekarang
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5">
              Konsultasi Gratis Untuk Anda
            </h2>
            <p className="text-sky-100 leading-relaxed mb-8">
              Isi form di bawah dan kami akan menghubungi Anda via WhatsApp
              dalam <strong>1 jam</strong>. Konsultasi awal gratis, tanpa biaya
              tersembunyi.
            </p>
            <ul className="space-y-3">
              {[
                "Respon cepat via WhatsApp",
                "Konsultasi awal tanpa biaya",
                "Jadwal fleksibel 7 hari seminggu",
                "Parkir tersedia & mudah dijangkau",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sky-100">
                  <CheckCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Berhasil!
                </h3>
                <p className="text-slate-500 text-sm">
                  Anda akan diarahkan ke WhatsApp. Jika tidak otomatis,{" "}
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sky-600 font-medium underline"
                  >
                    coba lagi.
                  </button>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  Form Booking
                </h3>
                <p className="text-slate-400 text-sm mb-2">
                  Semua field bertanda * wajib diisi.
                </p>

                {/* Nama */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Nama Lengkap *
                  </label>
                  <Input
                    placeholder="Contoh: Budi Santoso"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className={errors.name ? "border-red-400" : ""}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Nomor WhatsApp *
                  </label>
                  <Input
                    type="tel"
                    placeholder="Contoh: 08123456789"
                    value={form.whatsapp}
                    onChange={(e) => handleChange("whatsapp", e.target.value)}
                    className={errors.whatsapp ? "border-red-400" : ""}
                  />
                  {errors.whatsapp && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                {/* Layanan */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Layanan yang Diminati *
                  </label>
                  <Select
                    value={form.service}
                    onValueChange={(v) => handleChange("service", v ?? "")}
                  >
                    <SelectTrigger
                      className={errors.service ? "border-red-400" : ""}
                    >
                      <SelectValue placeholder="Pilih layanan..." />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.service && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Tanggal */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Tanggal Preferensi *
                  </label>
                  <Input
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => handleChange("date", e.target.value)}
                    className={errors.date ? "border-red-400" : ""}
                  />
                  {errors.date && (
                    <p className="text-red-500 text-xs mt-1">{errors.date}</p>
                  )}
                </div>

                {/* Pesan */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Pesan Tambahan{" "}
                    <span className="text-slate-400 font-normal">
                      (opsional)
                    </span>
                  </label>
                  <Textarea
                    placeholder="Ceritakan kondisi gigi Anda atau pertanyaan lain..."
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-6 text-base gap-2"
                  size="lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Kirim via WhatsApp
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
