import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  TOP_10_CITIES_SERVICES,
  getCityServiceData,
  getServiceMeta,
} from "@/data/cityServicesData";
import { CityServiceClientPage } from "@/app/services/[service]/[city]/CityServiceClientPage";
import { AirportCityClientSections } from "./AirportCityClientSections";

export const EXTRA_AIRPORT_CITIES = [
  "kochi",
  "chandigarh",
  "ahmedabad",
  "bareilly",
  "ernakulam",
  "sabarimala",
  "jamnagar",
  "jamshedpur",
  "amritsar",
  "visakhapatnam",
  "gwalior",
  "ambala",
  "ranikhet",
  "belgaum",
  "madurai",
];

type PageProps = {
  params: Promise<{
    city: string;
  }> | {
    city: string;
  };
};

export async function generateStaticParams() {
  const topCities = TOP_10_CITIES_SERVICES.map((c) => ({
    city: c.cityId,
  }));
  const extraCities = EXTRA_AIRPORT_CITIES.map((city) => ({
    city,
  }));
  return [...topCities, ...extraCities];
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const resolved = await props.params;
  const cityData = getCityServiceData(resolved.city);
  const serviceMeta = getServiceMeta("airport");

  if (!cityData || !serviceMeta) {
    return {
      title: "Airport Transfers | BroomBoom Cabs",
    };
  }

  return {
    title: `${cityData.cityName} Airport Taxi | Airport Cab Booking – BroomBoom `,
    description: `Book a ${cityData.cityName} airport taxi with BroomBoom Cabs. Get reliable airport pickup and drop at ${cityData.airportCode}, flight tracking, 45-minute free waiting and transparent fares. Book online 24/7.`,
    keywords: ` ${cityData.cityName.toLowerCase()} airport taxi, airport taxi service in ${cityData.cityName.toLowerCase()}, ${cityData.cityName.toLowerCase()} airport cab booking, ${cityData.cityName.toLowerCase()} airport pickup and drop, ${cityData.airportCode.toLowerCase()} airport cab service, ${cityData.airportName.toLowerCase()} airport taxi, book airport taxi ${cityData.cityName.toLowerCase()}, online airport cab booking ${cityData.cityName.toLowerCase()}, airport cab fare ${cityData.cityName.toLowerCase()},24 hours airport taxi ${cityData.cityName.toLowerCase()},  airport taxi ${cityData.cityName.toLowerCase()}, ${cityData.cityName.toLowerCase()} airport to hotel taxi`,
    alternates: {
      canonical: `https://www.broomboomcabs.com/airport-cabs/${cityData.cityId}`,
    },
    openGraph: {
      title: `${cityData.cityName} Airport Taxi | Airport Cab Booking – BroomBoom`,
      description: `Book a ${cityData.cityName} airport taxi with BroomBoom Cabs. Get reliable airport pickup and drop at ${cityData.airportCode}, flight tracking, 45-minute free waiting and transparent fares. Book online 24/7.`,
      url: `https://www.broomboomcabs.com/airport-cabs/${cityData.cityId}`,
      siteName: "BroomBoom Cabs",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${cityData.cityName} Airport Taxi | Airport Cab Booking – BroomBoom`,
      description: `Book a ${cityData.cityName} airport taxi with BroomBoom Cabs. Get reliable airport pickup and drop at ${cityData.airportCode}, flight tracking, 45-minute free waiting and transparent fares. Book online 24/7.`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function AirportCityPage(props: PageProps) {
  const resolved = await props.params;
  const cityData = getCityServiceData(resolved.city);
  const serviceMeta = getServiceMeta("airport");

  if (!cityData || !serviceMeta) {
    notFound();
  }

  return (
    <CityServiceClientPage
      cityData={cityData}
      serviceMeta={serviceMeta}
      showServiceContentSection={false}
    >
      <AirportCityClientSections cityData={cityData} />
    </CityServiceClientPage>
  );
}

