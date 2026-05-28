import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePlaces } from '../hooks/usePlaces';

function addDays(dateString, days) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return date.toISOString().split("T")[0];
}

function todayStr() {
  return new Date().toISOString().split("T")[0];
}

export default function SearchForm() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const autocompleteRef = useRef(null);

  const { places, loading: loadingPlaces } = usePlaces();
  const [locationInput, setLocationInput] = useState("");
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [fromDate, setFromDate] = useState(todayStr());
  const [toDate, setToDate] = useState(addDays(todayStr(), 1));
  const [fromTime, setFromTime] = useState("09:00");
  const [toTime, setToTime] = useState("18:00");
  const [dateError, setDateError] = useState(null);

  const minFromDate = todayStr();
  const minToDate = addDays(fromDate, 1);

  useEffect(() => {
    if (toDate && toDate < minToDate) {
      setToDate(minToDate);
    }
  }, [fromDate, toDate, minToDate]);

  function handleFromDateChange(newValue) {
    const today = todayStr();
    if (newValue && newValue < today) {
      setFromDate(today);
      setToDate(addDays(today, 1));
      setDateError(t("home.errors.pastDate"));
      return;
    }
    setDateError(null);
    setFromDate(newValue || today);
  }

  function handleToDateChange(newValue) {
    const min = addDays(fromDate, 1);
    if (newValue && newValue < min) {
      setToDate(min);
      setDateError(t("home.errors.minReturnDate"));
      return;
    }
    setDateError(null);
    setToDate(newValue || min);
  }

  function validateDates() {
    const today = todayStr();
    if (fromDate < today) {
      setDateError(t("home.errors.pastDate"));
      setFromDate(today);
      setToDate(addDays(today, 1));
      return false;
    }
    if (!toDate || toDate <= fromDate) {
      setDateError(t("home.errors.invalidReturnDate"));
      setToDate(addDays(fromDate, 1));
      return false;
    }
    setDateError(null);
    return true;
  }

  const suggestions = useMemo(() => {
    if (!locationInput.trim()) return places;
    const q = locationInput.trim().toLowerCase();
    return places.filter(
      (p) =>
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.cityName && p.cityName.toLowerCase().includes(q)) ||
        (p.label && p.label.toLowerCase().includes(q))
    );
  }, [places, locationInput]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (autocompleteRef.current && !autocompleteRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateDates()) return;
    const params = new URLSearchParams();
    if (selectedPlace) {
      params.set("pickupLocationId", selectedPlace.id);
      params.set("dropOffLocationId", selectedPlace.id);
      params.set("pickupName", selectedPlace.name);
      params.set("dropOffName", selectedPlace.name);
    }
    params.set("from", fromDate);
    params.set("fromTime", fromTime);
    params.set("to", toDate);
    params.set("toTime", toTime);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="mx-auto max-w-5xl rounded-2xl border border-slate-100 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900 lg:p-8">
      <form
        className="space-y-4 lg:grid lg:grid-cols-12 lg:gap-5 lg:space-y-0"
        onSubmit={handleSubmit}
      >
        {dateError && (
          <div className="col-span-full flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 dark:bg-red-950/30 dark:text-red-300">
            <span className="material-symbols-outlined text-lg">error</span>
            {dateError}
          </div>
        )}
        <div className="lg:col-span-3 relative" ref={autocompleteRef}>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
              location_on
            </span>{" "}
            {t("home.city")}
          </label>
          <input
            type="text"
            value={locationInput}
            onChange={(e) => {
              setLocationInput(e.target.value);
              setShowSuggestions(true);
              if (!e.target.value) setSelectedPlace(null);
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder={loadingPlaces ? t("common.loading") : (t("home.placePlaceholder") || t("home.city"))}
            disabled={loadingPlaces}
            autoComplete="off"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul className="absolute z-10 mt-1 max-h-52 w-full overflow-auto rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-800">
              {suggestions.map((place) => (
                <li key={place.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPlace(place);
                      setLocationInput(place.name);
                      setShowSuggestions(false);
                    }}
                    className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    {place.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-3">
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
              calendar_today
            </span>{" "}
            {t("home.pickupDate")}
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              name="from"
              value={fromDate}
              min={minFromDate}
              onChange={(e) => handleFromDateChange(e.target.value)}
              onBlur={(e) => handleFromDateChange(e.target.value)}
              className={`min-w-0 w-[160px] rounded-xl border px-4 py-3 text-slate-900 outline-none transition-all focus:ring-2 focus:ring-primary dark:text-white ${dateError
                  ? "border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/20"
                  : "border-slate-200 bg-white focus:border-transparent dark:border-slate-700 dark:bg-slate-800"
                }`}
            />
            <select
              name="fromTime"
              value={fromTime}
              onChange={(e) => setFromTime(e.target.value)}
              className="w-[88px] rounded-xl border border-slate-200 bg-white px-2 py-3 text-sm text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {[
                "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
                "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00",
              ].map((tme) => (
                <option key={tme} value={tme}>
                  {tme}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-3">
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            <span className="material-symbols-outlined align-text-bottom text-lg text-primary">
              event
            </span>{" "}
            {t("home.returnDate")}
          </label>
          <div className="flex gap-2">
            <input
              type="date"
              name="to"
              value={toDate}
              min={minToDate}
              onChange={(e) => handleToDateChange(e.target.value)}
              onBlur={(e) => handleToDateChange(e.target.value)}
              className={`min-w-0 w-[160px] rounded-xl border px-4 py-3 text-slate-900 outline-none transition-all focus:ring-2 focus:ring-primary dark:text-white ${dateError
                  ? "border-red-400 bg-red-50 dark:border-red-700 dark:bg-red-950/20"
                  : "border-slate-200 bg-white focus:border-transparent dark:border-slate-700 dark:bg-slate-800"
                }`}
            />
            <select
              name="toTime"
              value={toTime}
              onChange={(e) => setToTime(e.target.value)}
              className="w-[88px] rounded-xl border border-slate-200 bg-white px-2 py-3 text-sm text-slate-900 outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {[
                "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00",
                "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00",
              ].map((tme) => (
                <option key={tme} value={tme}>
                  {tme}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-3 flex items-end">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
          >
            <span className="material-symbols-outlined">search</span>
            <span>{t("home.search")}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
