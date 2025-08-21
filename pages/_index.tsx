import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Button } from "../components/Button";
import { ArrowRight, Building, Search, Handshake } from "lucide-react";
import styles from "./_index.module.css";

const IndexPage = () => {
  return (
    <>
      <Helmet>
        <title>Floot | Premium Apartment Sales</title>
        <meta
          name="description"
          content="The leading platform for managing and selling premium apartment listings. Streamline your sales process from listing to closing."
        />
      </Helmet>
      <div className={styles.pageContainer}>
        <header className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              The Future of Apartment Sales is Here.
            </h1>
            <p className={styles.heroSubtitle}>
              Floot provides a seamless, powerful platform to manage your entire
              real estate portfolio, from listing to sold.
            </p>
            <div className={styles.heroActions}>
              <Button asChild size="lg">
                <Link to="/apartments">
                  View Listings <ArrowRight size={20} />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link to="/#features">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className={styles.heroImageContainer}>
            <img
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
              alt="Modern apartment interior"
              className={styles.heroImage}
            />
          </div>
        </header>

        <section id="features" className={styles.features}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Why Choose Floot?</h2>
            <p className={styles.sectionSubtitle}>
              Everything you need to accelerate your sales cycle and close more
              deals.
            </p>
          </div>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Building size={24} />
              </div>
              <h3 className={styles.featureTitle}>Centralized Listings</h3>
              <p className={styles.featureDescription}>
                Manage all your properties from a single, intuitive dashboard.
                Add, update, and track listings with ease.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Search size={24} />
              </div>
              <h3 className={styles.featureTitle}>Powerful Search</h3>
              <p className={styles.featureDescription}>
                Instantly find the perfect property with advanced filtering and
                search capabilities.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Handshake size={24} />
              </div>
              <h3 className={styles.featureTitle}>Streamlined Inquiries</h3>
              <p className={styles.featureDescription}>
                Capture and manage leads effectively with our integrated
                inquiry system, ensuring no opportunity is missed.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default IndexPage;