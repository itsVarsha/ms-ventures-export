/*
 * MS Ventures - site configuration
 * ---------------------------------
 * This is the ONE file to edit for contact details.
 * Everything on the website (top bar, footer, contact section, every
 * "Get a Quote / Inquire" button and the floating WhatsApp button)
 * reads its details from here.
 *
 * IMPORTANT: the contact details below are PLACEHOLDERS.
 * Replace them with the real MS Ventures details before sharing the site.
 */
window.MSV_CONFIG = {
  brand: "MS Ventures",
  tagline: "Vehicle Export from Dubai",

  // PLACEHOLDER contact details - replace before going live
  whatsapp: "971500000000",            // WhatsApp number: digits only, country code first, no + or spaces (used in wa.me links)
  whatsappDisplay: "+971 50 000 0000", // how the WhatsApp number is shown on the page
  phone: "+971 4 000 0000",
  email: "info@msventures-example.com",
  address: "Business Bay, Dubai, United Arab Emirates (Placeholder Address)",
  hours: "Monday - Saturday, 9:00 AM - 6:00 PM (GST)",

  // Default WhatsApp messages.
  // generalMessage: used by the hero, header, contact section and floating button.
  generalMessage: "Hello MS Ventures, I would like to enquire about vehicles for export. Please share availability and pricing.",
  // quoteMessage: used by "Get a Quote" buttons that are not tied to one vehicle.
  quoteMessage: "Hello MS Ventures, I would like to get a quote for vehicle export. Please share your current stock and pricing.",

  // Set to false to hide the small "placeholder" notices once real details are added
  showPlaceholderNotice: true
};

/* Build a wa.me link with a URL-encoded message. */
window.MSV_CONFIG.waLink = function (message) {
  var number = String(window.MSV_CONFIG.whatsapp || "").replace(/\D/g, "");
  return "https://wa.me/" + number + "?text=" + encodeURIComponent(message || window.MSV_CONFIG.generalMessage);
};

/* General enquiry link. */
window.MSV_CONFIG.generalWaLink = function () {
  return window.MSV_CONFIG.waLink(window.MSV_CONFIG.generalMessage);
};

/* General "Get a Quote" link. */
window.MSV_CONFIG.quoteWaLink = function () {
  return window.MSV_CONFIG.waLink(window.MSV_CONFIG.quoteMessage);
};

/*
 * Vehicle-specific enquiry link.
 * vehicle: an object from data/inventory.json
 * categoryName: human readable category name (optional)
 * The pre-filled message includes make/model, year, stock ID and category.
 */
window.MSV_CONFIG.vehicleWaLink = function (vehicle, categoryName) {
  if (!vehicle) return window.MSV_CONFIG.quoteWaLink();
  var makeModel = [vehicle.make || vehicle.brand, vehicle.model, vehicle.trim]
    .filter(function (x) { return x && x !== "Various"; }).join(" ");
  var lines = [
    "Hello MS Ventures, I am interested in this vehicle and would like a quote:",
    "",
    "Vehicle: " + (makeModel || vehicle.title || ""),
    "Year: " + vehicle.year,
    "Stock ID: " + (vehicle.stockId || vehicle.id),
    "Category: " + (categoryName || vehicle.category)
  ];
  if (vehicle.steering && vehicle.steering !== "N/A") lines.push("Steering: " + vehicle.steering);
  lines.push("", "Please share price, availability and shipping options to my destination.");
  return window.MSV_CONFIG.waLink(lines.join("\n"));
};
