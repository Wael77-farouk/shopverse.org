import React from "react";
import { useParams, Link } from "react-router-dom";
import { assets } from "../assets/assets";

const WHATSAPP_NUMBER = "201203965665"; // بدون + وبدون مسافات

const routinesData = {
  "oily-combination-acne-scars": {
    title: "روتين البشرة الدهنية، المختلطة و المعرضه للحبوب ( اثار الحبوب)",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Vichy",
        image: assets.vichy_img,
        price: 275,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Toner",
        name: "Bio Sensitive Calming Cream 50ml",
        image: assets.biosensitive_img,
        price: 320,
        oldPrice: 380,
        rating: 4,
      },
      {
        id: 3,
        step: "Serum",
        name: "Dermactive Repair Cream 50ml",
        image: assets.derma_img,
        price: 450,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 4,
        step: "Moisturizer",
        name: "Tetra Glow Brightening Serum 30ml",
        image: assets.tetraglow_img,
        price: 329,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 5,
        step: "Sunscreen",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 375,
        oldPrice: 415,
        rating: 4,
      },
    ],
  },
  "oily-combination-over-25": {
    title: "روتين البشرة الدهنية و المختلطة (فوق 25 سنة)",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "La Roche-Posay Moisturizer 50ml",
        image: assets.larouchmoisturizer_img,
        price: 260,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Serum",
        name: "Vichy Mineral Sunscreen SPF50",
        image: assets.vichy_img,
        price: 495,
        oldPrice: 550,
        rating: 5,
      },
      {
        id: 3,
        step: "Moisturizer",
        name: "CeraVe Eye Repair Cream 14ml",
        image: assets.ceraveyerepair_immg,
        price: 340,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 4,
        step: "Sunscreen",
        name: "Starville Radiance Serum 30ml",
        image: assets.starville_img,
        price: 375,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "oily-combination-sensitive": {
    title: "روتين البشرة الدهنية و المختلطة الحساسة",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Daky White Brightening Cream 50ml",
        image: assets.dakywhite_img,
        price: 280,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Toner",
        name: "Moist-1 Soothing Cream 50ml",
        image: assets.moistoner_img,
        price: 310,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 3,
        step: "Moisturizer",
        name: "Eucerin Pigment Control Serum 30ml",
        image: assets.eucerinpigment_img,
        price: 350,
        oldPrice: 390,
        rating: 5,
      },
      {
        id: 4,
        step: "Sunscreen",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 390,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "combination-oily": {
    title: "روتين البشرة المختلطة و الدهنية",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Hydrating Toner 200ml",
        image: assets.moistoner_img,
        price: 265,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Serum",
        name: "Vacation Glow Serum 30ml",
        image: assets.vacationserum_img,
        price: 430,
        oldPrice: 480,
        rating: 5,
      },
      {
        id: 3,
        step: "Moisturizer",
        name: "Larouch-Posay Moisturizer 50ml",
        image: assets.larouchmoisturizer_img,
        price: 315,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 4,
        step: "Sunscreen",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 375,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "oily-skin": {
    title: "روتين البشرة الدهنية",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Bio Sensitive Calming Cream 50ml",
        image: assets.biosensitive_img,
        price: 270,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Toner",
        name: "Dermactive Repair Cream 50ml",
        image: assets.derma_img,
        price: 300,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 3,
        step: "Serum",
        name: "Tetra Glow Brightening Serum 30ml",
        image: assets.tetraglow_img,
        price: 420,
        oldPrice: 460,
        rating: 5,
      },
      {
        id: 4,
        step: "Moisturizer",
        name: "La Roche-Posay Moisturizer 50ml",
        image: assets.larouchmoisturizer_img,
        price: 310,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 5,
        step: "Sunscreen",
        name: "BOBAI Sunscreen SPF50",
        image: assets.bobaisun_img,
        price: 380,
        oldPrice: null,
        rating: 5,
      },
    ],
  },
  "brightening-pigmentation": {
    title: "روتين التنقيح و معالجة التصبغات",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Vichy Mineral Sunscreen SPF50",
        image: assets.vichy_img,
        price: 285,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Serum",
        name: "CeraVe Eye Repair Cream 14ml",
        image: assets.ceraveyerepair_immg,
        price: 520,
        oldPrice: 580,
        rating: 5,
      },
      {
        id: 3,
        step: "Treatment",
        name: "Starville Radiance Serum 30ml",
        image: assets.starville_img,
        price: 460,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 4,
        step: "Sunscreen",
        name: "Daky White Brightening Cream 50ml",
        image: assets.dakywhite_img,
        price: 375,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "dry-normal-skin": {
    title: "روتين البشرة الجافة و العادية",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Vichy",
        image: assets.vichy_img,
        price: 275,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Serum",
        name: "Eucerin Pigment Control Serum 30ml",
        image: assets.eucerinpigment_img,
        price: 440,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 3,
        step: "Moisturizer",
        name: "Larouch-Posay Moisturizer 50ml",
        image: assets.larouchmoisturizer_img,
        price: 360,
        oldPrice: 400,
        rating: 5,
      },
      {
        id: 4,
        step: "Sunscreen",
        name: "Hydrating Toner 200ml",
        image: assets.moistoner_img,
        price: 380,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "anti-aging-over-40": {
    title: "روتين محاربة التجاعيد و تضارة البشرة (فوق سن 40)",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "Vacation Glow Serum 30ml",
        image: assets.vacationserum_img,
        price: 320,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Serum",
        name: "Bioaisun Sunscreen SPF50",
        image: assets.bobaisun_img,
        price: 650,
        oldPrice: 720,
        rating: 5,
      },
      {
        id: 3,
        step: "Eye Cream",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 480,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 4,
        step: "Moisturizer",
        name: "Bio Sensitive Calming Cream 50ml",
        image: assets.biosensitive_img,
        price: 520,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 5,
        step: "Sunscreen",
        name: "Dermactive Repair Cream 50ml",
        image: assets.derma_img,
        price: 400,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "dark-circles": {
    title: "روتين هالات تحت العين",
    products: [
      {
        id: 1,
        step: "Eye Cream",
        name: "CeraVe Eye Repair Cream 14ml",
        image: assets.ceraveyerepair_immg,
        price: 380,
        oldPrice: 420,
        rating: 5,
      },
      {
        id: 2,
        step: "Serum",
        name: "Vacation Glow Serum 30ml",
        image: assets.vacationserum_img,
        price: 420,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 3,
        step: "Mask",
        name: "Optimal Moisture Quenching Mask 100ml",
        image: assets.mask_img,
        price: 250,
        oldPrice: null,
        rating: 5,
      },
    ],
  },
  "dry-body-hydration": {
    title: "روتين ترطيب الجسم شديد الجفاف",
    products: [
      {
        id: 1,
        step: "Body Wash",
        name: "Vichy Mineral Sunscreen SPF50",
        image: assets.vichy_img,
        price: 300,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Body Lotion",
        name: "CeraVe Eye Repair Cream 14ml",
        image: assets.ceraveyerepair_immg,
        price: 350,
        oldPrice: 390,
        rating: 5,
      },
      {
        id: 3,
        step: "Body Oil",
        name: "Starville Radiance Serum 30ml",
        image: assets.starville_img,
        price: 400,
        oldPrice: null,
        rating: 5,
      },
    ],
  },
  "dark-circles-puffiness": {
    title: "روتين هالات و خفوة تحت العين",
    products: [
      {
        id: 1,
        step: "Eye Cream",
        name: "Daky White Brightening Cream 50ml",
        image: assets.dakywhite_img,
        price: 390,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 2,
        step: "Serum",
        name: "Manatek Soothing Cream 50ml",
        image: assets.manatek_img,
        price: 430,
        oldPrice: 470,
        rating: 4,
      },
      {
        id: 3,
        step: "Mask",
        name: "Eucerin Pigment Control Serum 30ml",
        image: assets.eucerinpigment_img,
        price: 260,
        oldPrice: null,
        rating: 5,
      },
    ],
  },
  "under-eye-puffiness": {
    title: "روتين انتفاخات تحت العين",
    products: [
      {
        id: 1,
        step: "Eye Roller",
        name: "Hair Beauty Eye Roller",
        image: assets.eyeroller_img,
        price: 340,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Serum",
        name: "Vacation Glow Serum 30ml",
        image: assets.vacationserum_img,
        price: 410,
        oldPrice: 450,
        rating: 5,
      },
      {
        id: 3,
        step: "Mask",
        name: "Optimal Moisture Quenching Mask 100ml",
        image: assets.mask_img,
        price: 240,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "hair-loss-and-thinning": {
    title: "روتين تساقط الشعر و الفراغات",
    products: [
      {
        id: 1,
        step: "Shampoo",
        name: "Elvive Shampoo 200ml",
        image: assets.elevive_img,
        price: 350,
        oldPrice: 390,
        rating: 5,
      },
      {
        id: 2,
        step: "Serum",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 480,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 3,
        step: "Tonic",
        name: "Bio Sensitive Calming Cream 50ml",
        image: assets.biosensitive_img,
        price: 400,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 4,
        step: "Supplement",
        name: "Dermactive Repair Cream 50ml",
        image: assets.derma_img,
        price: 320,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "dry-frizzy-hair": {
    title: "روتين الشعر الجاف و الهايش",
    products: [
      {
        id: 1,
        step: "Shampoo",
        name: "Tetra Glow Brightening Serum 30ml",
        image: assets.tetraglow_img,
        price: 320,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Conditioner",
        name: "Clary Hair Serum 30ml",
        image: assets.clary_img,
        price: 330,
        oldPrice: 370,
        rating: 5,
      },
      {
        id: 3,
        step: "Hair Mask",
        name: "La Roche-Posay Moisturizer 50ml",
        image: assets.larouchmoisturizer_img,
        price: 380,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 4,
        step: "Oil",
        name: "Vichy Mineral Sunscreen SPF50",
        image: assets.vichy_img,
        price: 350,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "enlarged-pores": {
    title: "روتين تنقيح المسام الواسعة",
    products: [
      {
        id: 1,
        step: "Cleanser",
        name: "CeraVe Eye Repair Cream 14ml",
        image: assets.ceraveyerepair_immg,
        price: 270,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Toner",
        name: "Starville Radiance Serum 30ml",
        image: assets.starville_img,
        price: 310,
        oldPrice: 350,
        rating: 5,
      },
      {
        id: 3,
        step: "Serum",
        name: "Daky White Brightening Cream 50ml",
        image: assets.dakywhite_img,
        price: 420,
        oldPrice: null,
        rating: 5,
      },
      {
        id: 4,
        step: "Mask",
        name: "Optimal Moisture Quenching Mask 100ml",
        image: assets.mask_img,
        price: 300,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "stretch-marks": {
    title: "روتين معالجة الـ Stretch marks",
    products: [
      {
        id: 1,
        step: "Body Oil",
        name: "Eucerin Pigment Control Serum 30ml",
        image: assets.eucerinpigment_img,
        price: 400,
        oldPrice: 450,
        rating: 5,
      },
      {
        id: 2,
        step: "Cream",
        name: "Tetra Glow",
        image: assets.tetraglow_img,
        price: 380,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 3,
        step: "Serum",
        name: "Vacation Serum",
        image: assets.vacationserum_img,
        price: 460,
        oldPrice: null,
        rating: 5,
      },
    ],
  },
  "keratosis-pilaris": {
    title: "روتين معالجة جلد الوزة",
    products: [
      {
        id: 1,
        step: "Exfoliator",
        name: "Vacation Glow Serum 30ml",
        image: assets.vacationserum_img,
        price: 340,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Cream",
        name: "Bioaisun Sunscreen SPF50",
        image: assets.bobaisun_img,
        price: 390,
        oldPrice: 430,
        rating: 5,
      },
      {
        id: 3,
        step: "Body Oil",
        name: "Kolagra Sun SPF50 Cream",
        image: assets.kolagrasun_img,
        price: 370,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
  "sensitive-area": {
    title: "روتين تفتيح المناطق الحساسة",
    products: [
      {
        id: 1,
        step: "Exfoliator",
        name: "Bio Sensitive Calming Cream 50ml",
        image: assets.biosensitive_img,
        price: 340,
        oldPrice: null,
        rating: 4,
      },
      {
        id: 2,
        step: "Cream",
        name: "Dermactive Repair Cream 50ml",
        image: assets.derma_img,
        price: 390,
        oldPrice: 430,
        rating: 5,
      },
      {
        id: 3,
        step: "Body Oil",
        name: "Tetra Glow Brightening Serum 30ml",
        image: assets.tetraglow_img,
        price: 370,
        oldPrice: null,
        rating: 4,
      },
    ],
  },
};

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5 text-pink-600">
    {[...Array(5)].map((_, i) => (
      <span key={i}>{i < rating ? "★" : "☆"}</span>
    ))}
  </div>
);

const ProductCard = ({ product, routineTitle }) => {
  const message = encodeURIComponent(
    `أريد طلب: ${product.name}\nضمن روتين: ${routineTitle}\nالسعر: ${product.price} EGP`,
  );
  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white">
      <div className="relative">
        {product.oldPrice && (
          <span className="absolute top-2 left-2 bg-pink-700 text-white text-xs font-bold px-2 py-1 rounded">
            Sale
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover"
        />
      </div>
      <div className="p-4 text-center">
        <span className="text-xs text-gray-400 uppercase tracking-wide">
          {product.step}
        </span>
        <h3 className="text-sm font-medium text-gray-800 mt-1 mb-2 min-h-[40px]">
          {product.name}
        </h3>
        <div className="flex justify-center mb-2">
          <StarRating rating={product.rating} />
        </div>
        <div className="mb-3">
          {product.oldPrice ? (
            <>
              <span className="text-gray-400 line-through text-sm mr-2">
                {product.oldPrice} EGP
              </span>
              <span className="text-pink-700 font-semibold">
                {product.price} EGP
              </span>
            </>
          ) : (
            <span className="text-gray-800 font-semibold">
              {product.price} EGP
            </span>
          )}
        </div>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-green-600 hover:bg-green-700 transition-colors text-white text-sm font-semibold py-2 rounded-lg"
        >
          اطلب المنتج ده
        </a>
      </div>
    </div>
  );
};

const RoutineDetail = () => {
  const { slug } = useParams();
  const routine = routinesData[slug];

  if (!routine) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-3">
          Routine not found
        </h2>
        <Link to="/routines" className="text-pink-600 hover:underline">
          Back to Routines
        </Link>
      </div>
    );
  }

  const totalPrice = routine.products.reduce((sum, p) => sum + p.price, 0);
  const fullRoutineMessage = encodeURIComponent(
    `أريد طلب روتين: ${routine.title}\n\n` +
      routine.products
        .map((p, i) => `${i + 1}. ${p.name} (${p.step}) - ${p.price} EGP`)
        .join("\n") +
      `\n\nالإجمالي التقريبي: ${totalPrice} EGP`,
  );
  const fullRoutineWhatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${fullRoutineMessage}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10" dir="rtl">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {routine.title}
        </h1>
        <p className="text-sm text-gray-400">
          <Link to="/">الرئيسية</Link> / <Link to="/routines">الروتينات</Link> /{" "}
          {routine.title}
        </p>
      </div>

      <div className="text-center mb-10">
        <a
          href={fullRoutineWhatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-pink-700 hover:bg-pink-800 transition-colors text-white font-semibold px-8 py-3 rounded-xl shadow-sm"
        >
          اطلب الروتين بالكامل ({totalPrice} EGP)
        </a>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        dir="ltr"
      >
        {routine.products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            routineTitle={routine.title}
          />
        ))}
      </div>
    </div>
  );
};

export default RoutineDetail;
