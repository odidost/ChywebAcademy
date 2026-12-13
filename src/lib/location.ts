export const CHYWEB_LOCATION = {
  streetAddress:
    "1 Molat Plaza, Gbetu New Road, Opposite Xtra Fuel, Awoyaya, Ibeju-Lekki",
  shortAddress: "1 Molat Plaza, Gbetu New Rd, Awoyaya, Ibeju-Lekki, Lagos",
  fullAddress:
    "1 Molat Plaza, Gbetu New Road, Opposite Xtra Fuel, Awoyaya, Ibeju-Lekki, Lagos",
  landmark: "Opposite Xtra Fuel, Gbetu New Road · Off Lekki–Epe Expressway",
  city: "Lagos",
  region: "LA",
  country: "NG",
  phoneDisplay: "0906 762 3555",
  phoneIntl: "+2349067623555",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1+Molat+Plaza+Gbetu+New+Road+Opposite+Xtra+Fuel+Awoyaya+Ibeju+Lekki+Lagos",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=1%20Molat%20Plaza%2C%20Gbetu%20New%20Road%2C%20Opposite%20Xtra%20Fuel%2C%20Awoyaya%2C%20Ibeju-Lekki%2C%20Lagos&t=&z=15&ie=UTF8&iwloc=&output=embed",
  visitWhatsAppUrl: `https://wa.me/2349067623555?text=${encodeURIComponent(
    "Hello ChyWeb Digital, I would like to schedule an office visit / physical campus tour at 1 Molat Plaza, Gbetu New Road (Opposite Xtra Fuel), Awoyaya, Ibeju-Lekki, Lagos."
  )}`,
} as const;

export const POSTAL_ADDRESS_SCHEMA = {
  "@type": "PostalAddress",
  streetAddress: CHYWEB_LOCATION.streetAddress,
  addressLocality: CHYWEB_LOCATION.city,
  addressRegion: CHYWEB_LOCATION.region,
  addressCountry: CHYWEB_LOCATION.country,
};
