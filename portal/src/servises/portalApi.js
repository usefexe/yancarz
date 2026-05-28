import { apiUrl } from "../config/api";
const BASE_URL = apiUrl("/api");

export async function fetchCitiesApi() {
  const res = await fetch(`${BASE_URL}/shared/City`);

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch cities");
  }

  return res.json();
}

export async function createResearchRequest(payload) {
  const res = await fetch(`${BASE_URL}/portal/ResearchRequest`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to create research request");
  }

  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function fetchResearchCars(filters = {}) {
  const params = new URLSearchParams();

  if (Array.isArray(filters.agencyIds)) {
    filters.agencyIds.forEach((id) => {
      params.append("AgencyIds", id);
    });
  }

  if (filters.page) {
    params.set("Page", String(filters.page));
  }

  if (filters.pageSize) {
    params.set("PageSize", String(filters.pageSize));
  }

  const res = await fetch(
    apiUrl(`/api/portal/ResearchRequest/cars?${params.toString()}`)
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch cars");
  }

  return res.json();
}

function getFuelLabel(fuelType) {
  switch (fuelType) {
    case 1:
      return "Diesel";
    case 2:
      return "Hybride";
    case 3:
      return "Électrique";
    case 0:
    default:
      return "Essence";
  }
}

export function mapApiCarToUi(car) {
  if (!car) return null;
  const displayName = [
    car.markName,
    car.modelName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  return {
    id: car.id,
    name: displayName || "Véhicule",
    img: car.imageUrl || null,
    agency: car.agencyName || "Agence",
    rating: 4.5,
    seats: car.seats ?? 5,
    gearbox: "Manuelle",
    fuel: getFuelLabel(car.fuelType),
    pricePerDay: car.pricePerDay ?? 0,
    year: car.year,
    modelId: car.modelId,
    agencyId: car.agencyId,
  };
}

export async function fetchCarById(id) {
  if (!id) return null;
  const res = await fetch(apiUrl(`/api/portal/Car/${id}`), {
    headers: { accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch car: ${res.status}`);
  }
  const data = await res.json();
  return mapApiCarToUi(data);
}