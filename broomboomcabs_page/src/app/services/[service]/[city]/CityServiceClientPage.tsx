"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HeroSearch, SearchParams } from "@/components/HeroSearch";
import { ServiceContentSection } from "@/components/ServiceContentSection";
import { WhyChooseUs, WhyChooseUsPillar } from "@/components/WhyChooseUs";
import { Clock, Plane, Receipt, UserCheck, PhoneCall, Moon, CalendarCheck } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { LoginModal } from "@/components/LoginModal";
import { Footer } from "@/components/Footer";
import { MyBookingsDrawer } from "@/components/MyBookingsDrawer";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { CityServiceInfo, ServiceMeta } from "@/data/cityServicesData";
import { FAQS } from "@/data/cabsData";
import { isUserLoggedIn } from "@/utils/auth";

interface CityServiceClientPageProps {
  cityData: CityServiceInfo;
  serviceMeta: ServiceMeta;
  children?: React.ReactNode;
  showServiceContentSection?: boolean;
}

export const CityServiceClientPage: React.FC<CityServiceClientPageProps> = ({
  cityData,
  serviceMeta,
  children,
  showServiceContentSection = true,
}) => {
  const router = useRouter();
  const [activeTripType, setActiveTripType] = useState<string>(serviceMeta.tripType);
  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [pendingSearchParams, setPendingSearchParams] = useState<SearchParams | null>(null);

  const initialToCity =
    serviceMeta.id === "outstation" && cityData.outstationRoutes.length > 0
      ? cityData.outstationRoutes[0].destination
      : serviceMeta.id === "airport"
      ? cityData.airportName
      : cityData.cityName;

  const getTodayStr = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const getTomorrowStr = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };

  const [currentSearchParams, setCurrentSearchParams] = useState<SearchParams>({
    tripType: serviceMeta.tripType,
    fromCity: cityData.cityName,
    toCity: initialToCity,
    pickupDate: getTodayStr(),
    pickupTime: "10:00 AM",
    returnDate: getTomorrowStr(),
    returnTime: "08:00 PM",
    dropTime: "09:45 PM",
    hourlyPackage: "8 hrs 80 kms",
    airportMode: "to-airport",
    flightNumber: "",
  });

  const proceedWithSearch = (params: SearchParams) => {
    setCurrentSearchParams(params);
    const queryObj: Record<string, string> = {
      from: params.fromCity,
      to: params.toCity,
      tripType: params.tripType,
      type: params.tripType,
      pickupDate: params.pickupDate,
      date: params.pickupDate,
      pickupTime: params.pickupTime,
      time: params.pickupTime,
    };
    if (params.returnDate) queryObj.dropDate = params.returnDate;
    if (params.returnTime) queryObj.dropTime = params.returnTime;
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

  const handleLoginSuccess = () => {
    if (pendingSearchParams) {
      proceedWithSearch(pendingSearchParams);
      setPendingSearchParams(null);
    } else {
      router.push(`/fleet?from=${cityData.cityName}&type=${serviceMeta.tripType}`);
    }
  };

  const topDestinations =
    cityData.outstationRoutes?.length >= 2
      ? `${cityData.outstationRoutes[0].destination} or ${cityData.outstationRoutes[1].destination}`
      : cityData.outstationRoutes?.[0]?.destination || "nearby destinations";

  const outstationCityFaqs = [
    {
      question: `How can I book an outstation cab in ${cityData.cityName}?`,
      answer: `You can book an outstation cab in ${cityData.cityName} online in under a minute. Enter your pickup location in ${cityData.cityName}, select your drop city, travel date and time, and choose your preferred AC cab (Hatchback, Sedan, SUV, or Innova Crysta) for instant confirmation.`,
    },
    {
      question: `Can I book a one-way outstation taxi from ${cityData.cityName}?`,
      answer: `Yes! BroomBoom Cabs offers affordable one-way outstation taxis from ${cityData.cityName} with zero return fare. You pay only for the one-way distance travelled.`,
    },
    {
      question: `What is the cost of an outstation cab from ${cityData.cityName}?`,
      answer: `Outstation cab fares from ${cityData.cityName} depend on the route distance and vehicle category. Hatchbacks start at ₹11/km, Sedans at ₹12/km, and SUVs at ₹16/km with transparent upfront pricing and zero hidden charges.`,
    },
    {
      question: `Can I book an outstation cab in advance?`,
      answer: `Yes, you can pre-schedule your outstation cab from ${cityData.cityName} days or weeks in advance. Advance booking guarantees confirmed vehicle allocation and driver details shared prior to pickup.`,
    },
    {
      question: `Which cars are available for outstation trips?`,
      answer: `We offer sanitized AC Hatchbacks (WagonR/Tiago), comfortable Sedans (Dzire/Etios), 6-seater SUVs (Ertiga), executive 7-seater MPVs (Innova Crysta), and Tempo Travellers for group travel.`,
    },
    {
      question: `Are outstation cabs available 24 hours in ${cityData.cityName}?`,
      answer: `Yes, BroomBoom outstation cab service in ${cityData.cityName} operates 24x7, including early morning and late-night pickups, backed by 24x7 customer support at +91 8240765499.`,
    },
    {
      question: `Can I book a cab from ${cityData.cityName} to ${topDestinations}?`,
      answer: `Yes! You can book both one-way and round-trip outstation cabs from ${cityData.cityName} to ${topDestinations} and 100+ other intercity destinations with doorstep pickup.`,
    },
    {
      question: `Are tolls and parking included in the cab fare?`,
      answer: `Base fares cover vehicle, fuel, and driver allowance. Highway tolls, state border taxes, and airport or venue parking charges are payable as per actual receipts unless specified in an all-inclusive package.`,
    },
  ];

  const rentalCityFaqs = [
    {
      question: `How can I book a car rental in ${cityData.cityName}?`,
      answer: `You can book a car rental in ${cityData.cityName} online in under a minute. Enter your pickup location in ${cityData.cityName}, select your hourly rental package (2 hrs to 12 hrs), travel date and time, and choose your preferred AC cab (Hatchback, Sedan, SUV, or Innova Crysta) for instant confirmation.`,
    },
    {
      question: `Can I book a flexible hourly rental taxi in ${cityData.cityName}?`,
      answer: `Yes! BroomBoom Cabs offers flexible hourly car rental packages in ${cityData.cityName} with unlimited stops, so you only pay for the package hours and kilometres you choose.`,
    },
    {
      question: `What is the cost of a car rental in ${cityData.cityName}?`,
      answer: `Car rental fares in ${cityData.cityName} depend on the hourly package and vehicle category. Packages start from ₹499 with transparent upfront pricing and zero hidden charges.`,
    },
    {
      question: `Can I book a car rental in advance?`,
      answer: `Yes, you can pre-schedule your car rental in ${cityData.cityName} days or weeks in advance. Advance booking guarantees confirmed vehicle allocation and driver details shared prior to pickup.`,
    },
    {
      question: `Which cars are available for car rental trips?`,
      answer: `We offer sanitized AC Hatchbacks (WagonR/Tiago), comfortable Sedans (Dzire/Etios), 6-seater SUVs (Ertiga), executive 7-seater MPVs (Innova Crysta), and Tempo Travellers for group travel.`,
    },
    {
      question: `Are car rentals available 24 hours in ${cityData.cityName}?`,
      answer: `Yes, BroomBoom car rental service in ${cityData.cityName} operates 24x7, including early morning and late-night pickups, backed by 24x7 customer support at +91 8240765499.`,
    },
    {
      question: `Can I book a rental cab in ${cityData.cityName} to visit ${topDestinations}?`,
      answer: `Yes! You can book hourly and full-day car rentals in ${cityData.cityName} for city sightseeing, shopping, corporate meetings, or nearby trips toward ${topDestinations} with doorstep pickup.`,
    },
    {
      question: `Are tolls and parking included in the rental cab fare?`,
      answer: `Base rental fares cover vehicle, fuel, and driver allowance. Highway tolls, state border taxes, and parking charges are payable as per actual receipts unless specified in an all-inclusive package.`,
    },
  ];

  const topAirportDrop =
    cityData.cityId.toLowerCase() === "kolkata"
      ? "Howrah"
      : cityData.airportTerminalDrops?.[0] || "City Center";

  const airportCityFaqs = [
    {
      question: `How can I book a taxi from ${cityData.cityName} Airport?`,
      answer: `You can book a ${cityData.cityName} Airport taxi online in under a minute. Select Airport Transfers, choose your pickup or drop terminal (${cityData.airportName}), enter your travel date and flight time, and pick your preferred AC cab for instant confirmation.`,
    },
    {
      question: `What is the cost of a ${cityData.cityName} airport taxi?`,
      answer: `${cityData.cityName} Airport cab fares start from ₹${cityData.airportStartingPrice || 499} depending on your drop distance and vehicle category (Hatchback, Sedan, SUV, or Innova Crysta), with transparent upfront pricing and zero surge surprises.`,
    },
    {
      question: `Are airport taxis available 24 hours in ${cityData.cityName}?`,
      answer: `Yes! BroomBoom ${cityData.cityName} Airport cab service operates 24x7, including late-night and early-morning flight arrivals and departures, backed by 24x7 customer support at +91 8240765499.`,
    },
    {
      question: `Can I book an airport cab in advance?`,
      answer: `Yes, you can pre-schedule your ${cityData.cityName} Airport pickup or drop days or weeks in advance. Advance booking guarantees confirmed cab allocation and driver details shared before your flight.`,
    },
    {
      question: `Is there free waiting time for airport pickup?`,
      answer: `Yes, we provide complimentary waiting time at ${cityData.cityName} Airport along with live flight tracking so your driver adjusts automatically if your flight is delayed.`,
    },
    {
      question: `Can I book an SUV or Innova from ${cityData.cityName} Airport?`,
      answer: `Yes, you can choose from AC Hatchbacks, Sedans (Dzire/Etios), 6-seater SUVs (Ertiga), and executive 7-seater Innova Crysta cabs with ample luggage space for family and corporate airport transfers.`,
    },
    {
      question: `Do you provide airport pickup from Terminal 2?`,
      answer: `Yes, we provide doorstep pickups and drops across all active arrival and departure gates and terminals at ${cityData.airportName}, including Terminal 2.`,
    },
    {
      question: `Can I book a taxi from ${cityData.cityName} Airport to ${topAirportDrop}?`,
      answer: `Yes! Direct 24x7 airport cabs are available from ${cityData.cityName} Airport to ${topAirportDrop} and all major localities, railway stations, and outstation destinations.`,
    },
  ];

  const airportWhyChooseItems: WhyChooseUsPillar[] = [
    {
      icon: CalendarCheck,
      title: "Advance Airport Cab Booking",
      description: `Pre-schedule your ${cityData.cityName} Airport pickup or drop days in advance with assured cab allocation and driver details.`,
      badge: "Assured Ride",
      color: "text-amber-600 bg-amber-100/80 border-amber-300",
      bgGradient: "from-white via-[#fffdf7] to-amber-50/90 border-amber-200/90",
    },
    {
      icon: Plane,
      title: "Live Flight Tracking for Airport Pickups",
      description: `We monitor your flight arrival at ${cityData.airportName} in real time so your chauffeur adjusts automatically for any delays.`,
      badge: "Flight Sync",
      color: "text-blue-700 bg-blue-100/80 border-blue-300",
      bgGradient: "from-white via-[#fafcff] to-sky-50/90 border-sky-200/90",
    },
    {
      icon: Clock,
      title: "45 Minutes Complimentary Waiting",
      description: "Enjoy 45 minutes of free waiting time after flight landing for smooth baggage claim and immigration clearance.",
      badge: "Zero Rush",
      color: "text-emerald-700 bg-emerald-100/80 border-emerald-300",
      bgGradient: "from-white via-[#fafefb] to-emerald-50/90 border-emerald-200/90",
    },
    {
      icon: Receipt,
      title: "Transparent Airport Taxi Pricing",
      description: "Upfront fixed fares with no hidden charges or peak-hour surge pricing on your airport transfers.",
      badge: "100% Transparent",
      color: "text-amber-800 bg-amber-100/80 border-amber-300",
      bgGradient: "from-white via-[#fffefa] to-yellow-50/90 border-yellow-200/90",
    },
    {
      icon: UserCheck,
      title: "Professional and Verified Chauffeurs",
      description: "Every driver is background-verified, licensed, and trained for punctual, courteous airport pickups and drops.",
      badge: "Verified Drivers",
      color: "text-indigo-700 bg-indigo-100/80 border-indigo-300",
      bgGradient: "from-white via-[#fafaff] to-indigo-50/90 border-indigo-200/90",
    },
    {
      icon: PhoneCall,
      title: "24/7 Customer Support",
      description: "Round-the-clock control room assistance for flight changes, pickup coordination, and live trip support.",
      badge: "Always Online",
      color: "text-purple-700 bg-purple-100/80 border-purple-300",
      bgGradient: "from-white via-[#fbfaff] to-purple-50/90 border-purple-200/90",
    },
    {
      icon: Moon,
      title: "No Additional Night Surcharge",
      description: "Book early-morning or midnight airport cabs at the same transparent rates with zero extra night surcharge.",
      badge: "24x7 Same Fare",
      color: "text-rose-700 bg-rose-100/80 border-rose-300",
      bgGradient: "from-white via-[#fffbfc] to-rose-50/90 border-rose-200/90",
    },
  ];

  // Dynamic heading above the search form
  const pageHeadingTitle =
    serviceMeta.id === "outstation"
      ? `Outstation Cabs in ${cityData.cityName} – Book One Way & Round Trip Taxis`
      : serviceMeta.id === "rental"
      ? `Car Rentals in ${cityData.cityName} – Book Hourly, Half-Day & Full-Day Cabs`
      : `${cityData.cityName} Airport Taxi Service – Reliable Airport Pickup & Drop`;

  const pageHeadingSubtitle =
    serviceMeta.id === "outstation"
      ? `Book outstation cabs in ${cityData.cityName} with BroomBoom. Compare sedan, SUV and Innova options for one-way and round-trip travel. Get your cab fare and book online`
      : serviceMeta.id === "rental"
      ? `Flexible 2 to 12-hour chauffeur-driven car rental packages in ${cityData.cityName} with unlimited stops.`
      : `Book a reliable ${cityData.cityName} airport taxi with BroomBoom Cabs for convenient pickup and drop at ${cityData.airportName} (${cityData.airportCode})`;

  const pageHeadingBadge = `${cityData.cityName}, ${cityData.state} • ${serviceMeta.name}`;

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 selection:bg-amber-400 selection:text-slate-950">
      {/* 1. TOP NAVBAR */}
      <Navbar
        onMyBookingsClick={() => setIsMyBookingsOpen(true)}
        activeService={serviceMeta.id}
        onSelectService={() => {}}
      />

      {/* 2. HERO SEARCH BOX WITH DYNAMIC HEADING ABOVE FORM */}
      <HeroSearch
        activeTripType={activeTripType}
        onTripTypeChange={(type) => setActiveTripType(type)}
        onSearch={handleSearch}
        initialFrom={cityData.cityName}
        initialTo={initialToCity}
        navigateOnTabClick={true}
        heading={{
          title: pageHeadingTitle,
          subtitle: pageHeadingSubtitle,
          badge: pageHeadingBadge,
        }}
      />

      {/* OPTIONAL CUSTOM CHILDREN (e.g. Outstation Editorial & Fare Table) */}
      {children}

      {/* 3. DEDICATED EDITORIAL CONTENT & IMAGE SECTION (Varies by Service & City) */}
      {showServiceContentSection && (
        <div id="service-content-section">
          <ServiceContentSection
            serviceId={serviceMeta.id}
            cityData={cityData}
          />
        </div>
      )}

      {/* 4. WHY CHOOSE US */}
      <WhyChooseUs
        title={
          serviceMeta.id === "outstation"
            ? `Why Choose BroomBoom for Outstation Taxi Booking in ${cityData.cityName}?`
            : serviceMeta.id === "airport"
            ? `Why Choose BroomBoom for ${cityData.cityName} Airport Transfers?`
            : serviceMeta.id === "rental"
            ? `Why Choose BroomBoom for Car Rental in ${cityData.cityName}`
            : undefined
        }
        items={serviceMeta.id === "airport" ? airportWhyChooseItems : undefined}
      />

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection
        items={
          serviceMeta.id === "outstation"
            ? outstationCityFaqs
            : serviceMeta.id === "airport"
            ? airportCityFaqs
            : serviceMeta.id === "rental"
            ? rentalCityFaqs
            : [...cityData.cityFaqs, ...FAQS.slice(0, 4)]
        }
        title={
          serviceMeta.id === "outstation"
            ? `Frequently Asked Questions About Outstation Cabs in ${cityData.cityName}`
            : serviceMeta.id === "airport"
            ? `Frequently Asked Questions About ${cityData.cityName} Airport Taxi Booking`
            : serviceMeta.id === "rental"
            ? `Frequently Asked Questions About ${cityData.cityName} Car Rental`
            : `Frequently Asked Questions — ${cityData.cityName} Cab Services`
        }
        subtitle={`Everything you need to know about BroomBoom outstation, airport, and rental cabs in ${cityData.cityName}.`}
      />

      {/* 6. FOOTER */}
      <Footer />

      {/* 7. MY BOOKINGS DRAWER */}
      <MyBookingsDrawer
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
      />

      {/* 8. MOBILE BOTTOM NAV */}
      <MobileBottomNav
        onSearchClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        onMyBookingsClick={() => setIsMyBookingsOpen(true)}
        onOffersClick={() => {
          const el =
            document.getElementById("service-content-section") ||
            document.getElementById("outstation-custom-sections");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
      />
      {/* 9. LOGIN / SIGN-UP MODAL */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
        initialMessage="Please sign in or register to search and book cabs with exclusive member discounts!"
      />
    </main>
  );
};
