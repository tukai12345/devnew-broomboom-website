"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  Clock,
  Car,
  MapPin,
  ChevronRight,
  Info,
  PawPrint,
  Dog,
  Cat,
  Bird,
  Rabbit,
  Navigation,
  Plane,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSearch, SearchParams } from "@/components/HeroSearch";
import { LoginModal } from "@/components/LoginModal";
import { MyBookingsDrawer } from "@/components/MyBookingsDrawer";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { FaqSection } from "@/components/FaqSection";
import { isUserLoggedIn } from "@/utils/auth";

interface CityPetData {
  vetClinics: string;
  weekendGetaways: string;
  dogParks: string;
  airportHub: string;
  defaultDropCity: string;
}

const CITY_PET_DIRECTORY: Record<string, CityPetData> = {
  kolkata: {
    vetClinics: "Belgachia Vet College, Animal Aid Salt Lake, Pet Wellness New Town, Southern Avenue Clinics",
    weekendGetaways: "Digha, Mandarmani, Tajpur, Bakkhali & Shantiniketan",
    dogParks: "Puppychino & Cafe De Artes, Eco Park Pet Zone, Central Park Salt Lake, Maidan morning walks",
    airportHub: "CCU Netaji Subhash Chandra Bose Intl Airport (Terminal 1 & Pet Relocation Services)",
    defaultDropCity: "Digha",
  },
  delhi: {
    vetClinics: "Friendicoes SECA, Max Vets Greater Kailash, DCC Animal Hospital Gurugram, Pet Cares Noida",
    weekendGetaways: "Neemrana, Rishikesh, Bharatpur Bird Sanctuary, Lansdowne & Agra",
    dogParks: "Sunder Nursery Pet Walking Area, Off The Leash Pet Cafe Gurugram, Bark Street Noida",
    airportHub: "DEL Indira Gandhi International Airport (Terminal 3 Domestic & Intl Pet Cargo)",
    defaultDropCity: "Agra",
  },
  mumbai: {
    vetClinics: "Crown Vet Worli & Khar, Cessna Lifeline Bandra, BSPCA Parel, Bai Sakarbai Hospital",
    weekendGetaways: "Lonavala, Alibaug, Karjat, Pawna Lake & Mahabaleshwar",
    dogParks: "Carter Road Promenade, Barking Deer Pet Cafe, Oval Maidan, Priyadarshini Park",
    airportHub: "BOM Chhatrapati Shivaji Maharaj Intl Airport (Terminal 1 & Terminal 2)",
    defaultDropCity: "Pune",
  },
  bangalore: {
    vetClinics: "Cessna Lifeline Domlur & Whitefield, Cartman Animal Society Koramangala, MyPetDoc Indiranagar",
    weekendGetaways: "Coorg, Chikmagalur, Ooty, Nandi Hills & Kabini",
    dogParks: "Cubbon Park Dog Park, Therpup Cafe Whitefield, Mighty Paws Sarjapur Road",
    airportHub: "BLR Kempegowda International Airport Devanahalli (Pet Lounge & Terminal 2)",
    defaultDropCity: "Mysore",
  },
  pune: {
    vetClinics: "DCC Animal Hospital Viman Nagar, Pet Aid Clinic Kalyani Nagar, Crown Vet Aundh",
    weekendGetaways: "Mahabaleshwar, Lavasa, Mulshi Lake, Panchgani & Lonavala",
    dogParks: "The Pet Project Cafe, Viman Nagar Joggers Park, Model Colony Lake Greenery",
    airportHub: "PNQ Pune International Airport Lohegaon",
    defaultDropCity: "Mumbai",
  },
  hyderabad: {
    vetClinics: "Government Vet Hospital Narayanguda, Cessna Lifeline Jubilee Hills, Olive Pet Hospital Gachibowli",
    weekendGetaways: "Ananthagiri Hills, Nagarjuna Sagar, Srisailam & Warangal",
    dogParks: "Hyderabad Dog Park Gachibowli, The Hole in the Wall Cafe Jubilee Hills, KBR Park Periphery",
    airportHub: "HYD Rajiv Gandhi International Airport Shamshabad",
    defaultDropCity: "Vijayawada",
  },
  jaipur: {
    vetClinics: "Apex Pet Hospital Malviya Nagar, Royal Vet Clinic Mansarovar, Government Polyclinic M.I. Road",
    weekendGetaways: "Ranthambore, Pushkar, Sariska Tiger Reserve & Ajmer",
    dogParks: "Central Park Jaipur Walking Trails, Jawahar Circle Garden Periphery",
    airportHub: "JAI Jaipur International Airport Sanganer",
    defaultDropCity: "Delhi",
  },
  chandigarh: {
    vetClinics: "Government Pet Hospital Sector 22, Pet Care Clinic Sector 35, Tricity Vet Hospital Panchkula",
    weekendGetaways: "Kasauli, Shimla, Chail, Solan & Kalka Hills",
    dogParks: "Leisure Valley Sector 10, Sukhna Lake Promenade (Early morning), Fragrance Garden",
    airportHub: "IXC Shaheed Bhagat Singh International Airport Mohali",
    defaultDropCity: "Shimla",
  },
  ahmedabad: {
    vetClinics: "Jivdaya Charitable Trust, Cessna Pet Hospital Bodakdev, Best Friends Vet Clinic Navrangpura",
    weekendGetaways: "Udaipur, Mount Abu, Gir Forest & Polo Forest",
    dogParks: "Sabarmati Riverfront Walkway, Vastrapur Lake Garden",
    airportHub: "AMD Sardar Vallabhbhai Patel International Airport",
    defaultDropCity: "Vadodara",
  },
  kochi: {
    vetClinics: "Government Veterinary Centre Palarivattom, Dr. Zoo Animal Hospital Kakkanad, Cochin Pet Hospital",
    weekendGetaways: "Munnar, Alleppey Backwaters, Vagamon, Wayanad & Thekkady",
    dogParks: "Subhash Bose Park Marine Drive, Fort Kochi Beach Walkways",
    airportHub: "COK Cochin International Airport Nedumbassery",
    defaultDropCity: "Munnar",
  },
  lucknow: {
    vetClinics: "Government Veterinary Polyclinic Gomti Nagar, Pet Medics Indira Nagar, Awadh Pet Clinic Alambagh",
    weekendGetaways: "Nainital, Ayodhya, Prayagraj, Dudhwa National Park & Varanasi",
    dogParks: "Janeshwar Mishra Park Dog Corner, Lohia Park Gomti Nagar",
    airportHub: "LKO Chaudhary Charan Singh International Airport Amausi",
    defaultDropCity: "Prayagraj",
  },
  chennai: {
    vetClinics: "Madras Veterinary College Vepery, Cessna Lifeline Alwarpet, Blue Cross of India Guindy",
    weekendGetaways: "Pondicherry, Mahabalipuram, Yelagiri Hills & Yercaud",
    dogParks: "Besant Nagar Beach Morning Run, Semmozhi Poonga Greenery Periphery",
    airportHub: "MAA Chennai International Airport Meenambakkam",
    defaultDropCity: "Pondicherry",
  },
  bahadurgarh: {
    vetClinics:
      "Government Veterinary Hospital Bahadurgarh, Pet Care Clinic Line Par, Shri Ram Pet Hospital, nearby Jhajjar & Rohtak animal care centres",
    weekendGetaways:
      "Damdama Lake, Sultanpur Bird Sanctuary, Neemrana, Murthal dhabas, Manesar & Rishikesh",
    dogParks:
      "Bahadurgarh City Park walking trails, Huda Park Line Par, Aravali Biodiversity Park (Gurugram) & Sultanpur Flats",
    airportHub:
      "DEL Indira Gandhi International Airport (Terminal 1, 2, 3) & Hindon Airport cargo assistance",
    defaultDropCity: "Delhi",
  },
};

interface PetFriendlyCityClientProps {
  cityName: string;
  citySlug: string;
}

export const PetFriendlyCityClient: React.FC<PetFriendlyCityClientProps> = ({
  cityName,
  citySlug,
}) => {
  const router = useRouter();
  const [activeTripType, setActiveTripType] = useState<string>("outstation-oneway");
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [pendingSearchParams, setPendingSearchParams] = useState<SearchParams | null>(null);

  // Number of pets + pet type selection
  const [petCount, setPetCount] = useState<string>("1");
  const [petTypes, setPetTypes] = useState<string[]>(["Dog"]);

  const key = cityName.toLowerCase().trim().replace(/[^a-z]/g, "");
  const cityData: CityPetData =
    CITY_PET_DIRECTORY[key] || {
      vetClinics: `Top veterinary clinics, animal hospitals, and emergency pet care centers across ${cityName}`,
      weekendGetaways: `Scenic getaways, nature resorts, and pet-welcoming holiday retreats around ${cityName}`,
      dogParks: `Spacious open parks, dog-friendly cafes, and walking trails in ${cityName}`,
      airportHub: `Airport terminal transfers and live flight cargo pet assistance in ${cityName}`,
      defaultDropCity: "Outstation",
    };

  const getTodayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const togglePetType = (type: string) => {
    setPetTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const proceedWithSearch = (
    params: Record<string, any>
  ) => {
    const queryObj: Record<string, string> = {
      from: params.fromCity || cityName,
      to: params.toCity || cityData.defaultDropCity,
      tripType: params.tripType || "outstation-oneway",
      type: params.tripType || "outstation-oneway",
      date: params.pickupDate || getTodayStr(),
      time: params.pickupTime || "10:00 AM",
      petFriendly: "true",
    };
    if (params.returnDate) queryObj.dropDate = params.returnDate;
    if (params.returnTime || params.dropTime) queryObj.dropTime = params.returnTime || params.dropTime || "";
    if (params.hourlyPackage) queryObj.package = params.hourlyPackage;
    if (params.distanceKm) queryObj.distance = String(params.distanceKm);
    if (params.durationMinutes) queryObj.duration = String(params.durationMinutes);
    if (params.fromCoords) {
      queryObj.pickupLat = String(params.fromCoords.lat);
      queryObj.pickupLng = String(params.fromCoords.lng);
    }
    if (params.toCoords) {
      queryObj.dropLat = String(params.toCoords.lat);
      queryObj.dropLng = String(params.toCoords.lng);
    }
    if (petCount) queryObj.pets = petCount;
    if (petTypes.length) queryObj.petTypes = petTypes.join(",");

    const query = new URLSearchParams(queryObj).toString();
    router.push(`/fleet?${query}`);
  };

  const handleSearch = (params: SearchParams) => {
    const isLoggedIn = isUserLoggedIn();
    if (!isLoggedIn) {
      setPendingSearchParams(params);
      setIsLoginModalOpen(true);
      return;
    }
    proceedWithSearch(params);
  };

  // Used by the "Book Now" buttons inside the fare table
  const handleFareBook = () => {
    const params: SearchParams = {
      tripType: activeTripType as SearchParams["tripType"],
      fromCity: cityName,
      toCity: cityData.defaultDropCity,
      pickupDate: getTodayStr(),
      pickupTime: "10:00 AM",
      returnDate: getTodayStr(),
      returnTime: "08:00 PM",
      hourlyPackage: "8 hrs 80 kms",
    };
    if (!isUserLoggedIn()) {
      setPendingSearchParams(params);
      setIsLoginModalOpen(true);
      return;
    }
    proceedWithSearch(params);
  };

  const scrollToHeroSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const popularDestinations = [
    {
      name: `Veterinary Clinics & Hospitals in ${cityName}`,
      tag: "24x7 Vet & Clinic Rides",
      places: cityData.vetClinics,
      desc: "Quick emergency pickups & scheduled routine checkups with gentle drivers who understand medical urgency.",
    },
    {
      name: `Pet-Friendly Weekend Road Trips from ${cityName}`,
      tag: "Zero Return Fare",
      places: cityData.weekendGetaways,
      desc: "Direct outstation drops with zero return fare so your dog can play in open nature and splash in fresh waters.",
    },
    {
      name: `Dog Cafes & Walking Trails in ${cityName}`,
      tag: "Local Hourly Rental",
      places: cityData.dogParks,
      desc: "Round-trip local hourly rentals where the cab waits comfortably while your pet enjoys a fun playdate.",
    },
    {
      name: `Airport Drops & Pet Relocation in ${cityName}`,
      tag: "Terminal Transfers",
      places: cityData.airportHub,
      desc: "Safe transit with your flight pet crate and family luggage in clean commercial yellow-plate cars.",
    },
  ];

  // 3 cards — matching Outstation 3-block alternating image/content layout
  const petServiceDetails = [
    {
      pillIcon: <Car className="w-3.5 h-3.5" />,
      pillText: `Doorstep Pickup Anywhere in ${cityName}`,
      badgeText: "Pet-Welcoming Fleet",
      title: `Pet Friendly Cab Service in ${cityName}`,
      body: `Pet-friendly cab service in ${cityName} is very limited and only BroomBoom Cabs can fulfil your needs for pet-friendly cab services here. As an aggregator, BroomBoom Cabs provides enormous car options for your pet-friendly taxi booking. You can mention specific preferences while raising a dog-friendly taxi booking request. Our partnered taxi service providers offer Prime Hatchback, Prime Sedan, Prime SUV and Prime Traveller AC top models — fully sanitized, well-maintained, with top-rated skilled, trained pilots who take care of your pet at all times. Get the best cab reserved for your ride in advance at the best deals.`,
      highlights: ["✓ Pet-Loving Chauffeurs", "✓ Deep-Cleaned & Sanitized", "✓ Zero Cancellation"],
      image: "/images/pet-friendly-beagle-cab.jpg",
      imageAlt: `Dog sitting in a pet-friendly cab in ${cityName}`,
    },
    {
      pillIcon: <Navigation className="w-3.5 h-3.5" />,
      pillText: "Stress-Free Pet Travel",
      badgeText: "Mobile App & Web",
      title: `Pet Friendly Taxi in ${cityName}`,
      body: `We at BroomBoom Cabs are the final solution for pet lovers who face difficulties travelling from one place to another. Traditional modes like trains and buses come with stringent pet policies that restrict or prohibit animals, leaving pet owners scrambling. For those without private vehicles, this means leaving pets behind or entrusting them to others — a prospect that evokes guilt and anxiety. We believe your dog, cat or bird has every right to travel outstation with you. BroomBoom Cabs' Pet Friendly Cab services ease the burden of outstation travel for pet owners with guaranteed best deals for hassle-free rides.`,
      highlights: ["✓ Dogs, Cats & Birds Welcome", "✓ Vet & Clinic Trips", "✓ Seat Protectors Included"],
      image: "/images/pet-friendly-app-booking.jpg",
      imageAlt: `Pet friendly taxi booking on BroomBoom app in ${cityName}`,
    },
    {
      pillIcon: <Plane className="w-3.5 h-3.5" />,
      pillText: "Intercity & Airport Transfers",
      badgeText: "Outstation & Airport",
      title: `Pet Friendly Outstation Cabs Services in ${cityName}`,
      body: `BroomBoom Cabs' pet-friendly outstation cabs service in ${cityName} bridges the gap between the need for mobility and the desire to keep pets by your side. We allow a wide range of pets — dogs, cats, birds and small mammals — so you can travel happily, free from the stress and discomfort associated with traditional transport. Choose outstation one-way pet-friendly drops or outstation roundtrip pet-friendly cabs and forge unforgettable memories with your animal companions. Pet-friendly taxis are available throughout India via the BroomBoom Cabs app, website, or by calling 8240765499.`,
      highlights: ["✓ One-Way & Round Trip", "✓ Highway Relief Stops", "✓ 24x7 Desk: 8240765499"],
      image: "/images/pet-friendly-cab-fleet.jpg",
      imageAlt: `BroomBoom pet-friendly commercial cab fleet in ${cityName}`,
    },
  ];

  // Fare table data matching Outstation Fare Table structure
  const petFareTable = [
    {
      vehicleType: "Hatchback",
      highlight: "Budget Friendly",
      model: "Wagon-R, Indica or similar",
      capacity: "4 Passengers • 2 Bags",
      perKm: "Rs. 8 / km",
    },
    {
      vehicleType: "Prime Sedan",
      highlight: "Most Popular",
      model: "Dzire, Etios or similar",
      capacity: "4 Passengers • 3 Bags",
      perKm: "Rs. 10 / km",
    },
    {
      vehicleType: "Prime SUV",
      highlight: "Family Comfort",
      model: "Xylo, Ertiga or similar",
      capacity: "6 Passengers • 4 Bags",
      perKm: "Rs. 15 / km",
    },
    {
      vehicleType: "Assured Innova",
      highlight: "Premium Ride",
      model: "Innova, Innova Crysta",
      capacity: "6-7 Passengers • 5 Bags",
      perKm: "Rs. 17 / km",
    },
  ];

  const petFaqs = [
    {
      category: "Pet Policy",
      question: `Are all dog breeds, cats, birds and small mammals allowed in BroomBoom cabs in ${cityName}?`,
      answer:
        "Yes! From small Indie puppies and Persian cats to Golden Retrievers, Labradors, and German Shepherds — all friendly pets are welcome. We also allow birds and small mammals. We recommend bringing a towel or blanket for your fur baby's extra comfort.",
    },
    {
      category: "Safety & Cleanliness",
      question: "Do I need to keep my pet in a crate during the ride?",
      answer:
        "Crates are not mandatory for local rides if your dog is well-behaved or leashed. For cats and birds, a carrier is recommended for their own safety so they feel secure in the moving car.",
    },
    {
      category: "Pricing & Booking",
      question: `Is there any extra charge for carrying my pet in ${cityName}?`,
      answer:
        "Yes — an additional amount starting from Rs. 3000/- applies for pet-friendly services, which includes charges for deep-cleaning the car. Beyond that, standard per-km fare applies based on car selection (Hatchback Rs.8/km, Sedan Rs.10/km, SUV Rs.15/km, Assured Innova Rs.17/km), with zero hidden surprises at trip end.",
    },
    {
      category: "Outstation Trips",
      question: `Can I take my pet from ${cityName} on long outstation road trips?`,
      answer:
        "Absolutely! Our outstation cabs are ideal for pet road trips. Chauffeurs gladly accommodate water and relief breaks at highway dhabas along the way. Pet-friendly outstation one-way and roundtrip options are available through the app, website, or reservation desk at 8240765499.",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 selection:bg-amber-400 selection:text-slate-950">
      {/* 1. Top Navbar */}
      <Navbar onMyBookingsClick={() => setIsMyBookingsOpen(true)} />

      {/* 2. Hero Search Banner (Identical layout to Main & Outstation Pages) */}
      <HeroSearch
        activeTripType={activeTripType}
        onTripTypeChange={(type) => setActiveTripType(type)}
        onSearch={handleSearch}
        initialFrom={cityName}
        initialTo={cityData.defaultDropCity}
        navigateOnTabClick={true}
        heading={{
          title: (
            <>
              Pet Friendly Cab Service in <span className="text-amber-400">{cityName}</span>
            </>
          ),
          subtitle: `Never leave your furry family behind. Book clean, sanitized AC cabs in ${cityName} with caring chauffeurs for vet visits, weekend trips & airport drops.`,
          badge: `${cityName} • 100% Pet-Welcoming Cabs`,
        }}
      />

      {/* Breadcrumb */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-1">
        <nav className="flex items-center text-xs sm:text-sm text-slate-500 space-x-2">
          <Link href="/" className="hover:text-amber-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/taxi-service" className="hover:text-amber-600 transition-colors">
            Taxi Service
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-semibold truncate">
            Pet Friendly Cabs in {cityName}
          </span>
        </nav>
      </div>

      {/* Number of Pets & Pet Type Selector */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center">
                <PawPrint className="w-4 h-4 text-rose-500" />
              </span>
              <div>
                <p className="text-sm font-black text-slate-900">Travelling with pets?</p>
                <p className="text-[11px] text-slate-500 font-semibold">
                  Tell us how many &amp; what kind — we'll arrange the right cab.
                </p>
              </div>
            </div>

            {/* Count */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600 whitespace-nowrap">
                Number of Pets:
              </span>
              <div className="flex gap-1.5">
                {["1", "2", "3", "4+"].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPetCount(n)}
                    className={`min-w-[38px] h-9 px-3 rounded-lg border text-xs font-black transition-all ${
                      petCount === n
                        ? "bg-slate-900 text-amber-400 border-slate-900 shadow"
                        : "bg-white text-slate-700 border-slate-300 hover:border-slate-400"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Types */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-600 whitespace-nowrap">
                Pet Type:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "Dog", icon: <Dog className="w-3.5 h-3.5" /> },
                  { label: "Cat", icon: <Cat className="w-3.5 h-3.5" /> },
                  { label: "Bird", icon: <Bird className="w-3.5 h-3.5" /> },
                  { label: "Small Mammal", icon: <Rabbit className="w-3.5 h-3.5" /> },
                ].map(({ label, icon }) => {
                  const active = petTypes.includes(label);
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => togglePetType(label)}
                      className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border text-xs font-bold transition-all ${
                        active
                          ? "bg-amber-400 text-slate-950 border-amber-500 shadow"
                          : "bg-white text-slate-600 border-slate-300 hover:border-slate-400"
                      }`}
                    >
                      {icon}
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUTSTATION-STYLE STRUCTURED CONTENT SECTIONS */}
      <div id="pet-custom-sections" className="w-full bg-slate-50/60 py-8 space-y-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 3 IMAGE FEATURE CARDS (Alternating Image Left / Content Right) */}
          <div className="space-y-12">
            {petServiceDetails.map((s, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <section
                  key={idx}
                  className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div
                      className={`lg:col-span-5 relative ${
                        reverse ? "order-1 lg:order-2" : ""
                      }`}
                    >
                      <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                        <img
                          src={s.image}
                          alt={s.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                          {s.badgeText}
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 space-y-4 ${
                        reverse ? "order-2 lg:order-1" : ""
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                        {s.pillIcon}
                        <span>{s.pillText}</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        {s.title}
                      </h2>
                      <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        <p>{s.body}</p>
                      </div>
                      <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                        {s.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
          </div>

          {/* PET FRIENDLY FARE TABLE SECTION (Matching Outstation Fare Table) */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60 mb-2">
                <Clock className="w-3.5 h-3.5" />
                <span>Transparent Per-Km Rates</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {cityName} Pet Friendly Taxi Fare
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                BroomBoom Cabs keeps pet cab pricing in {cityName} simple and transparent.
                For <span className="font-bold text-slate-900">Sedan</span>, pet-friendly taxi fares in {cityName} start from{" "}
                <span className="font-bold text-slate-900">Rs 550/- to Rs 850/-</span> and for{" "}
                <span className="font-bold text-slate-900">Prime SUV</span>, fares vary from{" "}
                <span className="font-bold text-slate-900">Rs 950/- to Rs 1250/-</span>, alongside transparent per-km rates for outstation &amp; local pet rides.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200/90">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-5 py-4 font-bold text-amber-400">Vehicle Type</th>
                    <th className="px-5 py-4 font-bold">Model</th>
                    <th className="px-5 py-4 font-bold">Capacity</th>
                    <th className="px-5 py-4 font-bold">Per km Rate</th>
                    <th className="px-5 py-4 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {petFareTable.map((row) => (
                    <tr key={row.vehicleType} className="hover:bg-amber-50/40 transition-colors">
                      <td className="px-5 py-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-amber-500 shrink-0" />
                          <span>{row.vehicleType}</span>
                        </div>
                        <span className="text-[11px] font-medium text-amber-600">{row.highlight}</span>
                      </td>
                      <td className="px-5 py-4 text-slate-600 font-medium">{row.model}</td>
                      <td className="px-5 py-4 text-slate-600">{row.capacity}</td>
                      <td className="px-5 py-4 font-extrabold text-slate-900 text-base">{row.perKm}</td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={handleFareBook}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-slate-950 hover:bg-amber-500 shadow-sm transition-all"
                        >
                          <span>Book Now</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 px-5 py-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-2.5">
              <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
                Pet add-on (deep-cleaning &amp; sanitization) starts from <span className="font-black">Rs. 3000/-</span> in
                addition to the per-km fare above. Book anytime to anywhere — call <span className="font-black">8240765499</span>.
              </p>
            </div>
          </section>

          {/* ABOUT PET-FRIENDLY CABS & POPULAR PET DESTINATIONS (Matching Outstation Editorial Card) */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 space-y-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                Prime Hatchback &amp; Sedan for Local Pet Rides in {cityName}
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Ideal for solo pet parents, small breeds, and cats in carriers — our Prime Hatchback (Wagon-R, Indica or similar) and Prime Sedan (Dzire, Etios or similar) cabs in {cityName} come with AC, sanitized seat protectors, and gentle, pet-loving chauffeurs for routine vet clinic runs, grooming visits, and city errands.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                Prime SUV &amp; Assured Innova for Large Breeds &amp; Outstation Pet Trips
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Travelling with Golden Retrievers, Labradors, German Shepherds, or multiple pets? Prime SUV (Ertiga, Xylo) and Assured Innova Crysta cabs offer spacious cargo room for crates, comfortable legroom, and smooth highway suspension for long outstation road trips from {cityName} with water and relief stops along the way.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                Prime Traveller AC for Group &amp; Multi-Pet Travel
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  Organising a family holiday or group trip from {cityName} with multiple pets? Prime Traveller AC vans keep your entire family and fur babies together in one clean, air-conditioned vehicle with ample space for luggage and pet supplies.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                Popular Pet Rides Across {cityName} &amp; Beyond
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mb-6">
                From emergency veterinary visits to pet-friendly weekend escapes and airport cargo transfers in {cityName}:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {popularDestinations.map((dest, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-bold text-slate-900 text-base">{dest.name}</h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                          {dest.tag}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-amber-700 mb-2">{dest.places}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {dest.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-8">
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-amber-900 font-semibold leading-relaxed">
                    Pet-friendly cabs are subject to availability in {cityName}. Please call our customer service
                    immediately after your booking at <span className="font-black">8240765499</span> so we can assign
                    a trained pet-friendly pilot for your ride.
                  </p>
                </div>
                <a
                  href="tel:+918240765499"
                  className="inline-flex items-center justify-center gap-2 text-xs font-black text-slate-950 bg-amber-400 hover:bg-amber-500 px-4 py-2.5 rounded-xl shadow-xs transition-colors shrink-0"
                >
                  <PhoneCall className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>
          </section>

          {/* HOW TO BOOK PET FRIENDLY CAB SECTION (Matching Outstation 3-Step Card) */}
          <section className="relative overflow-hidden bg-gradient-to-br from-white via-amber-50/40 to-slate-50 rounded-3xl border border-amber-200/80 shadow-md p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-rose-300/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-300/15 blur-3xl" />

            <div className="relative z-10 max-w-3xl mx-auto text-center mb-10 sm:mb-12">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-gradient-to-r from-rose-50 via-amber-100 to-emerald-50 px-4 py-1.5 rounded-full border border-amber-300/80 shadow-sm mb-4">
                <Sparkles className="w-4 h-4 text-rose-500" />
                <span>Easy 3-Step Procedure</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                How to Book a Pet-Friendly Cab in {cityName} with BroomBoom Cabs?
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Booking a taxi with Pets Allowed is an easy 3-step process on the BroomBoom Cabs app or website.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[4.75rem] left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-rose-300 via-amber-400 to-emerald-300 z-0"
              />

              {/* Step 1 */}
              <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-rose-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-rose-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                <span className="inline-block bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                  Step 01
                </span>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-rose-600 transition-colors">
                  Enter Your Pickup &amp; Destination
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Choose Outstation or Local commute in {cityName}, enter your pickup, destination, travel date, and number of pets ({petCount} pet{petCount === "1" ? "" : "s"} selected).
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-amber-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-amber-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                  Step 02
                </span>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                  <PawPrint className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-amber-600 transition-colors">
                  Select Vehicle &amp; &ldquo;Pets Allowed&rdquo;
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Pick Prime Hatchback, Sedan, SUV, or Traveller AC and tick the &ldquo;Pets Allowed&rdquo; add-on for sanitized pet-friendly travel.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-emerald-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-emerald-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
                <span className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                  Step 03
                </span>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle2 className="w-7 h-7 stroke-[2.2]" />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-emerald-600 transition-colors">
                  Confirm &amp; Call Reservation Desk
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Pay a small advance to confirm instantly, then call <span className="font-bold text-slate-900">8240765499</span> so we assign a trained pet-friendly pilot.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-10 text-center">
              <button
                type="button"
                onClick={scrollToHeroSearch}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-7 py-3.5 text-sm font-extrabold text-amber-400 hover:from-amber-400 hover:to-orange-500 hover:text-slate-950 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <span>Book Your {cityName} Pet-Friendly Cab Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      </div>

      <WhyChooseUs title={`Why Choose BroomBoom for Pet-Friendly Cabs in ${cityName}?`} />

      <FaqSection
        title={`Frequently Asked Questions • Pet Cabs in ${cityName}`}
        subtitle={`Common queries about travelling with dogs, cats, birds & small mammals in ${cityName}`}
        items={petFaqs}
      />

      <Footer />

      {isLoginModalOpen && (
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onSuccess={() => {
            setIsLoginModalOpen(false);
            if (pendingSearchParams) {
              proceedWithSearch(pendingSearchParams);
              setPendingSearchParams(null);
            }
          }}
        />
      )}

      {isMyBookingsOpen && (
        <MyBookingsDrawer
          isOpen={isMyBookingsOpen}
          onClose={() => setIsMyBookingsOpen(false)}
        />
      )}
    </main>
  );
};