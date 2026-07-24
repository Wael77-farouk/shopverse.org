import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";

const routines = [
  {
    id: 1,
    slug: null,
    title: "لو عايزة تساعدك في اختيار الروتين وتعرفي معاكي استخدامه",
    image: assets.miss_img,
    isWhatsApp: true,
    whatsappLink: "https://wa.me/201203965665?text=" + encodeURIComponent("عايزة أعرف الروتين المناسب لبشرتي"),
  },
  {
    id: 2,
    slug: "oily-combination-acne-scars",
    title: "روتين البشرة الدهنية، المختلطة و المعرضه للحبوب ( اثار الحبوب)",
    image: assets.hobob_img,
  },
  {
    id: 3,
    slug: "oily-combination-over-25",
    title: "روتين البشرة الدهنية و المختلطة (فوق 25 سنة)",
    image: assets.aktar_img,
  },
  {
    id: 4,
    slug: "oily-combination-sensitive",
    title: "روتين البشرة الدهنية و المختلطة الحساسة",
    image: assets.hasas_img,
  },
  {
    id: 5,
    slug: "combination-oily",
    title: "روتين البشرة المختلطة و الدهنية",
    image: assets.mokhtalat_img,
  },
  {
    id: 6,
    slug: "oily-skin",
    title: "روتين البشرة الدهنية",
    image: assets.dohon_img,
  },
  {
    id: 7,
    slug: "brightening-pigmentation",
    title: "روتين التنقيح و معالجة التصبغات",
    image: assets.tasa_img,
  },
  {
    id: 8,
    slug: "dry-normal-skin",
    title: "روتين البشرة الجافة و العادية",
    image: assets.gaf_img,
  },
  {
    id: 9,
    slug: "anti-aging-over-40",
    title: "روتين محاربة التجاعيد و تضارة البشرة (فوق سن 40)",
    image: assets.tagaeid_img,
  },
  {
    id: 10,
    slug: "dark-circles",
    title: "روتين هالات تحت العين",
    image: assets.hala_img,
  },
  {
    id: 11,
    slug: "dry-body-hydration",
    title: "روتين ترطيب الجسم شديد الجفاف",
    image: assets.gafa_img,
  },
  {
    id: 13,
    slug: "under-eye-puffiness",
    title: "روتين انتفاخات تحت العين",
    image: assets.entfak_img,
  },
  {
    id: 14,
    slug: "hair-loss-and-thinning",
    title: "روتين تساقط الشعر و الفراغات",
    image: assets.tasakot_img,
  },
  {
    id: 15,
    slug: "dry-frizzy-hair",
    title: "روتين الشعر الجاف و الهايش",
    image: assets.gaf_img,
  },
  {
    id: 16,
    slug: "enlarged-pores",
    title: "روتين تنقيح المسام الواسعة",
    image: assets.wasa_img,
  },
  {
    id: 17,
    slug: "stretch-marks",
    title: "روتين معالجة الـ Stretch marks",
    image: assets.stretch_img,
  },
  {
    id: 18,
    slug: "keratosis-pilaris",
    title: "روتين معالجة جلد الوزة",
    image: assets.wezza_img,
  },
  {
    id: 19,
    slug: "sensitive-area",
    title: "روتين تفتيح المناطق الحساسة",
    image: assets.manatek_img,
  },
];

const RoutineCard = ({ routine }) => {
  const content = (
    <>
      <img
        src={routine.image}
        alt={routine.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-between p-5 text-white" dir="rtl">
        <div className="flex justify-end">
          {routine.price && (
            <span className="bg-white/90 text-gray-800 text-xs font-bold px-2 py-1 rounded-md">
              {routine.price} EGP
            </span>
          )}
        </div>
        <div>
          <h3 className="text-lg font-bold leading-snug mb-3 drop-shadow-md">
            {routine.title}
          </h3>
          <span className="inline-block bg-pink-600 hover:bg-pink-700 transition-colors text-white text-sm font-semibold px-4 py-2 rounded-lg">
            {routine.isWhatsApp ? "WhatsApp" : "اعرف أكتر"}
          </span>
        </div>
      </div>
    </>
  );

  const className =
    "group relative block overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 aspect-square";

  if (routine.isWhatsApp) {
    return (
      <a href={routine.whatsappLink} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link to={`/routines/${routine.slug}`} className={className}>
      {content}
    </Link>
  );
};

const Routines = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10" dir="rtl">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Routines</h1>
        <p className="text-sm text-gray-400">
          <Link to="/">Home</Link> / Routines
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {routines.map((routine) => (
          <RoutineCard key={routine.id} routine={routine} />
        ))}
      </div>
    </div>
  );
};

export default Routines;