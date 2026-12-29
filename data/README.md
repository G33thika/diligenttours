# Editing prices (no website code changes needed)

All pricing lives in two files in this folder:

- **`hotel-rates.js`** — hotel list, hotel categories, and rates (including seasonal rates) plus `DT_CITY_GROUPS` for matching nearby areas.
- **`travel-rates.js`** — vehicle day rates (`DT_TRAVEL_RATES`) and pricing settings (`DT_PRICING_SETTINGS`: hotel markup `0.10`, final margin `0.25`, meal multipliers).

Reload the website after editing either file (hard refresh if cached).

## Change a transport rate
In `travel-rates.js`, edit the number next to the vehicle name:

```js
const DT_TRAVEL_RATES = {
  "Car": 55,
  "SUV": 75,
  "Van": 75,
  "Mini Bus": 95
};
```

## Change the margin or hotel markup
In `travel-rates.js` → `DT_PRICING_SETTINGS`:
- `hotelMarkup: 0.10` = +10% on every hotel nightly rate.
- `margin: 0.25` = +25% margin on the combined hotel + transport total (the only figure shown to customers).

## Add a hotel
Append an object to `DT_HOTEL_RATES` in `hotel-rates.js`:

```js
  {
    "hotel": "Heritance Kandalama",
    "city": "Dambulla",
    "tier": 5,
    "bb": 180
  }
```

- `city` should be a city name used in `DT_CITY_GROUPS` (add a new city group there if it is a new area).
- `tier` is `3`, `4`, or `5`.
- `bb` is the USD per-room-per-night Bed & Breakfast rate. Half Board (HB) and Full Board (FB) are derived automatically (`1.15×` and `1.30×` by default). To set them explicitly, add `"hb": 210, "fb": 240`.

To add a **seasonal** rate instead, add a `seasons` array of date ranges (inclusive ISO dates). When the stay's check-in date falls inside a range, that season's `bb`/`hb`/`fb` is used:

```js
  {
    "hotel": "Club Palm Bay",
    "city": "Marawila",
    "tier": 3,
    "seasons": [
      { "from": "2026-11-01", "to": "2027-04-30", "bb": 145, "hb": 160, "fb": 180 },
      { "from": "2027-05-01", "to": "2027-10-31", "bb": 120, "hb": 135, "fb": 155 }
    ]
  }
```

A hotel with only `seasons` and no top-level `bb` applies only on those dates; outside them it is treated as on request. Add `"bb"` at the top level as well if it should also apply year-round.

## Notes
- Rates are USD per room per night (hotels) and USD per day (transport).
- The planner shows one total after markup, transport, and margin — hotel rates, transport rates and the margin are never displayed individually on the site.
- Estimates use stored rates, not live hotel availability; final prices are confirmed on WhatsApp enquiry.
