import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { useApartment } from '../helpers/useApartment';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious } from
'../components/Carousel';
import { Badge } from '../components/Badge';
import { Skeleton } from '../components/Skeleton';
import { InquiryForm } from '../components/InquiryForm';
import {
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Home,
  AlertCircle,
  ArrowLeft } from
"lucide-react";
import styles from "./apartments.$apartmentId.module.css";

const ApartmentDetailPage = () => {
  const { apartmentId } = useParams();
  const id = Number(apartmentId);

  const { data: apartment, isFetching, error } = useApartment(
    { id },
    { enabled: !!id && !isNaN(id) }
  );

  const formatPrice = (price: number | string | null | undefined) => {
    if (price === null || price === undefined) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(Number(price));
  };

  const renderContent = () => {
    if (isFetching) {
      return <ApartmentDetailSkeleton />;
    }

    if (error) {
      return (
        <div className={styles.errorState}>
          <AlertCircle size={48} />
          <h2>Could not load apartment details.</h2>
          <p>{error.message}</p>
        </div>);

    }

    if (!apartment) {
      return (
        <div className={styles.errorState}>
          <AlertCircle size={48} />
          <h2>Apartment not found.</h2>
          <p>The requested apartment does not exist or has been removed.</p>
        </div>);

    }

    const images = Array.isArray(apartment.images) ? apartment.images : [];

    return (
      <>
        <Helmet>
          <title>{`${apartment.title} | Floot`}</title>
          <meta name="description" content={apartment.description || ""} />
        </Helmet>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>{apartment.title}</h1>
            <div className={styles.address}>
              <MapPin size={16} />
              <span>
                {apartment.address}, {apartment.city}, {apartment.state}{" "}
                {apartment.zipCode}
              </span>
            </div>
          </div>
          <div className={styles.headerMeta}>
            <span className={styles.price}>{formatPrice(apartment.price)}</span>
            <Badge
              variant={
              apartment.status === "available" ?
              "success" :
              apartment.status === "pending" ?
              "warning" :
              "secondary"
              }>

              {apartment.status}
            </Badge>
          </div>
        </div>

        <div className={styles.gallery}>
          {images.length > 0 ?
          <Carousel>
              <CarouselContent>
                {images.map((img, index) =>
              <CarouselItem key={index}>
                    <img
                  src={typeof img === 'string' ? img : ''}
                  alt={`View of ${apartment.title} #${index + 1}`}
                  className={styles.galleryImage} />

                  </CarouselItem>
              )}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel> :

          <div className={styles.noImage}>
              <span>No images available</span>
            </div>
          }
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.mainContent}>
            <div className={styles.keyFeatures}>
              <div className={styles.feature}>
                <BedDouble /> {apartment.bedrooms} Beds
              </div>
              <div className={styles.feature}>
                <Bath /> {String(apartment.bathrooms)} Baths
              </div>
              {apartment.squareFeet &&
              <div className={styles.feature}>
                  <Ruler /> {apartment.squareFeet.toLocaleString()} sqft
                </div>
              }
              <div className={styles.feature}>
                <Home /> {apartment.propertyType.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
              </div>
            </div>
            <h2 className={styles.sectionTitle}>Description</h2>
            <p className={styles.description}>
              {apartment.description || "No description provided."}
            </p>
          </div>
          <aside className={styles.sidebar}>
            <InquiryForm apartmentId={apartment.id} />
          </aside>
        </div>
      </>);

  };

  return (
    <div className={styles.pageContainer}>
      <Link to="/apartments" className={styles.backLink}>
        <ArrowLeft size={16} /> Back to Listings
      </Link>
      {renderContent()}
    </div>);

};

const ApartmentDetailSkeleton = () =>
<div>
    <div className={styles.header}>
      <div>
        <Skeleton style={{ height: "2.5rem", width: "400px", marginBottom: "0.5rem" }} />
        <Skeleton style={{ height: "1.25rem", width: "300px" }} />
      </div>
      <div className={styles.headerMeta}>
        <Skeleton style={{ height: "2rem", width: "150px" }} />
        <Skeleton style={{ height: "1.5rem", width: "80px" }} />
      </div>
    </div>
    <Skeleton className={styles.gallery} style={{ height: "500px" }} />
    <div className={styles.detailsGrid}>
      <div className={styles.mainContent}>
        <div className={styles.keyFeatures}>
          <Skeleton style={{ height: "2rem", width: "100px" }} />
          <Skeleton style={{ height: "2rem", width: "100px" }} />
          <Skeleton style={{ height: "2rem", width: "120px" }} />
          <Skeleton style={{ height: "2rem", width: "150px" }} />
        </div>
        <Skeleton style={{ height: "2rem", width: "200px", marginTop: "2rem", marginBottom: "1rem" }} />
        <Skeleton style={{ height: "1rem", width: "100%" }} />
        <Skeleton style={{ height: "1rem", width: "100%", marginTop: "0.5rem" }} />
        <Skeleton style={{ height: "1rem", width: "80%", marginTop: "0.5rem" }} />
      </div>
      <aside className={styles.sidebar}>
        <Skeleton style={{ height: "400px", width: "100%" }} />
      </aside>
    </div>
  </div>;


export default ApartmentDetailPage;