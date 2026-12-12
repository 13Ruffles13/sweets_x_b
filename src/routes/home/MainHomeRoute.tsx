import { LoadingIndicator } from "../../components/loading-indicator/loadingIndicator";
import { usePageReady } from "../../hooks/usePageReady";
import { ContactFooter } from "../../pages/contact-footer/ContactFooter";
import { Footer } from "../../pages/footer/Footer";
import { Home } from "../../pages/home/home";
import { PastryShowCase } from "../../pages/pastry-showcase/pastryShowCase";
import { Quotes } from "../../pages/quotes/quotes";
import { SweetOffers } from "../../pages/sweet-offers/SweetOffers";
import { SweetOptions } from "../../pages/sweet-options/SweetOptions";

export function MainHomeRoute() {
  const isReady = usePageReady();

  return (
    <>
      <LoadingIndicator isVisible={!isReady} />

      <div
        className={isReady ? "pageContent" : "pageContentHidden"}
        inert={!isReady}
      >
        <main>
          <Home />
          <Quotes />
          <SweetOptions />
          <SweetOffers />
          <PastryShowCase />
        </main>
        <Footer />
        <ContactFooter />
      </div>
    </>
  );
}
