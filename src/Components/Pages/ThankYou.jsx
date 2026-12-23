import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SeoData from "../SEO/Seo.json";
import SchemaGraph from "../SEO/Schema/SchemaGraph.jsx";
//Icon

//Components

const ThankyouPage = () => {
  const seo = SeoData["thank-you"];

  useEffect(() => {
    // Prevent duplicate conversion tracking on refresh
    const conversionTracked = sessionStorage.getItem(
      "contact_conversion_tracked",
    );

    if (!conversionTracked && window.gtag) {
      window.gtag("event", "conversion", {
        send_to: "AW-18425023725",
        value: 1.0,
        currency: "INR",
      });

      sessionStorage.setItem("contact_conversion_tracked", "true");
    }
  }, []);

  return (
    <>
    <Helmet>
        <title>{seo.title}</title>
        <meta
          name="description"
          content={seo.description}
        />
        <meta name="robots" content="noindex, follow"/>
        <link rel="canonical" href={seo.canonical}/>
      </Helmet>
      <SchemaGraph
        pageName={seo.title}
        pageUrl={seo.canonical}
      />
      <div>
        <div className="thanksPage">
          <h1>Thank You for your interest!</h1>
          <p>
            We have received your information and someone from our team will be
            in touch with you shortly.
          </p>
          <Link to="/">Back to home</Link>
        </div>
      </div>
    </>
  );
};

export default ThankyouPage;
