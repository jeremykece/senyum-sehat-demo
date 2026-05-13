import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Apakah klinik menerima BPJS?",
    a: "Saat ini kami melayani pembayaran tunai, transfer, dan kartu kredit. Layanan BPJS belum tersedia, namun kami menawarkan harga yang terjangkau dan transparan untuk setiap prosedur.",
  },
  {
    q: "Berapa lama proses pemasangan behel?",
    a: "Konsultasi awal membutuhkan waktu sekitar 30 menit untuk pemeriksaan dan perencanaan. Proses pemasangan behel sendiri memakan waktu 1–2 jam tergantung kondisi dan kompleksitas gigi pasien.",
  },
  {
    q: "Apakah perlu booking dulu sebelum datang?",
    a: "Sangat disarankan untuk booking terlebih dahulu via WhatsApp agar Anda mendapatkan slot waktu yang pasti dan terhindar dari antrian panjang. Pasien tanpa booking tetap dilayani sesuai ketersediaan slot.",
  },
  {
    q: "Apakah ada layanan untuk anak-anak?",
    a: "Ya, kami memiliki dokter khusus pedodonsia (dokter gigi anak) dan ruangan ramah anak yang dirancang agar anak merasa nyaman. Kami juga menggunakan teknik komunikasi khusus untuk mengurangi rasa takut.",
  },
  {
    q: "Bagaimana cara pembayaran di klinik?",
    a: "Kami menerima berbagai metode pembayaran: tunai, transfer bank (BCA, Mandiri, BNI), kartu debit/kredit, dan QRIS. Untuk perawatan bernilai besar, tersedia opsi cicilan melalui kartu kredit.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg mx-auto leading-relaxed">
            Tidak menemukan jawaban yang Anda cari? Hubungi kami langsung via
            WhatsApp.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion className="space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="border border-slate-200 rounded-xl px-6 hover:border-sky-200 transition-colors"
              >
                <AccordionTrigger className="text-slate-900 font-semibold text-left hover:text-sky-600 hover:no-underline focus-visible:ring-0 focus-visible:border-transparent py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
