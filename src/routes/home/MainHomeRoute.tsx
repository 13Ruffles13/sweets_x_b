import { ContactFooter } from "../../pages/contact-footer/ContactFooter";
import { Footer } from "../../pages/footer/Footer";
import { Home } from "../../pages/home/home";
import { PastryShowCase } from "../../pages/pastry-showcase/pastryShowCase";
import { Quotes } from "../../pages/quotes/quotes";
import { SweetOffers } from "../../pages/sweet-offers/SweetOffers";
import { SweetOptions } from "../../pages/sweet-options/SweetOptions";

export function MainHomeRoute() {
  return (
    <>
      <main>
        <Home />
        <Quotes />
        <SweetOptions />
        <SweetOffers />
        <PastryShowCase />
      </main>
      <Footer />
      <ContactFooter />
    </>
  );
}
