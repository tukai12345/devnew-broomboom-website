import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  TOP_10_CITIES_SERVICES,
  getCityServiceData,
  getServiceMeta,
} from "@/data/cityServicesData";
import { CityServiceClientPage } from "@/app/services/[service]/[city]/CityServiceClientPage";
import { OutstationCityClientSections } from "./OutstationCityClientSections";

export const EXTRA_OUTSTATION_CITIES = [
  "kochi",
  "chandigarh",
  "ahmedabad",
  "kolkata1",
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
  const extraCities = EXTRA_OUTSTATION_CITIES.map((city) => ({
    city,
  }));
  return [...topCities, ...extraCities];
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const resolved = await props.params;
  const cityData = getCityServiceData(resolved.city);
  const serviceMeta = getServiceMeta("outstation");

  if (!cityData || !serviceMeta) {
    return {
      title: "Outstation Cabs | BroomBoom Cabs",
    };
  }

  const cleanCity = resolved.city.toLowerCase();

  return {
    title: `Outstation Cabs in ${cityData.cityName} | Book One Way & Round Trip Taxi – BroomBoom`,
    description: `Book outstation cabs in ${cityData.cityName} with BroomBoom. Compare sedan, SUV and Innova options for one-way and round-trip travel. Get your cab fare and book online`,
keywords: `outstation cabs ${cityData.cityName.toLowerCase()}, outstation cab booking ${cityData.cityName.toLowerCase()}, outstation taxi service ${cityData.cityName.toLowerCase()}, outstation cab service ${cityData.cityName.toLowerCase()}, outstation taxi ${cityData.cityName.toLowerCase()}, book taxi for outstation ${cityData.cityName.toLowerCase()}, online outstation cab booking ${cityData.cityName.toLowerCase()}, book a outstation cab ${cityData.cityName.toLowerCase()}, intercity cab ${cityData.cityName.toLowerCase()}, intercity cab from ${cityData.cityName.toLowerCase()}`,
    alternates: {
      canonical: `https://www.broomboomcabs.com/outstation-cabs/${cleanCity}`,
    },
    openGraph: {
      title: `Outstation Cabs in ${cityData.cityName} | Book One Way & Round Trip Taxi – BroomBoom`,
      description: `Book outstation cabs in ${cityData.cityName} with BroomBoom. Compare sedan, SUV and Innova options for one-way and round-trip travel. Get your cab fare and book online`,
      url: `https://www.broomboomcabs.com/outstation-cabs/${cleanCity}`,
      siteName: "BroomBoom Cabs",
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Outstation Cabs in ${cityData.cityName} | Book One Way & Round Trip Taxi – BroomBoom`,
      description: `Book outstation cabs in ${cityData.cityName} with BroomBoom. Compare sedan, SUV and Innova options for one-way and round-trip travel. Get your cab fare and book online`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function OutstationCityPage(props: PageProps) {
  const resolved = await props.params;
  const cityData = getCityServiceData(resolved.city);
  const serviceMeta = getServiceMeta("outstation");

  if (!cityData || !serviceMeta) {
    notFound();
  }

  return (
    <CityServiceClientPage
      cityData={cityData}
      serviceMeta={serviceMeta}
      showServiceContentSection={false}
    >
      <OutstationCityClientSections cityData={cityData} />
    </CityServiceClientPage>
  );
}
