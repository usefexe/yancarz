export function getFuelTypeLabel(fuelType) {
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

export function computeRentalDays(from, to) {
  if (!from || !to) return 1;
  const start = new Date(from);
  const end = new Date(to);
  const diffMs = end.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return Math.max(diffDays, 1);
}

export function mapApiCarToCard(car, rentalDays) {
  const pricePerDay = typeof car.pricePerDay === "number" ? car.pricePerDay : 0;
  const total = pricePerDay * rentalDays;

  return {
    id: car.id ?? `${car.agencyId || "car"}-${car.modelId || "unknown"}`,
    category: car.year ? String(car.year) : "STANDARD",
    fuel: getFuelTypeLabel(car.fuelType),
    name: (car.modelName && car.modelName.trim()) || `Véhicule ${car.year || ""}`.trim() || "Véhicule",
    agency: (car.agencyName && car.agencyName.trim()) || "Agence",
    agencyLogo:
      car.agencyLogo ||
      "https://placehold.co/32x32/64748b/ffffff/png?text=A",
    rating: typeof car.rating === "number" ? car.rating : 4.5,
    reviews: typeof car.reviews === "number" ? car.reviews : 0,
    pricePerDay,
    total,
    promo: null,
    image: car.imageUrl || "/placeholder-car.jpg",
    specs: [
      car.seats
        ? { icon: "group", label: String(car.seats) }
        : null,
      { icon: "settings", label: "Manu." },
      { icon: "luggage", label: "2" },
    ].filter(Boolean),
  };
}

export function mapUiCarToCard(uiCar, rentalDays) {
  const pricePerDay =
    typeof uiCar?.pricePerDay === "number" ? uiCar.pricePerDay : 0;
  const total = pricePerDay * rentalDays;

  return {
    id: uiCar.id,
    category: uiCar.year ? String(uiCar.year) : "STANDARD",
    fuel: uiCar.fuel || "Essence",
    name: uiCar.name || "Véhicule",
    agency: uiCar.agency || "Agence",
    agencyLogo:
      "https://placehold.co/32x32/64748b/ffffff/png?text=A",
    rating: typeof uiCar.rating === "number" ? uiCar.rating : 4.5,
    reviews: typeof uiCar.reviews === "number" ? uiCar.reviews : 0,
    pricePerDay,
    total,
    promo: null,
    image: uiCar.img || "/placeholder-car.jpg",
    specs: [
      uiCar.seats ? { icon: "group", label: String(uiCar.seats) } : null,
      { icon: "settings", label: uiCar.gearbox === "Auto" ? "Auto." : "Manu." },
      { icon: "luggage", label: "2" },
    ].filter(Boolean),
  };
}
