// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { api } from "../utils/api";
import ProductCard from "../components/productCard";
import Loader from "../components/loader";
import { Link } from "react-router-dom";
import { categories, popularCategories } from "../utils/categories";
import {
  DevicePhoneMobileIcon,
  HomeModernIcon,
  ShoppingBagIcon,
  BookOpenIcon,
  TrophyIcon,
  TruckIcon,
  BuildingStorefrontIcon,
  BriefcaseIcon,
  HeartIcon,
  SparklesIcon,
  PuzzlePieceIcon,
  PaintBrushIcon,
  MusicalNoteIcon,
  ScissorsIcon,
  WrenchIcon,
  GlobeAltIcon,
  CakeIcon,
  CogIcon,
  CubeIcon,
} from "@heroicons/react/24/outline";

// Icon mapping for categories
const categoryIcons = {
  'Electronics': DevicePhoneMobileIcon,
  'Furniture & Home Decor': HomeModernIcon,
  'Fashion & Accessories': ShoppingBagIcon,
  'Books & Education': BookOpenIcon,
  'Sports & Outdoors': TrophyIcon,
  'Vehicles & Automotive': TruckIcon,
  'Real Estate': BuildingStorefrontIcon,
  'Jobs & Services': BriefcaseIcon,
  'Pets & Animals': HeartIcon,
  'Health & Beauty': SparklesIcon,
  'Toys & Games': PuzzlePieceIcon,
  'Baby & Kids': HeartIcon,
  'Art & Collectibles': PaintBrushIcon,
  'Musical Instruments': MusicalNoteIcon,
  'Office Supplies': ScissorsIcon,
  'Tools & DIY': WrenchIcon,
  'Travel & Luggage': GlobeAltIcon,
  'Food & Beverages': CakeIcon,
  'Agriculture & Farming': TruckIcon,
  'Industrial Equipment': CogIcon,
  'Other': CubeIcon,
};

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredItems, setFeaturedItems] = useState([]);

  async function load() {
    try {
      const data = await api("/products");
      console.log("Home API Response:", data); // Debug log
      
      // Handle different response formats
      let products = [];
      if (Array.isArray(data)) {
        products = data;
      } else if (data && data.products) {
        products = data.products;
      } else if (data && data.success && data.products) {
        products = data.products;
      }
      
      console.log("Processed products:", products); // Debug log
      
      // Validate and fix product images
      const validatedProducts = products.map(product => ({
        ...product,
        images: Array.isArray(product.images) ? product.images : 
               product.image ? [product.image] : 
               ['/api/placeholder/400/300'],
        price: product.price || 0,
        title: product.title || 'Untitled Item',
        location: product.location || 'Location not specified'
      }));
      
      setItems(validatedProducts);
      setFeaturedItems(validatedProducts.slice(0, 8));
    } catch (err) {
      console.error("Home load error", err);
      setItems([]);
      setFeaturedItems([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white">
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 lg:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to{" "}
            <span className="block bg-gradient-to-r from-amber-300 to-yellow-300 bg-clip-text text-transparent">
              RummageBazaar
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-emerald-100 max-w-3xl mx-auto">
            Your premier marketplace for Donation, Buying and Selling quality items.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/browse"
              className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              Start Shopping
            </Link>

            <Link
              to="/create"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-emerald-700 transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <CubeIcon className="w-5 h-5" />
              Sell an Item
            </Link>
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Popular Categories
          </h2>
          <p className="text-xl text-gray-600">
            Explore top categories filled with quality items.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {popularCategories.map((catName) => {
            const IconComponent = categoryIcons[catName] || CubeIcon;
            return (
              <Link
                key={catName}
                to={`/browse?category=${encodeURIComponent(catName)}`}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 border border-gray-100"
              >
                <div className="p-6 text-center">
                  {/* Professional Icon Container */}
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="font-bold text-gray-800 group-hover:text-emerald-700 transition-colors text-sm leading-tight">
                    {catName}
                  </h3>
                  
                  {/* View More Indicator */}
                  <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs text-emerald-600 font-semibold">
                      View Items →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-24 bg-white rounded-3xl shadow-sm -mt-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fresh Listings
          </h2>
          <p className="text-xl text-gray-600">Recently added items you might love.</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader />
          </div>
        ) : featuredItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <CubeIcon className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">No listings yet</h3>
            <p className="text-gray-500 mb-6">Be the first to list an item!</p>
            <Link
              to="/create"
              className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <CubeIcon className="w-4 h-4" />
              Create First Listing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.map((item) => (
              <ProductCard key={item._id} item={item} />
            ))}
          </div>
        )}

        {!loading && featuredItems.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transform hover:scale-105 shadow-lg transition-all"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              View All Listings →
            </Link>
          </div>
        )}
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { icon: HeartIcon, value: "Free", label: "Donate items to people who need them" },
            { icon: GlobeAltIcon, value: "Local", label: "Find listings near you" },
            { icon: SparklesIcon, value: "Simple", label: "List an item in minutes" },
            { icon: TrophyIcon, value: "Green", label: "Reuse more, waste less (SDG 12)" },
          ].map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-emerald-100 flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-emerald-600" />
                </div>
                <div className="text-3xl font-bold text-emerald-600 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Next Treasure?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">
            Join thousands of Donators Buyers and Sellers on RummageBazaar
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/browse"
              className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              Browse Listings
            </Link>
            <Link
              to="/create"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <CubeIcon className="w-5 h-5" />
              Start Selling
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import ProductCard from "../components/productCard";
import { popularCategories } from "../utils/categories";
import {
  DevicePhoneMobileIcon,
  HomeModernIcon,
  ShoppingBagIcon,
  BookOpenIcon,
  TrophyIcon,
  TruckIcon,
  BuildingStorefrontIcon,
  BriefcaseIcon,
  HeartIcon,
  SparklesIcon,
  PuzzlePieceIcon,
  PaintBrushIcon,
  MusicalNoteIcon,
  ScissorsIcon,
  WrenchIcon,
  GlobeAltIcon,
  CakeIcon,
  CogIcon,
  CubeIcon,
  MagnifyingGlassIcon,
  ArrowRightIcon,
  CameraIcon,
  ChatBubbleLeftRightIcon,
  MapPinIcon,
  ArrowPathRoundedSquareIcon,
} from "@heroicons/react/24/outline";

// Icon mapping for categories
const categoryIcons = {
  "Electronics": DevicePhoneMobileIcon,
  "Furniture & Home Decor": HomeModernIcon,
  "Fashion & Accessories": ShoppingBagIcon,
  "Books & Education": BookOpenIcon,
  "Sports & Outdoors": TrophyIcon,
  "Vehicles & Automotive": TruckIcon,
  "Real Estate": BuildingStorefrontIcon,
  "Jobs & Services": BriefcaseIcon,
  "Pets & Animals": HeartIcon,
  "Health & Beauty": SparklesIcon,
  "Toys & Games": PuzzlePieceIcon,
  "Baby & Kids": HeartIcon,
  "Art & Collectibles": PaintBrushIcon,
  "Musical Instruments": MusicalNoteIcon,
  "Office Supplies": ScissorsIcon,
  "Tools & DIY": WrenchIcon,
  "Travel & Luggage": GlobeAltIcon,
  "Food & Beverages": CakeIcon,
  "Agriculture & Farming": TruckIcon,
  "Industrial Equipment": CogIcon,
  "Other": CubeIcon,
};

const STEPS = [
  { icon: CameraIcon, title: "List in minutes", text: "Add photos, a price (or mark it free), and where you are. Your listing goes live right away." },
  { icon: ChatBubbleLeftRightIcon, title: "Chat on WhatsApp", text: "Interested buyers message you directly. No middlemen, no fees, no waiting." },
  { icon: MapPinIcon, title: "Meet and exchange", text: "Agree a time and place nearby, hand over the item, and mark it as sold." },
];

function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden animate-pulse">
      <div className="aspect-[4/3] bg-slate-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-1/3 rounded bg-slate-200" />
        <div className="h-4 w-3/4 rounded bg-slate-200" />
        <div className="h-6 w-1/2 rounded bg-slate-200" />
      </div>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [featuredItems, setFeaturedItems] = useState([]);
  const [heroQuery, setHeroQuery] = useState("");

  async function load() {
    try {
      // Only the newest few listings are needed on the home page
      const data = await api("/products?limit=8");

      // Handle different response formats
      let products = [];
      if (Array.isArray(data)) {
        products = data;
      } else if (data && data.products) {
        products = data.products;
      }

      // Validate and fix product images
      const validatedProducts = products.map((product) => ({
        ...product,
        images: Array.isArray(product.images) ? product.images : product.image ? [product.image] : [],
        price: product.price || 0,
        title: product.title || "Untitled Item",
        location: product.location || "Location not specified",
      }));

      setItems(validatedProducts);
      setFeaturedItems(validatedProducts.slice(0, 8));
    } catch (err) {
      console.error("Home load error", err);
      setItems([]);
      setFeaturedItems([]);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const q = heroQuery.trim();
    navigate(q ? `/browse?search=${encodeURIComponent(q)}` : "/browse");
  }

  return (
    <div className="bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.18) 0, transparent 40%), radial-gradient(circle at 85% 70%, rgba(94,234,212,0.30) 0, transparent 45%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-28 lg:pt-28 lg:pb-36 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/25 px-4 py-1.5 text-sm font-medium text-emerald-50 backdrop-blur">
            <ArrowPathRoundedSquareIcon className="w-4 h-4" />
            Buy, sell and donate second-hand goods
          </p>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Give great things
            <span className="block text-amber-300">a second life</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-emerald-50/90 max-w-2xl mx-auto leading-relaxed">
            Find quality items near you at fair prices, sell what you no longer need, or pass it on for free to someone who will.
          </p>

          <form onSubmit={handleSearch} role="search" className="mt-10 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl shadow-emerald-950/30">
              <MagnifyingGlassIcon className="w-6 h-6 text-slate-400 ml-3 shrink-0" />
              <input
                type="search"
                value={heroQuery}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="What are you looking for?"
                aria-label="Search listings"
                className="flex-1 min-w-0 bg-transparent px-2 py-3 text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 transition shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/browse"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 ring-1 ring-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/20 transition"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              Browse all listings
            </Link>
            <Link
              to="/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-7 py-3.5 font-semibold text-emerald-950 hover:bg-amber-300 transition"
            >
              <CubeIcon className="w-5 h-5" />
              Sell or donate an item
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-emerald-50/85">
            <li>Free to list</li>
            <li>Chat directly with sellers</li>
            <li>Find items near you</li>
          </ul>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 relative">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-100 p-6 sm:p-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Shop by category</h2>
              <p className="text-slate-500 mt-1">Jump straight to what you need.</p>
            </div>
            <Link to="/browse" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              All categories <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {popularCategories.map((catName) => {
              const IconComponent = categoryIcons[catName] || CubeIcon;
              return (
                <Link
                  key={catName}
                  to={`/browse?category=${encodeURIComponent(catName)}`}
                  className="group flex flex-col items-center text-center rounded-2xl border border-slate-200 bg-white p-4 hover:border-emerald-300 hover:bg-emerald-50/50 hover:-translate-y-0.5 transition-all"
                >
                  <span className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <IconComponent className="w-6 h-6" />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-slate-800 leading-tight">{catName}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FRESH LISTINGS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">Fresh listings</h2>
            <p className="text-slate-500 mt-2 text-lg">Recently added items from your community.</p>
          </div>
          {!loading && featuredItems.length > 0 && (
            <Link to="/browse" className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800">
              View all <ArrowRightIcon className="w-4 h-4" />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : featuredItems.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-white border border-dashed border-slate-300">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-50 flex items-center justify-center">
              <CubeIcon className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">No listings yet</h3>
            <p className="text-slate-500 mt-2 mb-6">Be the first to list an item in your community.</p>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-3 font-semibold text-white hover:bg-emerald-700 transition"
            >
              Create the first listing
            </Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredItems.map((item) => (
                <ProductCard key={item._id} item={item} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/browse"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-3.5 font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
              >
                View all listings <ArrowRightIcon className="w-5 h-5" />
              </Link>
            </div>
          </>
        )}
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">How it works</h2>
            <p className="text-slate-500 mt-3 text-lg">Three simple steps from clutter to cash, or to kindness.</p>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => {
              const IconComponent = step.icon;
              return (
                <li key={step.title} className="relative rounded-2xl bg-slate-50 border border-slate-200/80 p-7">
                  <span className="absolute -top-3 left-7 rounded-full bg-emerald-600 text-white text-xs font-bold px-3 py-1">
                    Step {i + 1}
                  </span>
                  <span className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <IconComponent className="w-6 h-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* DONATE + SUSTAINABILITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200/70 p-8 sm:p-10">
            <span className="w-12 h-12 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center">
              <HeartIcon className="w-6 h-6" />
            </span>
            <h2 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-900">Have something to give away?</h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Not everything needs a price tag. List it as a free donation and let a neighbour who needs it come and collect.
            </p>
            <Link
              to="/create"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-700 transition"
            >
              Donate an item <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-teal-700 text-white p-8 sm:p-10">
            <span className="w-12 h-12 rounded-xl bg-white/15 text-white flex items-center justify-center">
              <GlobeAltIcon className="w-6 h-6" />
            </span>
            <h2 className="mt-6 text-2xl sm:text-3xl font-bold">Reuse more, waste less</h2>
            <p className="mt-3 text-emerald-50/90 leading-relaxed">
              Every item that finds a new home is one less in the bin. RummageBazaar supports Sustainable Development Goal 12: responsible consumption and production.
            </p>
            <Link
              to="/browse"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-emerald-800 hover:bg-emerald-50 transition"
            >
              Start browsing <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 py-16 lg:py-20">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ready to find your next treasure?</h2>
          <p className="mt-4 text-lg text-slate-300">
            Browse what your community is offering, or list your first item today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/browse"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-3.5 font-semibold text-white hover:bg-emerald-400 transition"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              Browse listings
            </Link>
            <Link
              to="/create"
              className="inline-flex items-center justify-center gap-2 rounded-xl ring-1 ring-white/30 px-8 py-3.5 font-semibold text-white hover:bg-white/10 transition"
            >
              <CubeIcon className="w-5 h-5" />
              Start selling
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
