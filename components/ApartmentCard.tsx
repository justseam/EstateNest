import React from "react";
import { Link } from "react-router-dom";
import type { Selectable } from "kysely";
import type { Apartments } from "../helpers/schema";
import { Badge } from "./Badge";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import styles from "./ApartmentCard.module.css";

interface ApartmentCardProps {
  apartment: Selectable<Apartments>;
}

export const ApartmentCard = ({ apartment }: ApartmentCardProps) => {
  const formatPrice = (price: number | string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(price));
  };

  const firstImage = Array.isArray(apartment.images) && apartment.images.length > 0
    ? apartment.images[0]
    : "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00";

  return (
    <Link to={`/apartments/${apartment.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={String(firstImage)} alt={apartment.title} className={styles.image} />
        <Badge
          className={styles.statusBadge}
          variant={
            apartment.status === "available"
              ? "success"
              : apartment.status === "pending"
              ? "warning"
              : "secondary"
          }
        >
          {apartment.status}
        </Badge>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{apartment.title}</h3>
        <p className={styles.address}>
          <MapPin size={14} />
          {apartment.city}, {apartment.state}
        </p>
        <div className={styles.features}>
          <span>
            <BedDouble size={16} /> {apartment.bedrooms}
          </span>
          <span>
            <Bath size={16} /> {String(apartment.bathrooms)}
          </span>
          {apartment.squareFeet && (
            <span>
              <Ruler size={16} /> {apartment.squareFeet.toLocaleString()} sqft
            </span>
          )}
        </div>
        <div className={styles.price}>{formatPrice(apartment.price)}</div>
      </div>
    </Link>
  );
};