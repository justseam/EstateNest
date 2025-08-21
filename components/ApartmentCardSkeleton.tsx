import { Skeleton } from "./Skeleton";
import styles from "./ApartmentCardSkeleton.module.css";

export const ApartmentCardSkeleton = () => {
  return (
    <div className={styles.card}>
      <Skeleton className={styles.image} />
      <div className={styles.content}>
        <Skeleton style={{ height: "1.25rem", width: "80%", marginBottom: "0.5rem" }} />
        <Skeleton style={{ height: "1rem", width: "50%", marginBottom: "1rem" }} />
        <div className={styles.features}>
          <Skeleton style={{ height: "1rem", width: "40px" }} />
          <Skeleton style={{ height: "1rem", width: "40px" }} />
          <Skeleton style={{ height: "1rem", width: "60px" }} />
        </div>
        <Skeleton style={{ height: "1.5rem", width: "40%", marginTop: "auto" }} />
      </div>
    </div>
  );
};