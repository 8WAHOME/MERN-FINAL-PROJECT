import React from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaEye, FaHeart, FaRegHeart } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { useUser } from "@clerk/clerk-react";

// Great-circle distance in km
function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function whatsappNumber(phone, countryCode = "+254") {
  const digits = (phone || "").toString().replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("254") && digits.length === 12) return digits;
  if (digits.startsWith("0") && digits.length === 10) return "254" + digits.slice(1);
  if (digits.length === 9) return "254" + digits;
  return countryCode.replace("+", "") + digits;
}

// `userLocation` ({latitude, longitude}) is passed down by the page ONLY after the user
// chose "Near me". The card no longer asks the browser for location itself
// (before, every card triggered its own geolocation request).
export default function ProductCard({ item, userLocation = null }) {
  const { user } = useUser();
  const [liked, setLiked] = React.useState(false);
  const [imgLoaded, setImgLoaded] = React.useState(false);
  const [imgError, setImgError] = React.useState(false);

  const id = item?._id || item?.id;
  const isSold = item?.status === "sold" || item?.sold === true;
  const isDonation = item?.isDonation || Number(item?.price || 0) === 0;

  const role = user?.publicMetadata?.role;
  const showViews = (user?.id && user.id === item?.userId) || role === "admin" || role === "Admin";

  const phone = whatsappNumber(item?.sellerPhone, item?.countryCode || "+254");
  const priceText = isDonation ? "FREE" : `KSH ${(item?.price || 0).toLocaleString()}`;
  const whatsappHref = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(
        `Hi! I'm interested in "${item?.title || "this item"}" listed for ${isDonation ? "FREE" : priceText}. Is it still available?`
      )}`
    : null;

  let distance = null;
  const c = item?.coordinates;
  if (userLocation && c?.latitude != null && c?.longitude != null) {
    distance = distanceKm(userLocation.latitude, userLocation.longitude, c.latitude, c.longitude);
  }

  const cityName = item?.location ? item.location.split(",")[0] : "";

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-emerald-200 transition-all duration-300">
      {/* Image */}
      <div className="relative">
        <Link to={`/products/${id}`} className="block aspect-[4/3] bg-slate-100 overflow-hidden">
          {!imgError && item?.images?.[0] ? (
            <>
              {!imgLoaded && <div className="absolute inset-0 animate-pulse bg-slate-200" />}
              <img
                src={item.images[0]}
                alt={item.title || "Product image"}
                loading="lazy"
                onLoad={() => setImgLoaded(true)}
                onError={() => { setImgError(true); setImgLoaded(true); }}
                className={`w-full h-full object-cover transition duration-500 group-hover:scale-105 ${
                  imgLoaded ? "opacity-100" : "opacity-0"
                } ${isSold ? "grayscale" : ""}`}
              />
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
              <svg className="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.16-5.16a2.25 2.25 0 013.18 0l5.16 5.16m-1.5-1.5l1.41-1.41a2.25 2.25 0 013.18 0l2.25 2.25M3.75 19.5h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zM13.5 9.75h.008v.008H13.5V9.75z" /></svg>
              <span className="text-xs font-medium mt-1">No image</span>
            </div>
          )}
        </Link>

        {isDonation && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 text-white text-[11px] font-bold tracking-wide px-3 py-1 shadow">
            FREE DONATION
          </span>
        )}

        <button
          onClick={() => setLiked(!liked)}
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          className="absolute right-3 top-3 p-2 rounded-full bg-white/90 backdrop-blur shadow hover:scale-110 transition"
        >
          {liked ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-slate-600" />}
        </button>

        {showViews && (item?.views || 0) > 0 && (
          <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-black/70 text-white text-xs px-3 py-1 backdrop-blur">
            <FaEye className="text-[10px]" /> {item.views} views
          </span>
        )}

        {isSold && (
          <div className="absolute inset-0 bg-slate-900/55 flex items-center justify-center">
            <span className="bg-red-600 text-white font-bold tracking-wider px-5 py-2 rounded-lg -rotate-6 shadow-lg">
              SOLD
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 p-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full truncate">
            {item?.category || "Other"}
          </span>
          {distance != null && (
            <span className="text-xs font-medium text-sky-600 whitespace-nowrap">
              {distance < 1 ? "<1" : distance.toFixed(1)} km away
            </span>
          )}
        </div>

        <Link to={`/products/${id}`}>
          <h3 className="font-semibold text-slate-900 leading-snug line-clamp-2 group-hover:text-emerald-700 transition-colors">
            {item?.title || "Untitled item"}
          </h3>
        </Link>

        <div className="mt-1.5 flex items-center gap-1 text-xs text-slate-500">
          {cityName && (
            <>
              <MdLocationOn className="shrink-0" />
              <span className="truncate">{cityName}</span>
              <span aria-hidden>·</span>
            </>
          )}
          <span className="capitalize">{item?.condition || "good"}</span>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className={`text-xl font-extrabold tracking-tight ${isDonation ? "text-emerald-600" : "text-slate-900"}`}>
            {priceText}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${id}`}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-700 transition"
            >
              View
            </Link>
            {whatsappHref && !isSold && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message seller on WhatsApp"
                className="p-2.5 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition"
              >
                <FaWhatsapp className="text-lg" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
