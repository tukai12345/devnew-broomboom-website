"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { HeroSearch, SearchParams } from "@/components/HeroSearch";
import { ServiceContentSection } from "@/components/ServiceContentSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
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

  // Dynamic heading above the search form
  const pageHeadingTitle =
    serviceMeta.id === "outstation"
      ? `Outstation Cabs in ${cityData.cityName} – Book One Way & Round Trip Taxis`
      : serviceMeta.id === "rental"
      ? `Hourly Car Rentals in ${cityData.cityName}`
      : `Airport Cabs in ${cityData.cityName}`;

  const pageHeadingSubtitle =
    serviceMeta.id === "outstation"
      ? `Book outstation cabs in ${cityData.cityName} with BroomBoom. Compare sedan, SUV and Innova options for one-way and round-trip travel. Get your cab fare and book online`
      : serviceMeta.id === "rental"
      ? `Flexible 2 to 12-hour chauffeur-driven car rental packages in ${cityData.cityName} with unlimited stops.`
      : `On-time airport transfer pickups and drops for ${cityData.airportName} (${cityData.airportCode}) with live flight tracking.`;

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
            : undefined
        }
      />

      {/* 5. FREQUENTLY ASKED QUESTIONS */}
      <FaqSection
        items={
          serviceMeta.id === "outstation"
            ? outstationCityFaqs
            : [...cityData.cityFaqs, ...FAQS.slice(0, 4)]
        }
        title={
          serviceMeta.id === "outstation"
            ? `Frequently Asked Questions About Outstation Cabs in ${cityData.cityName}`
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
