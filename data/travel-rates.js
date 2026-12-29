/* ==========================================================================
   DILIGENT TOURS — TRAVEL RATES & PRICING SETTINGS (EDIT THIS FILE ONLY)
   --------------------------------------------------------------------------
   Change a vehicle's USD per-day rate in DT_TRAVEL_RATES, or change the
   hotel markup / final margin / meal multipliers in DT_PRICING_SETTINGS.
   No changes are needed in script.js or index.html.

   DT_TRAVEL_RATES keys must match the "Vehicle Option" values in index.html
   (#planVehicle): Car, SUV, Van, Mini Bus.
   ========================================================================== */

const DT_TRAVEL_RATES = {
  "Car": 55,
  "SUV": 75,
  "Van": 75,
  "Mini Bus": 95
};

const DT_PRICING_SETTINGS = {
  hotelMarkup: 0.10,        // +10% added to every hotel rate
  margin: 0.25,             // +25% margin on the package total (hotels + transport)
  mealMultipliers: {        // used when a hotel has no explicit HB / FB rate
    BB: 1,
    HB: 1.15,
    FB: 1.30
  },
  roomsPerTwoAdults: 2,     // 2 adults per room; children share parents' room
  defaultVehicleRate: 75    // fallback if a selected vehicle has no rate listed
};
