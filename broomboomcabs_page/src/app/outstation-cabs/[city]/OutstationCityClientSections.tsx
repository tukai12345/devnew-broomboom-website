"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Car,
  ShieldCheck,
  Clock,
  Sparkles,
  Plane,
  ChevronRight,
  MapPin,
  CheckCircle2,
  Navigation,
} from "lucide-react";
import { CityServiceInfo } from "@/data/cityServicesData";

interface OutstationCityClientSectionsProps {
  cityData: CityServiceInfo;
}

export const OutstationCityClientSections: React.FC<
  OutstationCityClientSectionsProps
> = ({ cityData }) => {
  const cityName = cityData.cityName;
  const stateName = cityData.state || "India";
  const airportCode = cityData.airportCode;

  const scrollToHeroSearch = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const fares = [
    {
      vehicle: "Hatchback",
      model: "Wagon-R, Indica or similar",
      capacity: "4 Passengers • 2 Bags",
      rate: "Rs. 8 / km",
      highlight: "Budget Friendly",
    },
    {
      vehicle: "Prime Sedan",
      model: "Dzire, Etios or similar",
      capacity: "4 Passengers • 3 Bags",
      rate: "Rs. 10 / km",
      highlight: "Most Popular",
    },
    {
      vehicle: "Prime SUV",
      model: "Xylo, Ertiga or similar",
      capacity: "6 Passengers • 4 Bags",
      rate: "Rs. 15 / km",
      highlight: "Family Comfort",
    },
    {
      vehicle: "Assured Innova",
      model: "Innova, Innova Crysta",
      capacity: "6-7 Passengers • 5 Bags",
      rate: "Rs. 17 / km",
      highlight: "Premium Ride",
    },
  ];

  // Specific Kolkata places to visit fallback or dynamic city routes
  const isKolkataRegion =
    cityData.cityId.toLowerCase() === "kolkata" ||
    cityData.cityId.toLowerCase() === "kolkata1" ||
    stateName.toLowerCase() === "west bengal";
  const kolkataPlaces = [
    {
      title: `${cityName} to Gangasagar Cab`,
      href: "/outstation/kolkata-to-gangasagar",
      desc: "Also called Sagardwip or Sagar Island, Gangasagar is one of the largest deltas of the Ganges in India. Book an outstation cab from Kolkata to Gangasagar with BroomBoom Cabs and experience the intrigue of this famous island where people visit to attain spirituality.",
      tag: "Pilgrimage Island",
      location: "South 24 Parganas, West Bengal",
    },
    {
      title: `${cityName} to Mayapur Cab`,
      href: "/outstation/kolkata-to-mayapur",
      desc: "Mayapur ISKCON is the birthplace of Chaitanya Mahaprabhu, an important sightseeing place for the practitioners of Gaudiya Vaishnavism. Hire a taxi from Kolkata to Mayapur or book in advance an outstation cab from Kolkata to Mayapur and get transported to the tranquility of this austere town of love god Radha Krishna.",
      tag: "Spiritual Hub",
      location: "Nadia, West Bengal",
    },
    {
      title: `${cityName} to Digha Cab`,
      href: "/outstation/kolkata-to-digha",
      desc: "The peaceful and serene Digha beaches are filled with beauty. Book an Outstation cab from Kolkata to Digha to have a relaxing weekend with zero return fare.",
      tag: "Weekend Beach",
      location: "Purba Medinipur, West Bengal",
    },
    {
      title: `${cityName} to Mandarmani Cab`,
      href: "/outstation/kolkata-to-mandarmani",
      desc: "The peaceful and serene Mandarmani beaches are filled with beauty and luxury beachside resorts. Book an Outstation cab from Kolkata to Mandarmani to have a relaxing weekend getaway.",
      tag: "Seaside Resorts",
      location: "Purba Medinipur, West Bengal",
    },
    {
      title: `${cityName} to Puri Cab`,
      href: "/outstation/kolkata-to-puri",
      desc: "Puri is home to the famous Jagannath Temple and the golden beaches of the Bay of Bengal. Book an outstation cab from Kolkata to Puri with BroomBoom Cabs for a comfortable pilgrimage-cum-beach holiday.",
      tag: "Jagannath Dham",
      location: "Puri, Odisha",
    },
    {
      title: `${cityName} to Darjeeling Cab`,
      href: "/outstation/kolkata-to-darjeeling",
      desc: "Darjeeling, the Queen of the Hills, is famous for its tea gardens, the toy train and Kanchenjunga views. Hire an outstation cab from Kolkata to Darjeeling with BroomBoom Cabs for a scenic Himalayan getaway.",
      tag: "Queen of Hills",
      location: "Darjeeling, West Bengal",
    },
    {
      title: `${cityName} to Siliguri Cab`,
      href: "/outstation/kolkata-to-siliguri",
      desc: "Siliguri is a perfect holiday destination for adventure enthusiasts — river rafting, trekking and paragliding are among the significant activities. Further, there are wildlife sanctuaries, national parks, rivers and grasslands. Rent a car with us and discover the magic of the Dooars. Book an Outstation Cab from Kolkata to Siliguri with BroomBoom Cabs to explore more.",
      tag: "North Bengal Gateway",
      location: "Darjeeling district, West Bengal",
    },
    {
      title: `${cityName} to Shantiniketan Cab`,
      href: "/outstation/kolkata-to-shantiniketan",
      desc: "Shantiniketan, the abode of Rabindranath Tagore's Visva-Bharati University, is a cultural and artistic haven in Birbhum. Book a Kolkata to Shantiniketan cab with BroomBoom Cabs for a soulful day trip.",
      tag: "Cultural Town",
      location: "Birbhum, West Bengal",
    },
    {
      title: `${cityName} to Gangtok Cab`,
      href: "/outstation/kolkata-to-gangtok",
      desc: "Gangtok, the capital of Sikkim, offers monasteries, MG Marg and stunning Himalayan views. Book an outstation cab from Kolkata to Gangtok with BroomBoom Cabs for a memorable mountain holiday.",
      tag: "Himalayan Capital",
      location: "East Sikkim, Sikkim",
    },
    {
      title: `${cityName} to Bodh Gaya Cab`,
      href: "/outstation/kolkata-to-bodh-gaya",
      desc: "Bodh Gaya in Bihar is the sacred site where Buddha attained enlightenment under the Bodhi Tree. Book a Kolkata to Bodh Gaya outstation cab with BroomBoom Cabs for a peaceful pilgrimage.",
      tag: "Buddhist Pilgrimage",
      location: "Gaya, Bihar",
    },
    {
      title: `${cityName} to Sundarbans Cab`,
      href: "/outstation/kolkata-to-sundarbans",
      desc: "The Sundarbans, the world's largest mangrove delta and Royal Bengal Tiger habitat, is a must-visit. Book a Kolkata to Sundarbans cab with BroomBoom Cabs for an unforgettable wildlife adventure.",
      tag: "Wildlife Delta",
      location: "South 24 Parganas, West Bengal",
    },
    {
      title: `${cityName} to Asansol Cab`,
      href: "/outstation/kolkata-to-asansol",
      desc: "Asansol, the second-largest city in West Bengal, is a gateway to the industrial and cultural heartland of the state. Book a Kolkata to Asansol outstation cab with BroomBoom Cabs for a comfortable intercity ride.",
      tag: "Intercity",
      location: "Paschim Bardhaman, West Bengal",
    },
  ];

  return (
    <div id="outstation-custom-sections" className="w-full bg-slate-50/60 py-8 space-y-16">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* 3 IMAGE FEATURE CARDS */}
        <div className="space-y-12">
          {/* Block 1: Image Left, Content Right */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/outstation-cab-booking-app.jpg"
                    alt={`Outstation cab booking app in ${cityName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    Mobile App & Web
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Car className="w-3.5 h-3.5" />
                  <span>Doorstep Pickup Anywhere in {cityName}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Book Outstation Cabs in {cityName} Online
                </h2>
                <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Planning to book outstation cabs in {cityName} online? BroomBoom Cabs makes
                    travelling beyond the city convenient, comfortable and hassle-free with
                    reliable outstation cab service in {cityName}. Whether you are planning a
                    family vacation, a weekend getaway, a business trip or a visit to another
                    city, you can find a suitable cab for your travel requirements.
                  </p>
                  <p>
                    While exploring to book taxi for outstation in {cityName}, you come across
                    many convenient options for different destinations across West Bengal and
                    other parts of India. Choose from a range of outstation taxi in {cityName} to
                    select your preferred travel schedule and book your ride online without the
                    inconvenience of searching for outstation taxi service {cityName} operators
                    on streets.
                  </p>
                  <p>
                    Our focus is to make every journey comfortable with doorstep pickup and
                    convenient cab booking through well-maintained, air-conditioned vehicles,
                    experienced drivers and transparent fare information. From short-distance
                    intercity journeys to long-distance road trips, BroomBoom Cabs helps you plan
                    your outstation cabs {cityName} travel with greater convenience.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Zero Return Fare</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ 100% AC Verified Cars</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Live GPS Tracking</span>
                </div>
              </div>
            </div>
          </section>

          {/* Block 2: Content Left, Image Right */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Highway Travel Made Effortless</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {cityName} Outstation Taxi Service for Every Journey
                </h2>
                <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Every traveller has different requirements, and every journey deserves to choose the right outstation cab for your trip. BroomBoom Cabs provides flexible {cityName} outstation taxi service for every journey to meet up the different travel purposes, distances and group sizes. Whether you are planning a quick weekend trip, a long-distance vacation, a business visit or a multi-city road journey, our online outstation cab booking {cityName} platform helps you explore suitable travel options with option to choose car category like Sedan, SUV, Traveller which you can compare and then book a outstation cab in {cityName}. From one-way outstation cab booking from {cityName} to round-trip outstation taxi service, the journeys of multiple-destination travel, choose a road trip filled with joy and cars that gives comfort like home to match your itinerary. Our objective is to make outstation travel from {cityName} more accessible, convenient and comfortable.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Verified Highway Drivers</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Transparent Billing</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Unlimited Scenic Pitstops</span>
                </div>
              </div>
              <div className="lg:col-span-5 relative order-1 lg:order-2">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/outstation-highway-roadtrip.jpg"
                    alt={`Outstation cab booking near ${cityName}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    Highway Roadtrips
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Block 3: Image Left, Content Right */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 transition-all hover:shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative">
                <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl shadow-md border border-slate-200/80 group">
                  <Image
                    src="/images/outstation-intercity-chauffeur.jpg"
                    alt={`Intercity cab from ${cityName} Airport`}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-white/10 shadow-sm">
                    {airportCode ? `${airportCode} Airport` : "Airport Pickup"}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60">
                  <Plane className="w-3.5 h-3.5" />
                  <span>24x7 Airport Intercity Pickup & Drop</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Choose the Right Outstation Cab for Your Trip
                </h2>
                <div className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  <p>
                    Choosing the right outstation cab for your trip in {cityName} is an important part of planning a comfortable intercity trip in {cityName}. The ideal cabs like Sedan cabs for outstation travel, SUV, Innova Crysta, and Tempo traveller for group outstation trips depends totally on the number of passengers, journey days, luggage requirements, travel distance and personal preferences. Some even prefer to travel with there furry friend in our pet friendly outstation cabs from {cityName}. BroomBoom Cabs offers different vehicle categories to help travellers find suitable outstation cabs {cityName} for their journeys. Whether you prefer an economical sedan, a spacious SUV, a premium Innova Crysta or a Tempo Traveller for group travel, explore available options via our BroomBoom Cabs application or our website to select a budget friendly Cabs online in {cityName} that matches your requirements.
                  </p>
                </div>
                <div className="pt-2 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Flight Tracking</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ 45 Min Wait Time</span>
                  <span className="bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200/70">✓ Luggage Help</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* OUTSTATION FARE TABLE SECTION */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200/60 mb-2">
              <Clock className="w-3.5 h-3.5" />
              <span>Transparent Per-Km Rates</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {cityName} Outstation Taxi Fare
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {cityName}, the busy metropolitan city running 24 hours 7 days a week to
              earn their bread and butter, is also blessed with some spectacular
              magical destinations surrounding its physical areas that prove to be the
              ideal respite for tourists and locals alike. We would recommend various
              gorgeous getaways a few hours&apos; drive from the city, where you can
              have a mini vacation and head back to the city within a day. If
              you&apos;re in {cityName}, Book a {cityName} Taxi with BroomBoom Cabs and
              explore the magnificent beauty of the Great {cityName}.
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

        {/* ABOUT OUTSTATION & PLACES TO VISIT SECTION */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 lg:p-10 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Sedan Cabs for Outstation Travel
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Sedan cabs for outstation travel are a practical choice for couples, small families of 4 members and business travellers looking for comfortable online outstation cab booking {cityName}. If you are planning a journey from {cityName} to nearby destinations or travelling between cities with a small group of family members or small friends circle, a sedan cabs like Swift Dzire , Nissan Sunny, Aura or equivalent Top new AC models offers a suitable combination of comfort, convenience and affordability. Sedan vehicles generally accommodate up to four passengers, depending on the vehicle models (BroomBoom helps you to book Confirmed Car New Models in ADD ONS Benefits) and seating configuration, along with limited luggage spaces. BroomBoom Cabs helps you explore sedan options for one-way and round-trip outstation journeys. Choose a sedan for your next road trip when you want a comfortable private taxi without opting for a larger vehicle.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              SUV and Ertiga Outstation Cabs
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Travelling with joint families or big friend circles? SUV and Ertiga outstation cabs offer additional seating space for 6 members and a practical travel option for group journeys. These vehicles are suitable for travellers who need more passenger capacity, additional luggage spaces and comfortable seating for longer road trips. Whether you are planning a family holiday to nearest intercity, a weekend getaway or a longer journey, you can explore SUV and Ertiga outstation cab options through BroomBoom Cabs application and website at best deals for premium comfortable spacious SUV and Ertiga cars, which are particularly useful for families and small groups who prefer travelling together in one vehicle instead of arranging multiple cars.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Innova and Innova Crysta for Long-Distance Travel
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                For travellers who prioritise additional space and comfort during long-distance journeys, Toyota Innova and Innova Crysta for long-distance travel are popular choices providing extra legroom in the fully sanitized AC Cabs. The BroomBoom Innova Crysta cabs have spacious interiors, comfortable seating arrangements for seven members and luggage capacity make them suitable for family vacations, corporate travel, group outings and extended road trips. If you are planning a long journey from {cityName} to intercity cabs routes an Innova or Innova Crysta can be a suitable option, subject to availability. BroomBoom Cabs helps you explore these premium outstation taxi booking options in {cityName} according to your travel requirements. Choose an Innova or Innova Crysta for a more spacious road travel experience with your family, friends or business associates.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Tempo Traveller for Group Outstation Trips
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Organising a group trip from {cityName}? A Tempo Traveller for group outstation trips is an excellent transportation option when multiple people want to travel together in one vehicle. Whether you are planning a family reunion, corporate outing, wedding transportation, pilgrimage, educational tour or group vacation, Tempo Travellers offer higher passenger capacity than standard cars. Instead of coordinating multiple vehicles, your group can travel together and enjoy a more organised road journey. BroomBoom Cabs helps you explore Tempo Traveller options for group outstation travel from {cityName}, depending on vehicle availability, seating capacity and destination requirements. Choose a suitable Traveller category based on your group size and luggage needs to make your next group journey more convenient.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Online Outstation Cab Booking in {cityName}
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Planning a weekend getaway or business trip beyond the city limits becomes effortless with online outstation cab booking in {cityName}. Travelers can choose between flexible one-way outstation cabs for direct drops and customizable round-trip taxi packages for multi-day excursions. A wide fleet of sanitized, air-conditioned hatchbacks, comfortable sedans, and spacious SUVs ensures the right vehicle for solo travelers, families, and corporate groups. Every outstation ride is operated by verified, courteous, and highway-experienced chauffeurs who know major routes and scenic detours inside out. Passengers arriving by flight or train can also book seamless {cityName} Airport to outstation cab transfers without waiting in long taxi queues. Unlike rigid bus or train schedules, a private outstation car rental lets you depart at your preferred hour and take refreshment breaks whenever you wish. Well-maintained vehicles undergo routine safety inspections to guarantee smooth suspension, reliable air conditioning, and ample luggage space on long drives. Booking a cab online takes less than two minutes through our user-friendly mobile apps (BroomBoom Cabs) and responsive web portals with instant booking confirmation. Book your online outstation cab in {cityName} today and enjoy a safe, comfortable, and punctual road trip to your next destination.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Book a Taxi for Outstation Travel from {cityName}
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Booking an outstation taxi should be simple and convenient. BroomBoom Cabs offers an easy online outstation cab booking experience in {cityName}, allowing travellers to plan their journeys according to their destination, pickup location, travel date and vehicle requirements. Whether you need a sedan for a couple, an SUV for your family or a larger vehicle for group travel, you can explore suitable cab options through our online booking platform. Our booking process is designed to save time and make arranging your next outstation journey easier. With BroomBoom Cabs, you can book your outstation taxi in {cityName} for one-way travel, round trips and multiple-destination journeys. Get your travel plans organised from the comfort of your home and enjoy a convenient booking experience.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Doorstep Pickup and Convenient Cab Booking
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Your journey should begin with convenience. BroomBoom Cabs makes outstation travel easier by offering convenient pickup arrangements from your preferred location in {cityName}, subject to booking confirmation and service availability. Whether you need pickup from your home, office, hotel, airport or railway station, you can provide your preferred pickup details while booking your cab. Our outstation cab service in {cityName} is designed to make travel planning easier for families, professionals, tourists and individual travellers. Spend less time arranging transportation and more time enjoying your journey.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              One-Way Outstation Cab Booking from {cityName}
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Not every journey requires a return trip. If you are travelling from {cityName} to another city and do not need the same cab for your return journey, a one-way outstation cab is a convenient option. BroomBoom Cabs provides one-way outstation cab booking options from {cityName} for travellers who want to reach their destination without booking a complete round trip. Whether you are relocating, travelling for work, visiting family or planning a holiday, you can explore one-way taxi options according to your destination and travel schedule. Book your outstation cab from {cityName} for destinations across West Bengal and other serviceable locations. Enjoy the flexibility of planning your journey according to your actual travel requirements.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Round-Trip Outstation Taxi Service
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Planning a holiday or visiting another city for a few days? A round-trip outstation taxi allows you to plan both your onward and return journeys with greater convenience. With BroomBoom Cabs, you can arrange round-trip outstation travel from {cityName} for family vacations, weekend trips, sightseeing tours, business visits and personal travel. Whether your intercity destination from {cityName} or another popular tourist location, you can select your preferred travel dates and explore suitable cab options. Round-trip bookings are particularly useful when you want transportation arrangements for the entire journey without having to search for another vehicle at your destination.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Multi-City and Multiple Destination Travel
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Some journeys involve more than one destination. You may want to visit multiple tourist attractions, attend events in different cities or travel across several locations during a single trip. BroomBoom Cabs helps travellers plan multi-city and multiple-destination road journeys from {cityName} according to their itinerary. Whether you are planning a sightseeing trip across West Bengal, visiting different business locations or organising a family holiday across multiple cities, you can explore cab options that support your travel requirements. Plan your pickup location, destinations, travel dates and preferred vehicle to organise a more convenient road journey. With flexible travel planning, BroomBoom Cabs makes exploring multiple destinations by road easier.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Outstation Cabs for Family and Business Travel
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                Outstation travel is not limited to holidays. People frequently travel from {cityName} for business meetings, corporate visits, family occasions, weddings, educational purposes and personal commitments. BroomBoom Cabs offers outstation cab options suitable for both family and business travel. For family journeys, you can choose spacious vehicles that provide comfortable seating and sufficient luggage space. For business travel, select a suitable vehicle for convenient intercity transportation and professional travel requirements. Whether you are travelling alone, with colleagues or with your entire family, our outstation cab service in {cityName} helps you explore vehicle options based on your passenger count and journey requirements.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
              Popular Outstation Cab Routes from {cityName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mb-6">
              Book in advance an outstation cab in {cityName} and travel your heart
              out. Some of the places near {cityName} to nearby city or places you must visit:
            </p>

            {isKolkataRegion ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {kolkataPlaces.map((place, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-bold text-slate-900 text-base">
                          <Link
                            href={place.href}
                            className="hover:text-amber-600 hover:underline transition-colors"
                          >
                            {place.title}
                          </Link>
                        </h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                          {place.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {place.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : cityData.cityId.toLowerCase() === "delhi" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "Delhi to Agra Cab",
                    tag: "Yamuna Expressway • Taj Mahal",
                    desc: "Book a comfortable one-way or round-trip outstation cab from Delhi to Agra with verified highway chauffeurs and zero return fare.",
                    href: "/taxi-service/delhi-to-agra-cab-fare",
                  },
                  {
                    title: "Delhi to Dhanaulti Cab",
                    tag: "Uttarakhand • Hill Station",
                    desc: "Direct AC Sedans and SUVs from Delhi to Dhanaulti with experienced hill drivers and transparent fixed fares.",
                    href: "/taxi-service/delhi-to-dhanaulti-cab",
                  },
                  {
                    title: "Delhi to Modinagar Cab",
                    tag: "NCR • Express Highway",
                    desc: "Reliable 24x7 outstation cabs from Delhi to Modinagar with doorstep pickup and zero hidden charges.",
                    href: "/taxi-service/delhi-to-modinagar-cab",
                  },
                  {
                    title: "Delhi to Garur Taxi",
                    tag: "Bageshwar • Uttarakhand",
                    desc: "Comfortable outstation cabs from Delhi to Garur (Kumaon Hills) with experienced mountain chauffeurs and transparent fares.",
                    href: "/taxi-service/delhi-to-garur-taxi",
                  },
                ].map((place, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-bold text-slate-900 text-base">{place.title}</h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                          {place.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {place.desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-2">
                      <Link
                        href={place.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700"
                      >
                        <span>Explore Route</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : cityData.cityId.toLowerCase() === "pune" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "Pune to Mahabaleshwar Taxi",
                    tag: "Hill Station • Sahyadri",
                    desc: "Book a comfortable one-way or round-trip outstation cab from Pune to Mahabaleshwar with verified highway chauffeurs and zero return fare.",
                    href: "/taxi-service/pune-to-mahabaleshwar-taxi",
                  },
                  {
                    title: "Pune Airport to Shirdi Taxi",
                    tag: "Sai Baba • Pilgrimage",
                    desc: "Direct AC Sedans, SUVs, and Innova Crysta from Pune Airport & city to Shirdi Sai Baba Temple with transparent fixed fares.",
                    href: "/taxi-service/pune-airport-to-shirdi-taxi-service",
                  },
                ].map((place, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h3 className="font-bold text-slate-900 text-base">{place.title}</h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                          {place.tag}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {place.desc}
                      </p>
                    </div>
                    <div className="pt-4 mt-2">
                      <Link
                        href={place.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700"
                      >
                        <span>Explore Route</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cityData.outstationRoutes.map((route, idx) => {
                  const destSlug = route.destination
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, "-")
                    .replace(/^-|-$/g, "");
                  const routeHref = `/outstation/${cityData.cityId.toLowerCase()}-to-${destSlug}`;
                  return (
                    <div
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-bold text-slate-900 text-base">
                            {cityName} to {route.destination} Cab
                          </h3>
                          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">
                            {route.tag || `${route.distance} • ${route.duration}`}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          Book an outstation cab from {cityName} to {route.destination} with BroomBoom Cabs for a comfortable one-way or round-trip highway journey ({route.distance}, {route.duration}) with zero return fare.
                        </p>
                      </div>
                      <div className="pt-4 mt-2">
                        <Link
                          href={routeHref}
                          className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-amber-700"
                        >
                          <span>Explore Route</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 pt-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Road trip in {cityName}
            </h2>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <p>
                We all love to have an adventurous road trip. Having a long car ride on
                the road journey with no ending of the roads makes us feel fresh and
                refreshes our mind and soul deeply. BroomBoom Cabs provides city cabs,
                local rental cars, and even outstation cabs for our travel enthusiast
                commuters to enjoy the long road trip from {cityName}.
              </p>
              <p>
                You can book in
                advance city cab for a road trip in {cityName} where you can see all the
                local roadside shops of foods, local dishes and clothes. Enjoy your
                shopping by visiting the shopping malls in {cityName} or fancy
                restaurants.
              </p>
              <p>
                This road trip in {cityName} is available at huge discount
                rates for existing customers so that they can enjoy to the fullest. Our
                local drivers are aware about the nook and corner of the {cityName} city
                and help you to cover all the areas of the city by guiding you
                throughout your road trip in {cityName} with BroomBoom Cabs.
              </p>
            </div>
          </div>
        </section>

        {/* HOW TO BOOK OUTSTATION CAB SECTION (ABOVE FAQ) */}
        <section className="relative overflow-hidden bg-gradient-to-br from-white via-amber-50/40 to-slate-50 rounded-3xl border border-amber-200/80 shadow-md p-6 sm:p-10 lg:p-12">
          {/* Decorative Ambient Glow */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-rose-300/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-300/15 blur-3xl" />

          {/* Centered Heading & Intro in Middle of Card */}
          <div className="relative z-10 max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 bg-gradient-to-r from-rose-50 via-amber-100 to-emerald-50 px-4 py-1.5 rounded-full border border-amber-300/80 shadow-sm mb-4">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>Easy 3-Step Procedure</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              How to Book an Outstation Cab in {cityName} with BroomBoom Cabs?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Booking with BroomBoom Cabs is an easy 3-Steps procedure. You can book
              directly from the best outstation cab booking app in {cityName}, BroomBoom
              Cabs, or via the online cab booking website.
            </p>
          </div>

          {/* 3-Step Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Desktop Connecting Line */}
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
                Enter Your Pickup and Destination
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Select your doorstep pickup location in {cityName}, enter your destination
                city, and choose your preferred travel date and pickup time.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative z-10 group bg-white/95 backdrop-blur-sm rounded-2xl border border-amber-100 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-amber-400 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <span className="inline-block bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full mb-4 shadow-sm">
                Step 02
              </span>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/30 mb-5 group-hover:scale-110 transition-transform duration-300">
                <Car className="w-7 h-7 stroke-[2.2]" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-2.5 group-hover:text-amber-600 transition-colors">
                Select Your Vehicle and Trip Type
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Choose between one-way, round-trip, or multi-city travel and pick the ideal
                AC cab—Hatchback, Sedan, SUV, Innova Crysta, or Tempo Traveller.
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
                Check Your Fare and Confirm Booking
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review the transparent per-km fare breakdown with zero hidden charges and
                confirm your outstation cab in {cityName} for instant confirmation.
              </p>
            </div>
          </div>

          {/* Centered CTA Button */}
          <div className="relative z-10 mt-10 text-center">
            <button
              type="button"
              onClick={scrollToHeroSearch}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-7 py-3.5 text-sm font-extrabold text-amber-400 hover:from-amber-400 hover:to-orange-500 hover:text-slate-950 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <span>Book Your {cityName} Outstation Cab Now</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};