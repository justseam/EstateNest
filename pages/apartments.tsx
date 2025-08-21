import React, { useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import { useApartments } from "../helpers/useApartments";
import { useDebounce } from "../helpers/useDebounce";
import { ApartmentCard } from "../components/ApartmentCard";
import { ApartmentCardSkeleton } from "../components/ApartmentCardSkeleton";
import { CreateApartmentSheet } from "../components/CreateApartmentSheet";
import { Input } from "../components/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/Select";
import {
  ListingStatusArrayValues,
  PropertyTypeArrayValues,
} from "../helpers/schema";
import { Search, AlertCircle } from "lucide-react";
import styles from "./apartments.module.css";

const ApartmentsPage = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<string>("");
  const [propertyType, setPropertyType] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const debouncedSearch = useDebounce(search, 300);
  const debouncedMinPrice = useDebounce(minPrice, 500);
  const debouncedMaxPrice = useDebounce(maxPrice, 500);

  const filters = useMemo(() => {
    const f: any = {};
    if (debouncedSearch) f.search = debouncedSearch;
    if (status) f.status = status;
    if (propertyType) f.propertyType = propertyType;
    if (debouncedMinPrice) f.minPrice = Number(debouncedMinPrice);
    if (debouncedMaxPrice) f.maxPrice = Number(debouncedMaxPrice);
    return f;
  }, [debouncedSearch, status, propertyType, debouncedMinPrice, debouncedMaxPrice]);

  const { data, isFetching, error } = useApartments(filters);

  return (
    <>
      <Helmet>
        <title>Apartment Listings | Floot</title>
        <meta
          name="description"
          content="Browse, search, and filter through all available apartment listings."
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Apartment Listings</h1>
            <p className={styles.subtitle}>
              Find your next property or manage your existing portfolio.
            </p>
          </div>
          <CreateApartmentSheet />
        </header>

        <div className={styles.filters}>
          <div className={styles.searchWrapper}>
            <Search className={styles.searchIcon} size={20} />
            <Input
              type="search"
              placeholder="Search by title, address, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.selectFilters}>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className={styles.filterSelect}>
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__empty">All Statuses</SelectItem>
                {ListingStatusArrayValues.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className={styles.filterSelect}>
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__empty">All Types</SelectItem>
                {PropertyTypeArrayValues.map((pt) => (
                  <SelectItem key={pt} value={pt}>
                    {pt.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className={styles.priceFilters}>
            <Input
              type="number"
              placeholder="Min Price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className={styles.priceInput}
            />
            <span className={styles.priceSeparator}>-</span>
            <Input
              type="number"
              placeholder="Max Price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className={styles.priceInput}
            />
          </div>
        </div>

        <main className={styles.content}>
          {isFetching ? (
            <div className={styles.grid}>
              {Array.from({ length: 6 }).map((_, i) => (
                <ApartmentCardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className={styles.errorState}>
              <AlertCircle size={48} />
              <h2>Failed to load listings</h2>
              <p>{error.message}</p>
            </div>
          ) : data?.apartments.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No listings found</h2>
              <p>Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {data?.apartments.map((apartment) => (
                <ApartmentCard key={apartment.id} apartment={apartment} />
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
};

export default ApartmentsPage;