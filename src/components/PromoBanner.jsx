import { useEffect } from "react";

function PromoBanner({ discountCode }) {
  useEffect(() => {
    console.log("PromoBanner mounted");

    return () => {
      console.log("PromoBanner unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("Discount code changed:", discountCode);
  }, [discountCode]);

  return (
    <section className="promo-banner">
      <h2>Promo Banner</h2>
      <p>
        Current code: <strong>{discountCode || "None"}</strong>
      </p>
    </section>
  );
}

export default PromoBanner;