
import React from "react";

const SoftwareSchema = ({
  name,
  description,
  url,
  applicationCategory = "BusinessApplication",
  operatingSystem = "Web",
}) => {
  if (!name || !description || !url) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory,
    operatingSystem,
    publisher: {
      "@type": "Organization",
      "@id": "https://www.codetrios.com/#organization",
      name: "CodeTrios",
      url: "https://www.codetrios.com/",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
};

export default SoftwareSchema;
