'use client';

import ComingSoonBanner from '@/components/ComingSoonBanner/ComingSoonBanner';
import Nav from '@/components/Nav/Nav';
import Hero from '@/components/Hero/Hero';
import Ticker from '@/components/Ticker/Ticker';
import VideoStrip from '@/components/VideoStrip/VideoStrip';
import NewArrivals from '@/components/NewArrivals/NewArrivals';
import NewsletterFeatures from '@/components/NewsletterFeatures/NewsletterFeatures';
import PopularPicks from '@/components/PopularPicks/PopularPicks';
import Footer from '@/components/Footer/Footer';
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.homeWrapper}>
      <ComingSoonBanner />
      {/* Watermark layer — fixed behind all content */}
      <div className={styles.watermarkLayer} aria-hidden="true">
        <img src="/images/logo3 - footer.png" alt="" className={`${styles.wm} ${styles.wm1}`} />
        <img src="/images/logo3 - footer.png" alt="" className={`${styles.wm} ${styles.wm2}`} />
        <img src="/images/logo3 - footer.png" alt="" className={`${styles.wm} ${styles.wm3}`} />
        <img src="/images/logo3 - footer.png" alt="" className={`${styles.wm} ${styles.wm4}`} />
        <img src="/images/logo3 - footer.png" alt="" className={`${styles.wm} ${styles.wm5}`} />
      </div>

      <Nav />
      <main>
        <Hero />
        <Ticker
          text="ACTIVEWEAR THAT MOVES WITH YOU · POWERING EVERY MOTION"
          bg="transparent"
          color="var(--navy)"
          accentColor="var(--red)"
        />
        <NewArrivals />
        <VideoStrip />
        <PopularPicks />
        <NewsletterFeatures />
      </main>
      <Footer />
    </div>
  );
}
