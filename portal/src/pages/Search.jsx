import { useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { apiUrl } from "../config/api";
import { fetchCarById } from "../servises/portalApi";
import { computeRentalDays, mapApiCarToCard, mapUiCarToCard } from "../utils/carUtils";
import CarCard from "../components/CarCard";
import FilterSidebar from "../components/FilterSidebar";
import SortHeader from "../components/SortHeader";

const REQUIRED_PARAM_MAP = {
  from: "DepartureDate",
  to: "ReturnDate",
  pickupLocationId: "PickupLocationId",
  dropOffLocationId: "DropOffLocationId",
};

const OPTIONAL_FILTER_KEYS = [
  "AgencyIds",
  "ModelIds",
  "TypeModels",
  "FuelType",
  "MinPricePerDay",
  "MaxPricePerDay",
  "NbrSeats",
  "MinYear",
  "MaxYear",
  "Page",
  "PageSize",
];

function buildSearchRequestParams(searchParams) {
  const params = new URLSearchParams();
  const missingRequired = [];

  Object.entries(REQUIRED_PARAM_MAP).forEach(([urlKey, apiKey]) => {
    const value = searchParams.get(urlKey);
    if (value) {
      params.set(apiKey, value);
    } else {
      missingRequired.push(urlKey);
    }
  });

  if (missingRequired.length > 0) {
    return { queryString: "", missingRequired };
  }

  OPTIONAL_FILTER_KEYS.forEach((key) => {
    const values = searchParams.getAll(key);
    if (!values || values.length === 0) return;

    if (values.length === 1) {
      if (values[0] !== null && values[0] !== "") {
        params.set(key, values[0]);
      }
    } else {
      values.forEach((v) => {
        if (v !== null && v !== "") {
          params.append(key, v);
        }
      });
    }
  });

  return { queryString: params.toString(), missingRequired: [] };
}

function formatDateRange(from, to) {
  if (!from || !to) return "Du — au —";
  const [yf, mf, df] = from.split("-");
  const [yt, mt, dt] = to.split("-");
  return `Du ${df}/${mf}/${yf} au ${dt}/${mt}/${yt}`;
}

export default function Search() {
  const { t } = useTranslation();
  const [sp, setSearchParams] = useSearchParams();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalCount, setTotalCount] = useState(0);
  const [sortBy, setSortBy] = useState("relevance");

  const city = sp.get("pickupName");
  const from = sp.get("from") || "2026-03-12";
  const to = sp.get("to") || "2026-03-15";
  const fromTime = sp.get("fromTime") || "09:00";
  const toTime = sp.get("toTime") || "18:00";

  const minPrice = sp.get("MinPricePerDay") || "";
  const maxPrice = sp.get("MaxPricePerDay") || "";
  const fuelType = sp.get("FuelType") || "";
  const seats = sp.get("NbrSeats") || "";
  const minYear = sp.get("MinYear") || "";
  const maxYear = sp.get("MaxYear") || "";

  const dateRangeLabel = formatDateRange(from, to);

  const displayCars = useMemo(() => {
    const list = [...cars];
    switch (sortBy) {
      case "price-low":
        list.sort((a, b) => (a.pricePerDay ?? 0) - (b.pricePerDay ?? 0));
        break;
      case "price-high":
        list.sort((a, b) => (b.pricePerDay ?? 0) - (a.pricePerDay ?? 0));
        break;
      case "rating":
        list.sort(
          (a, b) =>
            (b.rating ?? 0) - (a.rating ?? 0) ||
            (b.reviews ?? 0) - (a.reviews ?? 0)
        );
        break;
      case "popularity":
        list.sort((a, b) => (b.reviews ?? 0) - (a.reviews ?? 0));
        break;
      case "relevance":
      default:
        break;
    }
    return list;
  }, [cars, sortBy]);

  function updateFilter(key, value) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === undefined || value === null || value === "") {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
      next.delete("Page");
      return next;
    });
  }

  useEffect(() => {
    const { queryString, missingRequired } = buildSearchRequestParams(sp);

    if (missingRequired.length > 0) {
      setCars([]);
      setTotalCount(0);
      setError("Missing required search parameters.");
      return;
    }

    let cancelled = false;

    async function fetchCars() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          apiUrl(`/api/portal/ResearchRequest?${queryString}`),
          { headers: { accept: "*/*" } }
        );

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }

        const data = await res.json();
        let items = [];
        if (Array.isArray(data?.items) && data.items.length > 0) {
          items = data.items;
        } else if (Array.isArray(data?.cars)) {
          items = data.cars;
        }
        const rentalDays = computeRentalDays(from, to);

        const mappedCars = await Promise.all(
          items.map(async (item) => {
            try {
              const fullCar = await fetchCarById(item.id);
              if (fullCar) return mapUiCarToCard(fullCar, rentalDays);
            } catch (e) {
              // fallback
            }
            return mapApiCarToCard(item, rentalDays);
          })
        );

        if (cancelled) return;
        setCars(mappedCars);
        setTotalCount(
          typeof data.totalCount === "number"
            ? data.totalCount
            : mappedCars.length
        );
      } catch (err) {
        console.error("Error fetching cars:", err);
        setError("Une erreur est survenue lors du chargement des véhicules.");
        if (!cancelled) {
          setCars([]);
          setTotalCount(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchCars();
    return () => { cancelled = true; };
  }, [sp, from, to]);

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-8 sm:px-6 lg:px-8">
      <FilterSidebar
        totalCount={totalCount}
        minPrice={minPrice}
        maxPrice={maxPrice}
        fuelType={fuelType}
        seats={seats}
        minYear={minYear}
        maxYear={maxYear}
        updateFilter={updateFilter}
      />

      <section className="flex-1">
        <SortHeader
          city={city}
          totalCount={totalCount}
          dateRangeLabel={dateRangeLabel}
          fromTime={fromTime}
          toTime={toTime}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {loading && (
          <div className="flex flex-col items-center justify-center gap-3 py-8 text-slate-500">
            <span className="material-symbols-outlined animate-spin text-3xl text-primary">
              progress_activity
            </span>
            <p className="text-sm">
              {t("common.loading") || "Chargement des véhicules..."}
            </p>
          </div>
        )}
        {!loading && error && (
          <p className="text-sm text-red-500">{error}</p>
        )}
        {!loading && !error && displayCars.length === 0 && (
          <p className="text-sm text-slate-500">
            Aucun véhicule trouvé pour ces critères.
          </p>
        )}
        {!loading && !error && displayCars.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {displayCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                city={city}
                from={from}
                to={to}
                fromTime={fromTime}
                toTime={toTime}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}