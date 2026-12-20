"use client";

import { useState } from "react";

type Trip = {
  id: number;
  from: string;
  to: string;
  departureTime: string;
  price: number;
  seatsAvailable: number;
  totalSeats: number;
};

const sampleTrips: Trip[] = [
  {
    id: 1,
    from: "محالمة",
    to: "الأبيار",
    departureTime: "08:00 صباحاً",
    price: 300,
    seatsAvailable: 3,
    totalSeats: 4,
  },
  {
    id: 2,
    from: "عين نعجة",
    to: "بوسماعيل",
    departureTime: "10:30 صباحاً",
    price: 500,
    seatsAvailable: 2,
    totalSeats: 4,
  },
  {
    id: 3,
    from: "الجزائر الوسطى",
    to: "البليدة",
    departureTime: "01:00 ظهراً",
    price: 400,
    seatsAvailable: 0,
    totalSeats: 4,
  },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [seatsCount, setSeatsCount] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const filteredTrips = sampleTrips.filter(
    (trip) =>
      trip.from.includes(search) ||
      trip.to.includes(search) ||
      trip.departureTime.includes(search)
  );

  async function handleConfirmBooking() {
    if (!selectedTrip) return;
    if (!customerName.trim() || !phone.trim()) {
      setMessage("يرجى إدخال الاسم ورقم الهاتف.");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      const res = await fetch(`${supabaseUrl}/rest/v1/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey || "",
          Authorization: `Bearer ${supabaseKey || ""}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          phone: phone.trim(),
          seats_count: seatsCount,
          status: "pending",
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        setMessage(`خطأ من Supabase: ${errText}`);
      } else {
        setMessage("تم تسجيل الحجز بنجاح!");
        setCustomerName("");
        setPhone("");
        setSeatsCount(1);
        setTimeout(() => {
          setSelectedTrip(null);
          setMessage(null);
        }, 1200);
      }
    } catch (err) {
      setMessage("تعذّر الاتصال بقاعدة البيانات.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-slate-950 text-white pb-16"
    >
      {/* الشريط العلوي */}
      <header className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center font-black text-slate-950 text-lg">
              م
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">مسار | Masar</h1>
              <p className="text-xs text-slate-400 mt-1">
                رحلات واضحة.. وقت وسعر ومقاعد محددة
              </p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            متاح الآن
          </span>
        </div>
      </header>

      {/* قسم العنوان والبحث */}
      <section className="max-w-4xl mx-auto px-5 pt-8 pb-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
          اختر رحلتك القادمة
        </h2>
        <p className="text-slate-400 text-sm mb-6">
          تعرّف على مكان الانطلاق، التوقيت، السعر، وعدد المقاعد المتبقية قبل
          الحجز.
        </p>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="ابحث عن مكان الانطلاق أو الوجهة..."
          className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
        />
      </section>

      {/* قائمة الرحلات */}
      <section className="max-w-4xl mx-auto px-5 space-y-4">
        {filteredTrips.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 text-sm">
            لا توجد رحلات مطابقة لبحثك حالياً.
          </div>
        ) : (
          filteredTrips.map((trip) => {
            const isFull = trip.seatsAvailable === 0;
            return (
              <div
                key={trip.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* المسار */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-lg font-bold">
                      <span>{trip.from}</span>
                      <span className="text-emerald-400">←</span>
                      <span>{trip.to}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-800">
                        وقت الانطلاق: {trip.departureTime}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-lg ${
                          isFull
                            ? "bg-red-500/15 text-red-400"
                            : "bg-emerald-500/15 text-emerald-400"
                        }`}
                      >
                        {isFull
                          ? "مكتملة (0 مقاعد)"
                          : `المقاعد المتاحة: ${trip.seatsAvailable} من ${trip.totalSeats}`}
                      </span>
                    </div>
                  </div>

                  {/* السعر وزر الحجز */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800">
                    <div className="text-xl font-extrabold text-emerald-400">
                      {trip.price}{" "}
                      <span className="text-xs font-normal text-slate-300">
                        دج
                      </span>
                    </div>
                    <button
                      disabled={isFull}
                      onClick={() => {
                        setMessage(null);
                        setSelectedTrip(trip);
                      }}
                      className={`px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                        isFull
                          ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                          : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                      }`}
                    >
                      {isFull ? "مكتملة" : "احجز مقعداً"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* نافذة تأكيد الحجز */}
      {selectedTrip && (
        <div className="fixed inset-0 z-20 bg-black/70 flex items-center justify-center p-5">
          <div className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-4">
            <h3 className="text-lg font-bold">تأكيد تفاصيل الرحلة</h3>
            <div className="text-sm text-slate-300 space-y-1.5">
              <p>
                <strong>من:</strong> {selectedTrip.from}
              </p>
              <p>
                <strong>إلى:</strong> {selectedTrip.to}
              </p>
              <p>
                <strong>وقت الانطلاق:</strong> {selectedTrip.departureTime}
              </p>
              <p>
                <strong>السعر:</strong> {selectedTrip.price} دج
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="الاسم الكامل"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="رقم الهاتف"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              />
              <input
                type="number"
                min={1}
                max={selectedTrip.seatsAvailable}
                value={seatsCount}
                onChange={(e) => setSeatsCount(Number(e.target.value) || 1)}
                placeholder="عدد المقاعد"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 text-sm"
              />
            </div>

            {message && (
              <p className="text-xs p-2.5 rounded-lg bg-slate-800 text-emerald-400">
                {message}
              </p>
            )}

            <div className="flex gap-2 pt-2">
              <button
                disabled={loading}
                onClick={handleConfirmBooking}
                className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-sm"
              >
                {loading ? "جاري الحفظ..." : "تم"}
              </button>
              <button
                disabled={loading}
                onClick={() => {
                  setSelectedTrip(null);
                  setMessage(null);
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
