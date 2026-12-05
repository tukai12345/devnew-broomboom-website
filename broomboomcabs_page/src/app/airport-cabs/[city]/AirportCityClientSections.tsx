"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Car,
  Clock,
  Sparkles,
  Plane,
  ChevronRight,
  MapPin,
  CheckCircle2,
  Navigation,
  Compass,
  Building,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  Train,
} from "lucide-react";
import { CityServiceInfo } from "@/data/cityServicesData";

interface AirportCityClientSectionsProps {
  cityData: CityServiceInfo;
}

export const AirportCityClientSections: React.FC<
  AirportCityClientSectionsProps
> = ({ cityData }) => {
  const cityName = cityData.cityName;
  const airportCode = cityData.airportCode || "CCU";
  const airportName = cityData.airportName || `${cityName} Airport`;

  const scrollToHeroSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fares = [
    {
      vehicle: "Hatchback",
      model: "Wagon-R, Indica or similar",
      capacity: "4 Passengers • 2 Bags",
      rate: "Rs. 8 / km",
      highlight: "Economy Airport Transfer",
    },
    {
      vehicle: "Prime Sedan",
      model: "Dzire, Etios or similar",
      capacity: "4 Passengers • 3 Bags",
      rate: "Rs. 10 / km",
      highlight: "Executive Comfort",
    },
    {
      vehicle: "Prime SUV",
      model: "Xylo, Ertiga or similar",
      capacity: "6 Passengers • 4 Bags",
      rate: "Rs. 15 / km",
      highlight: "Family & Heavy Luggage",
    },
    {
      vehicle: "Assured Innova",
      model: "Innova, Innova Crysta",
      capacity: "6-7 Passengers • 5 Bags",
      rate: "Rs. 17 / km",
      highlight: "Premium VIP Transfer",
    },
  ];

  // Comprehensive Categorized Directory Links
  const linksCategories = [
    {
      category: "Kolkata City Localities & Taxi Services",
      icon: <MapPin className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Taxi Service in Alipore", href: "/taxi-service/alipore" },
        { label: "Taxi Service in Ballygunge", href: "/taxi-service/Ballygunge" },
        { label: "Taxi Service in Barabazar", href: "/taxi-service/Barabazar" },
        { label: "Taxi Service in Chandannagar", href: "/taxi-service/Chandannagar" },
        { label: "Taxi Service in New Town-Kolkata", href: "/taxi-service-New/Town-Kolkata" },
        { label: "Howrah Junction to Kolkata Airport Taxi Fare", href: "/taxi-service/howrah-junction-to-kolkata-airport-taxi-fare" },
        { label: "Dharmatala to Shalimar Station Taxi Fare", href: "/taxi-service/dharmatala-to-shalimar-station-taxi-fare" },
        { label: "Kolkata Airport to Kolkata Station Taxi Fare", href: "/taxi-service/kolkata-airport-to-kolkata-station-taxi-fare" },
      ],
    },
    {
      category: "Bagdogra Airport & North Bengal Cabs",
      icon: <Plane className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Bagdogra to Sikkim Taxi", href: "/taxi-service/bagdogra-to-sikkim-cabs" },
        { label: "Bagdogra to Kalimpong Taxi Fare", href: "/taxi-service/bagdogra-to-kalimpong-taxi-fare" },
        { label: "Bagdogra to Darjeeling Taxi", href: "/taxi-service/bagdogra-to-darjeeling-taxi-fare" },
        { label: "Bagdogra to Pelling Taxi Fare", href: "/taxi-service/bagdogra-to-pelling-taxi-fare" },
        { label: "Bagdogra to Rangpo Taxi Fare", href: "/taxi-service/bagdogra-to-rangpo-taxi-fare" },
        { label: "Bagdogra to Jaigaon Taxi Fare", href: "/taxi-service/bagdogra-to-jaigaon-taxi-fare" },
        { label: "Bagdogra to Yumthang Valley Taxi Fare", href: "/taxi-service/bagdogra-to-yumthang-valley-taxi-fare" },
        { label: "Bagdogra to Thimpu Taxi Fare", href: "/taxi-service/bagdogra-to-thimpu-taxi-fare" },
        { label: "Bagdogra to New Jalpaiguri Taxi Fare", href: "/taxi-service/bagdogra-to-new-jalpaiguri-taxi-fare" },
        { label: "Bagdogra to Mirik Taxi Fare", href: "/taxi-service/bagdogra-to-mirik-taxi-fare" },
        { label: "Bagdogra to Lachen Taxi Fare", href: "/taxi-service/bagdogra-to-lachen-taxi-fare" },
      ],
    },
    {
      category: "Mumbai Airport & City Transfer Routes",
      icon: <Car className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Mumbai to Nashik Taxi Fare", href: "/taxi-service/mumbai-to-nashik-taxi-fare" },
        { label: "Mumbai to Vadodara Cabs", href: "/taxi-service/mumbai-to-vadodara-taxi-fare" },
        { label: "Mumbai to Ahmedabad Taxi Fare", href: "/taxi-service/mumbai-to-ahmedabad-taxi-fare" },
        { label: "Chembur to Colaba Taxi Fare", href: "/taxi-service/chembur-to-colaba-taxi-fare" },
        { label: "Andheri East to Mumbai Central Taxi Fare", href: "/taxi-service/andheri-east-to-mumbai-central-taxi-fare" },
        { label: "Andheri East to Bandra Taxi Fare", href: "/taxi-service/andheri-east-to-bandra-taxi-fare" },
        { label: "Andheri East to Borivali Taxi Fare", href: "/taxi-service/andheri-east-to-borivali-taxi-fare" },
        { label: "Andheri East to Goregaon Taxi Fare", href: "/taxi-service/andheri-east-to-goregaon-taxi-fare" },
        { label: "Andheri East to Dadar Taxi Fare", href: "/taxi-service/andheri-east-to-dadar-taxi-fare" },
        { label: "Andheri East to Mumbai Airport Taxi Fare", href: "/taxi-service/andheri-east-to-mumbai-airport-taxi-fare" },
        { label: "Andheri East to Nariman Point Taxi Fare", href: "/taxi-service/andheri-east-to-nariman-point-taxi-fare" },
        { label: "Andheri East to Powai Taxi Fare", href: "/taxi-service/andheri-east-to-powai-taxi-fare" },
        { label: "Andheri East to Worli Taxi Fare", href: "/taxi-service/andheri-east-to-worli-taxi-fare" },
        { label: "Bandra to Mumbai Taxi", href: "/taxi-service/bandra-to-mumbai-taxi" },
        { label: "Bandra to Lower Parel Taxi Fare", href: "/taxi-service/bandra-to-lower-parel-taxi-fare" },
      ],
    },
    {
      category: "Visit Temples in Kolkata (Pilgrimage Taxi)",
      icon: <Compass className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Dakshineswar Kali Temple Taxi Service", href: "/taxi-service-temple-kolkata/dakhineswar" },
        { label: "Kalighat Kali Temple Taxi Service", href: "/taxi-service-temple-kolkata/kalighat" },
        { label: "Belur Math Taxi Service", href: "/taxi-service-temple-kolkata/belurmath" },
        { label: "Tarakeswar Temple Taxi Service", href: "/taxi-service-temple-kolkata/tarakeswar" },
        { label: "ISKCON (Mayapur) Taxi Service", href: "/taxi-service-temple-kolkata/iskcon%28mayapur%29" },
        { label: "Hangseshwari Temple Taxi Service", href: "/taxi-service-temple-kolkata/hangseswari" },
        { label: "Tarapith Temple Taxi Service", href: "/taxi-service-temple-kolkata/tarapith" },
        { label: "108 Shiva Mandir Taxi Service", href: "/taxi-service-temple-kolkata/108sibamandir" },
        { label: "Jagannath Temple Puri Taxi Service", href: "/taxi-service-temple-kolkata/jagannathtemplepuri" },
      ],
    },
    {
      category: "Shopping Malls Taxi Service in Kolkata",
      icon: <ShoppingBag className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "South City Mall Taxi Service", href: "/taxi-service/southcitymallkolkata" },
        { label: "City Center 1 Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/citycenter1mall" },
        { label: "Quest Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/questmall" },
        { label: "Avani Riverside Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/avaniriversidemall" },
        { label: "Acropolis Mall Taxi Service", href: "/taxi-service-shoppingmalls-kolkata/acropolismall" },
      ],
    },
    {
      category: "Office & Tech Park Pickup & Drop in Kolkata",
      icon: <Building className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "TCS Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/tcs" },
        { label: "Technopolis Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/technopolis" },
        { label: "Wipro Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/wipro" },
        { label: "Infosys Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/infosys" },
        { label: "HCL Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/hcl" },
        { label: "Cognizant Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/cognizant" },
        { label: "Concentrix Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/concentrix" },
        { label: "Accenture Pickup & Drop in Kolkata", href: "/corporate-pick-drop-kolkata/accenture" },
      ],
    },
    {
      category: "Airport Taxi Service Kolkata to Key Cities",
      icon: <Plane className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Kolkata Airport to Gangasagar Cabs", href: "/taxi-service/kolkata-airport-to-gangasagar-cabs" },
        { label: "Kolkata Airport to Digha Cabs", href: "/taxi-service/kolkata-airport-to-digha-cabs" },
        { label: "Kolkata Airport to Mandarmani Cabs", href: "/taxi-service/kolkata-airport-to-mandarmani-cabs" },
        { label: "Kolkata Airport to Siliguri Cabs", href: "/taxi-service/kolkata-airport-to-siliguri-cabs" },
        { label: "Kolkata Airport To Gangtok Cabs", href: "/taxi-service/kolkata-airport-to-gangtok-cabs" },
        { label: "Kolkata Airport to Haldia Taxi Fare", href: "/taxi-service/kolkata-airport-to-haldia-taxi-fare" },
        { label: "Kolkata Airport to Jaipur Taxi Fare", href: "/taxi-service/kolkata-airport-to-jaipur-taxi-fare" },
        { label: "Kolkata Airport to Visakhapatnam Taxi Fare", href: "/taxi-service/kolkata-airport-to-visakhapatnam-taxi-fare" },
        { label: "Kolkata Airport to Delhi Cabs", href: "/taxi-service/kolkata-airport-to-delhi-cabs" },
        { label: "Kolkata Airport to Varanasi Cabs", href: "/taxi-service/kolkata-airport-to-varanasi-cabs" },
        { label: "Kolkata Airport to Manali Taxi Fare", href: "/taxi-service/kolkata-airport-to-manali-taxi-fare" },
        { label: "Kolkata Airport to Bangalore Cabs", href: "/taxi-service/kolkata-airport-to-bangalore-cabs" },
        { label: "Kolkata Airport to Bhubaneswar Cabs", href: "/taxi-service/kolkata-airport-to-bhubaneswar-cabs" },
        { label: "Kolkata Airport to Patna Taxi Fare", href: "/taxi-service/kolkata-airport-to-patna-taxi-fare" },
        { label: "Kolkata Airport to Ranchi Taxi Fare", href: "/taxi-service/kolkata-airport-to-ranchi-taxi-fare" },
        { label: "Kolkata Airport to Jamshedpur Taxi Fare", href: "/taxi-service/kolkata-airport-to-jamshedpur-taxi-fare" },
        { label: "Kolkata Airport to Guwahati Taxi Fare", href: "/taxi-service/kolkata-airport-to-guwahati-taxi-fare" },
        { label: "Kolkata Airport to Muzaffarpur Taxi Fare", href: "/taxi-service/kolkata-airport-to-muzaffarpur-taxi-fare" },
        { label: "Kolkata Airport to Malda Cabs", href: "/taxi-service/kolkata-airport-to-malda-cabs" },
        { label: "Kolkata Airport to Budge Budge Cabs", href: "/taxi-service/kolkata-airport-to-budge-budge-cabs" },
        { label: "Kolkata Airport to Barasat Cab", href: "/taxi-service/kolkata-airport-to-barasat-cabs" },
        { label: "Kolkata Airport to Serampore Cabs", href: "/taxi-service/kolkata-airport-to-serampore-cabs" },
        { label: "Kolkata Airport to Howrah Cabs", href: "/taxi-service/kolkata-airport-to-howrah-cabs" },
        { label: "Kolkata Airport to Sodepur Cabs", href: "/taxi-service/kolkata-airport-to-sodepur-cabs" },
        { label: "Kolkata Airport to Kalyani Cabs", href: "/taxi-service/kolkata-airport-to-kalyani-cabs" },
        { label: "Kolkata Airport to Burdwan Cabs", href: "/taxi-service/kolkata-airport-to-burdwan-cabs" },
        { label: "Kolkata Airport to Sunderban Cabs", href: "/taxi-service/kolkata-airport-to-sunderban-cabs" },
        { label: "Kolkata Airport to Shantiniketan Cabs", href: "/taxi-service/kolkata-airport-to-shantiniketan-cabs" },
        { label: "Kolkata Airport to Bolpur Cabs", href: "/taxi-service/kolkata-airport-to-bolpur-cabs" },
        { label: "Kolkata Airport to Durgapur Cabs", href: "/taxi-service/kolkata-airport-to-durgapur-cabs" },
        { label: "Kolkata Airport to Kharagpur Taxi", href: "/taxi-service/kolkata-airport-to-kharagpur-taxi" },
        { label: "Kolkata Airport to Bakkhali Cabs", href: "/taxi-service/kolkata-airport-to-bakkhali-cabs" },
        { label: "Kolkata Airport to Murshidabad Cabs", href: "/taxi-service/kolkata-airport-to-murshidabad-cabs" },
        { label: "Kolkata Airport to Asansol Cabs", href: "/taxi-service/kolkata-airport-to-asansol-cabs" },
        { label: "Kolkata Airport to Tarapith Cabs", href: "/taxi-service/kolkata-airport-to-tarapith-cabs" },
        { label: "Kolkata Airport to Behala Cabs", href: "/taxi-service/kolkata-airport-to-behala-cabs" },
        { label: "Kolkata Airport to Krishnanagar Cabs", href: "/taxi-service/kolkata-airport-to-krishnanagar-cabs" },
        { label: "Kolkata Airport to Chennai Cabs", href: "/taxi-service/kolkata-airport-to-chennai-cabs" },
      ],
    },
    {
      category: "Taxi Service From & To Kolkata",
      icon: <Navigation className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Kolkata to Mandarmani Cabs", href: "/kolkata/kolkata-to-mandarmani-cabs" },
        { label: "Kolkata to Digha Cabs", href: "/kolkata/kolkata-to-digha-cabs" },
        { label: "Kolkata to Puri Cabs", href: "/kolkata/kolkata-to-puri-cabs" },
        { label: "Kolkata to Howrah Cabs", href: "/kolkata/kolkata-to-howrah-cabs" },
        { label: "Kolkata to Kharagpur Cabs", href: "/kolkata-to-kharagpur/cabs" },
        { label: "Kolkata to Jalpaiguri Cabs", href: "/kolkata-to-jalpaiguri/cabs" },
        { label: "Kolkata to Murshidabad Cabs", href: "/kolkata-to-murshidabad/cabs" },
        { label: "Kolkata to Darjeeling Cabs", href: "/kolkata-to-darjeeling/cabs" },
        { label: "Kolkata to Siliguri Cabs", href: "/taxi-service-kolkata-to-siliguri/cabs" },
        { label: "Kolkata to Delhi Cabs", href: "/kolkata/kolkata-to-delhi-cabs" },
        { label: "Kolkata to Sundarban Cabs", href: "/kolkata/kolkata-to-sundarban-cabs" },
        { label: "Kolkata to Santiniketan Cabs", href: "/kolkata/kolkata-to-santiniketan-cabs" },
        { label: "Kolkata to Bangalore Cabs", href: "/kolkata/kolkata-to-bangalore-cabs" },
        { label: "Kolkata to Mumbai Cabs", href: "/kolkata/kolkata-to-mumbai-cabs" },
        { label: "Kalyani to Kolkata Cabs", href: "/taxi-service/kalyanitokolkatacabs" },
        { label: "Puri to Kolkata Cabs", href: "/taxi-service/puritokolkatacabs" },
        { label: "Ranchi to Kolkata Cabs", href: "/taxi-service/ranchitokolkatacabs" },
        { label: "Asansol to Kolkata Cabs", href: "/taxi-service-asansol-to-kolkata/cabs" },
        { label: "Digha to Kolkata Cab", href: "/taxi-service-digha-to-kolkata/cab" },
      ],
    },
    {
      category: "Tempo Traveller & Car Rentals",
      icon: <Car className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "13 Seater Tempo Traveller on rent in Kolkata", href: "/car-rental/13-seater-tempo-traveller-on-rent-in-kolkata" },
        { label: "17 Seater Tempo Traveller on rent in Kolkata", href: "/car-rental/17-seater-tempo-traveller-on-rent-in-kolkata" },
        { label: "20 Seater Tempo Traveller on rent in Kolkata", href: "/car-rental/20-seater-tempo-traveller-on-rent-in-kolkata" },
        { label: "26 Seater Force Traveller on rent in Kolkata", href: "/car-rental/26-seater-force-traveller-on-rent-in-kolkata" },
        { label: "8 Seater Car for Rent in Hyderabad", href: "/car-rental/8-seater-car-for-rent-in-hyderabad" },
        { label: "Durga Puja Car Rental Packages", href: "/car-rental/durga-puja-car-rental-packages" },
        { label: "Kolkata Durga Puja Pandal 2024", href: "/durga-puja/kolkata-durga-puja-pandal-2024" },
        { label: "Kolkata Durga Puja Taxi for Pandal Sightseeing", href: "/taxi-service/kolkata-durga-puja-taxi-for-pandal-sightseeing" },
        { label: "Taxi Service in Puri", href: "/car-rental/taxi-service-in-puri" },
      ],
    },
    {
      category: "Hyderabad Airport Transfers & Self-Drive Cabs",
      icon: <Navigation className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Hyderabad Airport to Secunderabad Taxi Fare", href: "/taxi-service/hyderabad-airport-to-secunderabad-taxi-fare" },
        { label: "Hyderabad Airport to Warangal Taxi Fare", href: "/taxi-service/hyderabad-airport-to-warangal-taxi-fare" },
        { label: "Hyderabad Airport to Abids Taxi Fare", href: "/taxi-service/hyderabad-airport-to-abids-taxi-fare" },
        { label: "Hyderabad Airport to Ameerpet Taxi Fare", href: "/taxi-service/hyderabad-airport-to-ameerpet-taxi-fare" },
        { label: "Hyderabad Airport to Banjara Hills Taxi Fare", href: "/taxi-service/hyderabad-airport-to-banjara-hills-taxi-fare" },
        { label: "Hyderabad Airport to Begumpet Taxi Fare", href: "/taxi-service/hyderabad-airport-to-begumpet-taxi-fare" },
        { label: "Hyderabad Airport to Charminar Taxi Fare", href: "/taxi-service/hyderabad-airport-to-charminar-taxi-fare" },
        { label: "Hyderabad Airport to Kukatpally Taxi Fare", href: "/taxi-service/hyderabad-airport-to-kukatpally-taxi-fare" },
        { label: "Hyderabad airport to Hitech city taxi fare", href: "/taxi-service/hyderabad-airport-to-hitech-city-taxi-fare" },
        { label: "Rent a Car in Hyderabad for a Day Self Drive", href: "/self-driven/rent-a-car-in-hyderabad-for-a-day-self-drive" },
        { label: "Best Self Drive Car Rentals Hyderabad", href: "/self-driven/best-self-drive-car-rentals-hyderabad" },
      ],
    },
    {
      category: "Reserved Airport Cabs & Himalayan Routes",
      icon: <Plane className="w-4 h-4 text-amber-500 shrink-0" />,
      links: [
        { label: "Bagdogra Airport to Sikkim Reserved Cab Services", href: "/reserved-cabs/bagdogra-airport-to-sikkim" },
        { label: "Bagdogra Airport to Kalimpong Reserved Cab Service", href: "/reserved-cabs/bagdogra-airport-to-kalimpong" },
        { label: "Bagdogra Airport to Nepal Reserved Cab Services", href: "/reserved-cabs/bagdogra-airport-to-nepal" },
        { label: "Guwahati Airport to Shillong Reserved Cab Service", href: "/reserved-cabs/guwahati-airport-to-shillong" },
      ],
    },
  ];

  return (
    <div id="airport-cabs-custom-sections" className="w-full bg-slate-50/60 py-8 space-y-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* 3 IMAGE FEATURE CARDS */}
        <div className="space-y-12">
          
          {/* Card 1: Left Image, Right Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/airport-cabs-kolkata-terminal.jpg"
                    alt={`Airport Cabs in ${cityName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    {airportCode} Terminal Transfer
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Plane className="w-3.5 h-3.5" />
                  <span>On-Time Flight Guarantee • Zero Surge</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Airport Taxi Service at {airportName}
                </h2>
                <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Travelling to or from {airportName} in {cityName}? BroomBoom Cabs offers a convenient and reliable {cityName} airport taxi service for passengers looking for comfortable airport transportation. Whether you are arriving in the city, heading to the airport for a flight, or arranging a pickup for family members, our airport cab service makes your journey easier.
                  </p>
                  <p>
                    With convenient online booking options, multiple vehicle categories and flexible pickup and drop services, BroomBoom Cabs helps you arrange an airport taxi according to your travel requirements. From individual travellers and families to corporate passengers and larger groups, you can choose a suitable vehicle for your journey.
                  </p>
                  <p>
                    Our {cityName} airport cab service covers airport pickups and drops across different parts of the city, including South {cityName}. Book your airport taxi online and plan your journey with greater convenience.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Verified Chauffeurs</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ 45 Mins Free Wait Time</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Heavy Luggage Assistance</span>
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Right Image, Left Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Train className="w-3.5 h-3.5" />
                  <span>Station to Airport & Flight Tracking</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Book {cityName} Airport Cabs for Every Travel Requirement
                </h2>
                <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Every airport journey has different transportation requirements with punctual airport cab service in {cityName}. A solo passenger travelling with limited luggage may prefer a compact car, whereas a family or group may require a larger vehicle with additional seating and luggage space.
                  </p>
                  <p>
                    BroomBoom Cabs offers multiple vehicle categories for {cityName} airport cab booking, helping passengers select a suitable taxi according to their budget, group size and travel requirements. Whether you need an economical hatchback, a comfortable sedan, a spacious SUV or a Tempo Traveller for group transportation, you can explore the available options through our platform.
                  </p>
                  <p>
                    Our airport cab service in {cityName} is designed to accommodate different types of passengers, including individuals, families, corporate travellers, tourists and larger travel groups.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Real-Time Train & Flight Sync</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Free Pickup Time Rescheduling</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Zero Late-Night Surcharge</span>
                </div>
              </div>
              <div className="lg:col-span-5 relative order-1 lg:order-2">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/airport-taxi-station-transfer.jpg"
                    alt={`${cityName} Airport taxi and station transfers`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    Station &amp; Airport Sync
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Card 3: Left Image, Right Content */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/airport-transfer-app-booking.jpg"
                    alt={`Airport Transfer services in ${cityName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    Online App &amp; Web Booking
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Guaranteed Lowest Fixed Rates</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {cityName} Airport Taxi Fare and Booking Options
                </h2>
                <div className="space-y-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Finding the right airport taxi booking options in {cityName} at a suitable price is an important part of planning your journey. BroomBoom Cabs makes {cityName} airport cab booking convenient by allowing passengers to explore vehicle categories and available booking options before confirming their travel arrangements.
                  </p>
                  <p>
                    The {cityName} airport taxi fare may vary depending on the selected car category, pickup and drop location, travel distance, trip type and other applicable charges. Passengers can choose between one-way airport transfers and round-trip transportation according to their requirements.
                  </p>
                  <p>
                    Whether you need an airport taxi for a short city transfer or a spacious vehicle for family transportation, explore the available options and select a cab that suits your travel budget.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ 100% Chilled AC Cabs</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ No Cancellation Surcharge</span>
                  {React.createElement(
                    "span",
                    {
                      className:
                        "bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70",
                    },
                    "✓ 24x7 Customer Helpline",
                  )}
                </div>
              </div>
            </div>
          </section>

        </div>

        {/* AIRPORT FARE TABLE SECTION */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60 mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Transparent Per-Km Rates</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {cityName} International Airport Taxi Fare
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Book the safest trusted {cityName} airport online cab booking app, BroomBoom Cabs and get punctual cab services at your doorstep. Book an airport cab or Pre schedule an airport cab ride from {cityName} International Airport Terminal that will ferry you from and to the {cityName} airport for a straightforward and hassle-free ride experience.
            </p>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Book an Airport Cab from International Gate from the Netaji Subhash Chandra Bose International Airport, also known as {airportCode} AIRPORT or {cityName} Airport or Dum Dum airport. Our pilots wait for you at the airport parking so that you can take your time for the immigration and calmly get time to set down in the airport cab from {cityName} with your heavy luggage bags. Get best airport taxi fare in BroomBoom Cabs to have a comfortable quick cab service. This {cityName} International Airport taxi fare are very genuine competitive rate in the market.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/90">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-5 py-4 font-bold text-amber-400">Car Type</th>
                  <th className="px-5 py-4 font-bold">Car Model</th>
                  <th className="px-5 py-4 font-bold">Car Capacity</th>
                  <th className="px-5 py-4 font-bold">Car Per km Rate</th>
                  <th className="px-5 py-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {fares.map((fare) => (
                  <tr key={fare.vehicle} className="hover:bg-amber-50/40 transition-colors">
                    <td className="px-5 py-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{fare.vehicle}</span>
                      </div>
                      <span className="text-[11px] font-medium text-amber-600">{fare.highlight}</span>
                    </td>
                    <td className="px-5 py-4 text-slate-600 font-medium">{fare.model}</td>
                    <td className="px-5 py-4 text-slate-600">{fare.capacity}</td>
                    <td className="px-5 py-4 font-extrabold text-slate-900 text-base">{fare.rate}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={scrollToHeroSearch}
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
        </section>

        {/* DETAILED EDITORIAL SECTION: SERVICES, FLEET & PLACES TO VISIT */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 space-y-10">
          
          {/* Sub-block 1: Airport Pickup, Drop, Fleet & Booking Guide (H3 Sections) */}
          <div className="space-y-8">
            {/* Pickup, Drop, Domestic/International & 24/7 Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  {cityName} Airport Pickup Service
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Arriving at {airportName}? Book a {cityName} airport pickup service with BroomBoom Cabs and arrange a comfortable ride to your home, hotel, office or any other destination in the city. Whether you are travelling from another Indian city or arriving on an international flight, our airport pickup facility helps you plan your onward journey conveniently. Choose from different vehicle options depending on your luggage, passenger count and travel preferences. With advance {cityName} airport cab booking, you can organise your transportation before arriving in the city and avoid the inconvenience of searching for a suitable taxi after landing.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  {cityName} Airport Drop Service
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Looking for a dependable confirmed option to book online taxi in {airportName}? BroomBoom Cabs provides {cityName} airport drop services from residential areas, hotels, offices and other locations across the city. Whether you have a domestic flight or an international departure, book an airport taxi in {cityName} according to your preferred pickup time and destination. Our online airport cab booking facility makes it easier to plan your journey from locations within the city, {cityName}. Book your airport drop cab online and travel towards the airport with convenience and peace of mind.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Domestic and International Airport Transfers at {airportName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  BroomBoom Cabs offers airport transportation for passengers travelling through both domestic and international terminals at {airportName}. Whether you are arriving from another Indian city, travelling abroad or receiving guests from an international destination, you can arrange a suitable airport cab for your journey. Our {airportName} taxi service is suitable for solo travellers, families, business professionals and groups. Select an airport cab from the BroomBoom Cabs application based on your passenger requirements and luggage capacity to make your airport transfer more comfortable. We also provide pet friendly airport taxis in {cityName} so you can take your furry family member with you anywhere. With convenient online airport taxi booking options, passengers can plan pickups and drops connected to domestic and international air travel.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  24/7 Airport Taxi Service in {cityName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Flight schedules can vary, and airport journeys are not always limited to regular business hours. BroomBoom Cabs provides online airport cab booking in {cityName} facilities for passengers who need an airport taxi in {cityName} at different times of the day or night. Whether you have an early-morning departure, a late-night arrival or an overnight airport transfer, you can submit your cab booking request through our online platform. Our 24 hours airport taxi {cityName} booking facility helps passengers arrange transportation according to their travel schedules, subject to vehicle availability and booking confirmation. Plan your airport journey in advance and book a suitable cab without depending entirely on last-minute transportation arrangements.
                </p>
              </div>
            </div>

            {/* Vehicle Categories H3 Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Hatchback Airport Taxi in {cityName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Looking for an affordable Hatchback airport taxi in {cityName} for a short journey? Hatchback cars are a convenient option for solo travellers, couples and passengers travelling with limited luggage. BroomBoom Cabs offers hatchback airport taxi booking options for passengers who prefer a compact and economical vehicle for airport pickup and drop services. These cars are suitable for everyday city transfers and individual airport transportation requirements. If you are travelling from {airportName} to a nearby residential area, hotel or office, choose a hatchback depending on passenger capacity and minimum luggage baggages.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Sedan Airport Cab in {cityName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  For passengers who prefer additional cabin comfort and space, a sedan airport cab in {cityName} is a suitable choice. Sedans are commonly preferred by business professionals, couples, small families and travellers looking for comfortable airport transportation. With BroomBoom Cabs, you can book a sedan for airport pickup or drop from {airportName} to different destinations across {cityName}. Whether you are travelling inside {cityName} or outside {cityName}, select a budget friendly airport sedan cab in {cityName} according to your travel needs and available booking options.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  SUV &amp; Innova Airport Taxi in {cityName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Travelling with family, friends or additional luggage? Book an SUV or Innova airport taxi in {cityName} for a more spacious airport transfer experience. SUVs and Innova vehicles are suitable for families, small groups, corporate travellers and passengers who require additional seating and luggage space. These vehicle categories are particularly useful when multiple passengers are travelling together from the airport to the same destination. BroomBoom Cabs makes it convenient to explore SUV and Innova booking options for airport pickup and drop services. Choose the vehicle that best matches your passenger count and luggage requirements.
                </p>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  Tempo Traveller Airport Transfer in {cityName}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Arranging airport transportation for a large family, tourist group, corporate team or group of visitors? A Tempo Traveller is a practical option for group airport transfers in {cityName}. BroomBoom Cabs provides booking options for Tempo Traveller airport transfers, subject to vehicle availability and route requirements. Instead of arranging multiple smaller taxis, groups can explore a larger vehicle for travelling together from {airportName} to hotels, offices, residential areas and other destinations. Whether you are organising a group arrival, corporate airport transfer or tourist pickup, choose a suitable Tempo Traveller according to your group size and luggage requirements.
                </p>
              </div>
            </div>

            {/* Fare by Car, One-Way & Round-Trip H3 Sections */}
            <div className="space-y-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                  {cityName} Airport Taxi Fare by Car
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  The airport taxi fare in {cityName} depends on several factors, including vehicle category, travel distance, passenger requirements and booking conditions. BroomBoom Cabs offers different vehicle categories, allowing passengers to explore hatchback, sedan, SUV, Innova and Tempo Traveller options for their airport transportation needs. A hatchback may be suitable for passengers looking for an economical city transfer, while sedans provide an alternative for travellers seeking additional comfort. SUVs, Innovas and Tempo Travellers are useful for families and larger groups requiring more seating capacity. Before confirming your {cityName} airport cab booking, check the displayed fare and applicable inclusions or additional charges. This helps you select a suitable vehicle while planning your airport transportation expenses.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    One-Way Airport Pickup &amp; Drop in {cityName}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    Need a taxi for only one side of your airport journey? BroomBoom Cabs offers one-way airport pickup and drop booking options for passengers travelling between {airportName} and different city locations. You can book a one-way airport pickup from {airportCode} to your home, hotel or office, or arrange a drop from your location to the airport. This option is convenient for passengers who do not require a return journey with the same cab. With online airport cab booking in {cityName}, you can select your pickup location, destination and preferred vehicle category to explore suitable one-way transportation options.
                  </p>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-2.5">
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    Round-Trip Airport Transfers in {cityName}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    For passengers who need transportation for both arrival and departure, round-trip airport transfers can be a convenient booking option. BroomBoom Cabs helps passengers arrange airport transportation according to their travel schedule and return journey requirements. Whether you are visiting {cityName} for a business meeting, family function, holiday or personal work, you can explore round-trip cab booking options. Plan your airport pickup and return drop in advance to organise your transportation more efficiently. Select the appropriate vehicle category based on the number of passengers, luggage and journey requirements.
                  </p>
                </div>
              </div>
            </div>

            {/* How to Book & Airport Taxi Fare H3 Section */}
            <div className="p-6 sm:p-8 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                How to Book {cityName} Airport Taxi Online
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Booking an airport taxi with BroomBoom Cabs is designed to be simple and convenient. Passengers can explore available vehicle categories and submit their booking requirements through the online platform.
              </p>
              <p className="text-slate-800 font-semibold text-sm sm:text-base">
                Follow these simple steps to book your {cityName} airport taxi:
              </p>
              <ol className="space-y-3 text-slate-700 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 mt-0.5">
                    1
                  </span>
                  <span>
                    <strong className="text-slate-900">Enter Pickup and Drop Locations:</strong> Select {airportName} as your pickup or drop location in the website or BroomBoom Cabs application and enter your destination.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 mt-0.5">
                    2
                  </span>
                  <span>
                    <strong className="text-slate-900">Choose Your Travel Details:</strong> Provide your preferred pickup date, time and other required journey details.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 mt-0.5">
                    3
                  </span>
                  <span>
                    <strong className="text-slate-900">Select Your Airport Car Category:</strong> Explore available hatchback, sedan, SUV, Innova or Tempo Traveller options according to your requirements.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 mt-0.5">
                    4
                  </span>
                  <span>
                    <strong className="text-slate-900">Check the Fare and Booking Details:</strong> Review the displayed fare, applicable charges and journey information before proceeding.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400 text-xs font-black text-slate-950 mt-0.5">
                    5
                  </span>
                  <span>
                    <strong className="text-slate-900">Confirm Your Booking:</strong> Submit your details and complete the applicable booking or payment process to confirm your airport taxi.
                  </span>
                </li>
              </ol>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed pt-1">
                With BroomBoom Cabs, passengers can book airport taxis online without having to visit a physical taxi counter or travel agency.
              </p>
            </div>
          </div>

          {/* Sub-block 2: Place to visit To or From Kolkata Airport (ccu) */}
          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Airport Taxi Service from {cityName} Airport to Major Locations :
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Pre schedule your airport transfer with BroomBoom Cabs in advance to get timely airport transfer services.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(cityData.cityId.toLowerCase() === "delhi"
                ? [
                    {
                      title: "Delhi Airport to Nainital Taxi",
                      tag: "Hill Station • Uttarakhand",
                      desc: "Book a comfortable AC cab from Delhi IGI Airport to Nainital with experienced mountain drivers and transparent fixed fares.",
                      href: "/taxi-service/delhi-airport-to-nainital-taxi-price",
                    },
                    {
                      title: "Delhi Airport to Kasol Taxi",
                      tag: "Parvati Valley • Himachal",
                      desc: "Direct airport pickup from Delhi Airport to Kasol in sanitized Sedans, SUVs, and Innova Crysta for a scenic Himalayan trip.",
                      href: "/taxi-service/delhi-airport-to-kasol-taxi-fare",
                    },
                    {
                      title: "Delhi Airport to Noida Taxi",
                      tag: "NCR • Express Transfer",
                      desc: "24x7 airport transfers from Delhi IGI Airport to Noida sectors with live flight tracking and 45 mins free waiting.",
                      href: "/taxi-service/delhi-airport-to-noida-taxi-fare",
                    },
                    {
                      title: "Delhi Airport to Red Fort Taxi",
                      tag: "Old Delhi • Heritage",
                      desc: "Hassle-free airport cab from Delhi Airport to Red Fort and Old Delhi landmarks with verified local chauffeurs.",
                      href: "/taxi-service/delhi-airport-to-red-fort-taxi-fare",
                    },
                    {
                      title: "Delhi Airport to Pragati Maidan Cab",
                      tag: "Bharat Mandapam • Expo",
                      desc: "On-time corporate and exhibition transfers from Delhi Airport to Pragati Maidan (Bharat Mandapam).",
                      href: "/taxi-service/delhi-airport-to-pragati-maidan-cab-fare",
                    },
                    {
                      title: "Delhi Airport to Sonipat Taxi",
                      tag: "Haryana • NH-44",
                      desc: "Reliable one-way and round-trip airport cabs from Delhi IGI Airport to Sonipat with zero surge pricing.",
                      href: "/taxi-service/delhi-airport-to-sonipat-taxi-fare",
                    },
                    {
                      title: "Delhi Airport to Punjab Taxi",
                      tag: "Intercity • Outstation",
                      desc: "Book direct outstation airport cabs from Delhi Airport to Chandigarh, Ludhiana, Amritsar, Jalandhar, and across Punjab.",
                      href: "/taxi-service/delhi-airport-to-punjab-taxi-service",
                    },
                    {
                      title: "Delhi Airport to Jama Masjid Taxi",
                      tag: "Old Delhi • Central",
                      desc: "Clean AC cabs from Delhi Airport to Jama Masjid with doorstep drop and 24x7 customer support.",
                      href: "/taxi-service/delhi-airport-to-jama-masjid-taxi-fare",
                    },
                    {
                      title: "Delhi Airport to Paharganj Taxi",
                      tag: "New Delhi Station • Hotels",
                      desc: "Quick airport pickup from Delhi IGI Airport to Paharganj hotels and New Delhi Railway Station at lowest fares.",
                      href: "/taxi-service/delhi-airport-to-paharganj-taxi-fare",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "mumbai"
                ? [
                    {
                      title: "Mumbai to Vadodara Taxi",
                      tag: "NH-48 • Gujarat",
                      desc: "Book comfortable one-way and round-trip outstation cabs from Mumbai Airport & city to Vadodara with zero return fare.",
                      href: "/taxi-service/mumbai-to-vadodara-taxi-fare",
                    },
                    {
                      title: "Mumbai to Ahmedabad Taxi",
                      tag: "Expressway • Intercity",
                      desc: "Direct AC Sedans and SUVs from Mumbai Airport & Mumbai city to Ahmedabad with verified highway chauffeurs.",
                      href: "/taxi-service/mumbai-to-ahmedabad-taxi-fare",
                    },
                    {
                      title: "Mumbai to Nashik Taxi",
                      tag: "Vineyard • Pilgrimage",
                      desc: "Reliable 24x7 cabs from Mumbai Airport & city to Nashik via Samruddhi / NH-160 with transparent fixed fares.",
                      href: "/taxi-service/mumbai-to-nashik-taxi-fare",
                    },
                    {
                      title: "Andheri East to Bandra Taxi",
                      tag: "BKC • Western Suburbs",
                      desc: "Quick airport-adjacent transfers from Andheri East to Bandra and BKC business district with zero surge pricing.",
                      href: "/taxi-service/andheri-east-to-bandra-taxi-fare",
                    },
                    {
                      title: "Andheri East to Powai Taxi",
                      tag: "Hiranandani • IT Hub",
                      desc: "Seamless local and airport cabs from Andheri East to Powai, Hiranandani Gardens, and IIT Bombay.",
                      href: "/taxi-service/andheri-east-to-powai-taxi-fare",
                    },
                    {
                      title: "Andheri East to Dadar Taxi",
                      tag: "Central Mumbai • Rail",
                      desc: "On-time cab transfers from Andheri East to Dadar Railway Station and Central Mumbai localities.",
                      href: "/taxi-service/andheri-east-to-dadar-taxi-fare",
                    },
                    {
                      title: "Andheri East to Mumbai Central Taxi",
                      tag: "South Mumbai • Station",
                      desc: "Clean AC cabs from Andheri East to Mumbai Central Railway Station with 24x7 customer support.",
                      href: "/taxi-service/andheri-east-to-mumbai-central-taxi-fare",
                    },
                    {
                      title: "Andheri East to Borivali Taxi",
                      tag: "Western Express • North",
                      desc: "Affordable AC Sedans and SUVs from Andheri East to Borivali with doorstep pickup and drop.",
                      href: "/taxi-service/andheri-east-to-borivali-taxi-fare",
                    },
                    {
                      title: "Andheri East to Goregaon Taxi",
                      tag: "Film City • NESCO",
                      desc: "Fast cab service from Andheri East to Goregaon, NESCO Exhibition Centre, and Film City.",
                      href: "/taxi-service/andheri-east-to-goregaon-taxi-fare",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "bangalore" ||
                  cityData.cityId.toLowerCase() === "bengaluru"
                ? [
                    {
                      title: "Bangalore Airport to Madikeri Cab",
                      tag: "Coorg • Hill Station",
                      desc: "Book a direct AC cab from Kempegowda International Airport (BLR) to Madikeri (Coorg) with verified highway drivers.",
                      href: "/taxi-service/bangalore-airport-to-madikeri-cab-booking",
                    },
                    {
                      title: "Bangalore Airport to Marathahalli Taxi",
                      tag: "IT Corridor • ORR",
                      desc: "24x7 airport transfers from Bangalore Airport to Marathahalli, Outer Ring Road, and IT parks with zero surge pricing.",
                      href: "/taxi-service/bangalore-airport-to-marathahalli-taxi-fare",
                    },
                    {
                      title: "Bangalore Airport to IISc Taxi",
                      tag: "Malleswaram • Campus",
                      desc: "Reliable, on-time airport pickup and drop between Bangalore Airport and IISc campus in clean AC Sedans.",
                      href: "/taxi-service/bangalore-airport-to-iisc-taxi-fare",
                    },
                    {
                      title: "Bangalore Airport to Krishnarajapuram Taxi",
                      tag: "KR Puram • East BLR",
                      desc: "Fast airport cabs from BLR Airport to Krishnarajapuram (KR Puram) Railway Station and surrounding areas.",
                      href: "/taxi-service/bangalore-airport-to-krishnarajapuram-taxi-fare",
                    },
                    {
                      title: "Bangalore to Mysore Taxi",
                      tag: "Expressway • Heritage",
                      desc: "Comfortable one-way and round-trip cabs from Bangalore Airport & city to Mysore via the Bangalore-Mysore Expressway.",
                      href: "/taxi-service/bangalore-to-mysore-taxi-fare",
                    },
                    {
                      title: "Bangalore to Ooty Taxi",
                      tag: "Nilgiris • Hill Getaway",
                      desc: "Book sanitized SUVs and Innova Crysta from Bangalore Airport & city to Ooty with experienced hill drivers.",
                      href: "/taxi-service/bangalore-to-ooty-taxi-fare",
                    },
                    {
                      title: "Bangalore to Munnar Cab",
                      tag: "Tea Gardens • Kerala",
                      desc: "Direct outstation cab booking from Bangalore to Munnar with transparent fixed fares and 24x7 support.",
                      href: "/taxi-service/bangalore-to-munnar-cab-booking",
                    },
                    {
                      title: "Bangalore Airport to Basavanagudi Taxi",
                      tag: "South Bangalore",
                      desc: "Doorstep airport pickup and drop from BLR Airport to Basavanagudi, Jayanagar, and South Bangalore.",
                      href: "/taxi-service/bangalore-airport-to-basavanagudi-taxi-fare",
                    },
                    {
                      title: "Bangalore to Virajpet Taxi",
                      tag: "Coorg • Scenic Drive",
                      desc: "Book comfortable one-way and round-trip cabs from Bangalore Airport & city to Virajpet with verified highway drivers.",
                      href: "/taxi-service/bangalore-to-virajpet-taxi",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "pune"
                ? [
                    {
                      title: "Pune to Mahabaleshwar Taxi",
                      tag: "Hill Station • Sahyadri",
                      desc: "Book comfortable one-way and round-trip cabs from Pune Airport & city to Mahabaleshwar with verified highway drivers.",
                      href: "/taxi-service/pune-to-mahabaleshwar-taxi",
                    },
                    {
                      title: "Pune Airport to Shirdi Taxi",
                      tag: "Sai Baba • Pilgrimage",
                      desc: "Direct airport pickup from Pune Airport (PNQ) to Shirdi Sai Baba Temple in clean AC Sedans, SUVs, and Innova Crysta.",
                      href: "/taxi-service/pune-airport-to-shirdi-taxi-service",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "jaipur"
                ? [
                    {
                      title: "Jaipur to Jodhpur Taxi",
                      tag: "Blue City • Marwar",
                      desc: "Book comfortable one-way and round-trip cabs from Jaipur Airport & city to Jodhpur with verified highway chauffeurs.",
                      href: "/taxi-service/jaipur-to-jodhpur-taxi-fare",
                    },
                    {
                      title: "Jaipur to Udaipur Taxi",
                      tag: "City of Lakes • Mewar",
                      desc: "Direct AC Sedans and SUVs from Jaipur Airport & city to Udaipur with transparent fixed fares and zero return fare.",
                      href: "/taxi-service/jaipur-to-udaipur-taxi-fare",
                    },
                    {
                      title: "Jaipur to Delhi Taxi",
                      tag: "NH-48 • NCR Express",
                      desc: "24x7 outstation & airport cabs from Jaipur to Delhi NCR and IGI Airport with guaranteed on-time pickup.",
                      href: "/taxi-service/jaipur-to-delhi-taxi-fare",
                    },
                    {
                      title: "Jaipur to Ajmer Taxi",
                      tag: "Dargah Sharif • Pushkar",
                      desc: "Reliable cabs from Jaipur Airport & city to Ajmer Sharif and Pushkar with experienced local drivers.",
                      href: "/taxi-service/jaipur-to-ajmer-taxi-fare",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "hyderabad"
                ? [
                    {
                      title: "Hyderabad Airport to Secunderabad Taxi",
                      tag: "Railway Junction",
                      desc: "On-time airport cabs from RGIA Shamshabad to Secunderabad Railway Station with live flight tracking.",
                      href: "/taxi-service/hyderabad-airport-to-secunderabad-taxi-fare",
                    },
                    {
                      title: "Hyderabad Airport to Kondapur Taxi",
                      tag: "IT Corridor • West",
                      desc: "24x7 airport transfers from Hyderabad Airport to Kondapur, Gachibowli, and nearby tech parks.",
                      href: "/taxi-service/hyderabad-airport-to-kondapur-taxi-fare",
                    },
                    {
                      title: "Hyderabad Airport to Kacheguda Station Taxi",
                      tag: "Rail Transfer",
                      desc: "Fast and affordable airport cabs from Shamshabad Airport to Kacheguda Railway Station.",
                      href: "/taxi-service/hyderabad-airport-to-kacheguda-railway-station-taxi-fare",
                    },
                    {
                      title: "Hyderabad Airport to Hitech City Taxi",
                      tag: "HITEC • Cyberabad",
                      desc: "Seamless airport pickups and drops between RGIA Hyderabad Airport and HITEC City in clean AC cabs.",
                      href: "/taxi-service/hyderabad-airport-to-hitech-city-taxi-fare",
                    },
                    {
                      title: "Hyderabad Airport to Banjara Hills Taxi",
                      tag: "Central • Hotels",
                      desc: "Comfortable AC Sedans and SUVs from Hyderabad Airport to Banjara Hills and Jubilee Hills.",
                      href: "/taxi-service/hyderabad-airport-to-banjara-hills-taxi-fare",
                    },
                    {
                      title: "Hyderabad Airport to BITS Hyderabad Taxi",
                      tag: "Shamirpet • Campus",
                      desc: "Direct airport cab transfers from RGIA Hyderabad Airport to BITS Pilani Hyderabad Campus.",
                      href: "/taxi-service/hyderabad-airport-to-bits-hyderabad-taxi-fare",
                    },
                  ]
                : cityData.cityId.toLowerCase() === "mysore" ||
                  cityData.cityId.toLowerCase() === "mysuru" ||
                  cityData.cityId.toLowerCase() === "agra"
                ? []
                : [
                    {
                      title: `${cityName} Airport to Salt Lake Taxi`,
                      tag: "IT Hub • Sector V",
                      desc: `Book a quick, reliable airport cab from ${cityName} Airport (${airportCode}) to Salt Lake Sector I–V with 24x7 doorstep pickup and zero surge pricing.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-salt-lake-taxi`,
                    },
                    {
                      title: `${cityName} Airport to New Town Taxi`,
                      tag: "Eco Park • IT Zone",
                      desc: `Seamless airport transfers from ${cityName} Airport to New Town Action Areas I, II & III, Eco Park, and business parks in clean AC cabs.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-new-town-taxi`,
                    },
                    {
                      title: `${cityName} Airport to Park Street Taxi`,
                      tag: "Central Business",
                      desc: `Travel comfortably from ${cityName} Airport to Park Street, Esplanade, and central hotels with verified chauffeurs and luggage assistance.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-park-street-taxi`,
                    },
                    {
                      title: `${cityName} Airport to Howrah Station Taxi`,
                      tag: "Railway Junction",
                      desc: `On-time ${cityName} Airport to Howrah Railway Station taxi transfers with live flight tracking and 45 mins complimentary waiting time.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-howrah-station-taxi`,
                    },
                    {
                      title: `${cityName} Airport to Sealdah Station Taxi`,
                      tag: "Train Transfer",
                      desc: `Fast and affordable ${cityName} Airport to Sealdah Station cabs available day and night for hassle-free rail connections.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-sealdah-station-taxi`,
                    },
                    {
                      title: `${cityName} Airport to Durgapur Expressway Areas`,
                      tag: "NH-19 Corridor",
                      desc: `Direct airport pickup and drop to Dankuni, Singur, and Durgapur Expressway areas with transparent fixed-fare billing.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-durgapur-expressway-areas`,
                    },
                    {
                      title: `${cityName} Airport to South Kolkata Taxi`,
                      tag: "Ballygunge • Gariahat",
                      desc: `Book verified AC Sedans and SUVs from ${cityName} Airport to Ballygunge, Gariahat, Jadavpur, Tollygunge, and South Kolkata localities.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-south-kolkata-taxi`,
                    },
                    {
                      title: `${cityName} Airport to Gangasagar Cabs`,
                      tag: "Pilgrimage • Sagardwip",
                      desc: `Direct airport pickup from ${cityName} Airport to Gangasagar (Kakdwip / Namkhana ferry point) in comfortable AC Sedans and SUVs.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-gangasagar-cabs`,
                    },
                    {
                      title: `${cityName} Airport to Kalyani Cabs`,
                      tag: "Nadia • Express Transfer",
                      desc: `Book reliable 24x7 airport cabs from ${cityName} Airport to Kalyani via Belghoria Expressway with fixed transparent fares.`,
                      href: `/taxi-service/${cityData.cityId.toLowerCase()}-airport-to-kalyani-cabs`,
                    },
                  ]
              ).map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-bold text-slate-900 text-base">
                        <Link
                          href={item.href}
                          className="hover:text-amber-600 transition-colors"
                        >
                          {item.title}
                        </Link>
                      </h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </section>

      </div>
    </div>
  );
};