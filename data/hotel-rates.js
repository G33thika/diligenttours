/* ==========================================================================
   DILIGENT TOURS — HOTEL RATES (EDIT THIS FILE ONLY)
   --------------------------------------------------------------------------
   To add a hotel: append one object to DT_HOTEL_RATES below.
   To change a rate: edit its "bb" value (or the "bb"/"hb"/"fb" values inside
   a "seasons" entry). No changes are needed in script.js or index.html.

   Fields:
     hotel   : Hotel name shown to customers
     city    : Source city (see DT_CITY_GROUPS below for nearby-area matching)
     tier    : 3, 4 or 5 (star category)
     room    : Room category (for your reference)
     bb      : Default USD rate per room/night, Bed & Breakfast (BB).
               HB and FB are derived from bb using mealMultipliers unless
               "hb" / "fb" are given explicitly.
     hb, fb  : Optional explicit USD per room/night for Half Board / Full Board
     seasons : Optional dated rate overrides: { from, to, bb, hb, fb } (ISO dates).
               When present, the season covering the stay's check-in date is used.
               Hotels with only "seasons" and no default "bb" apply only on
               those dates; outside them the hotel is treated as on request.
   Hotel rates are increased by hotelMarkup in travel-rates.js.
   ========================================================================== */

const DT_HOTEL_RATES = [
  {
    "hotel": "Araliya Beach Resort Unawatuna",
    "city": "Unawatuna",
    "tier": 4,
    "room": "Deluxe",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-07-20",
        "bb": 110.0,
        "hb": 160.0,
        "fb": 200.0
      },
      {
        "from": "2026-07-21",
        "to": "2026-10-31",
        "bb": 120.0,
        "hb": 170.0,
        "fb": 210.0
      },
      {
        "from": "2026-11-01",
        "to": "2026-11-30",
        "bb": 180.0,
        "hb": 230.0,
        "fb": 270.0
      },
      {
        "from": "2026-12-01",
        "to": "2026-12-25",
        "bb": 210.0,
        "hb": 260.0,
        "fb": 300.0
      },
      {
        "from": "2026-12-26",
        "to": "2027-01-10",
        "bb": 290.0,
        "hb": 340.0,
        "fb": 380.0
      },
      {
        "from": "2027-01-11",
        "to": "2027-03-31",
        "bb": 220.0,
        "hb": 270.0,
        "fb": 310.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-04-30",
        "bb": 200.0,
        "hb": 250.0,
        "fb": 290.0
      },
      {
        "from": "2027-05-01",
        "to": "2027-07-20",
        "bb": 120.0,
        "hb": 170.0,
        "fb": 210.0
      },
      {
        "from": "2027-07-21",
        "to": "2027-10-31",
        "bb": 130.0,
        "hb": 180.0,
        "fb": 220.0
      }
    ]
  },
  {
    "hotel": "Araliya Green City",
    "city": "Nuwara Eliya",
    "tier": 4,
    "room": "Superior",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-10-31",
        "bb": 110.0,
        "hb": 120.0,
        "fb": 140.0
      },
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 120.0,
        "hb": 140.0,
        "fb": 160.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-11-30",
        "bb": 110.0,
        "hb": 120.0,
        "fb": 160.0
      },
      {
        "from": "2027-12-01",
        "to": "2028-03-31",
        "bb": 130.0,
        "hb": 150.0,
        "fb": 190.0
      }
    ]
  },
  {
    "hotel": "Araliya Green Hills",
    "city": "Nuwara Eliya",
    "tier": 4,
    "room": "Deluxe",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-10-31",
        "bb": 90.0,
        "hb": 110.0,
        "fb": 130.0
      },
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 100.0,
        "hb": 120.0,
        "fb": 140.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-11-30",
        "bb": 90.0,
        "hb": 110.0,
        "fb": 150.0
      },
      {
        "from": "2027-12-01",
        "to": "2028-03-31",
        "bb": 110.0,
        "hb": 130.0,
        "fb": 170.0
      }
    ]
  },
  {
    "hotel": "Araliya Red",
    "city": "Nuwara Eliya",
    "tier": 4,
    "room": "Deluxe",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-10-31",
        "bb": 80.0,
        "hb": 100.0,
        "fb": 120.0
      },
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 90.0,
        "hb": 110.0,
        "fb": 130.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-11-30",
        "bb": 80.0,
        "hb": 100.0,
        "fb": 140.0
      },
      {
        "from": "2027-12-01",
        "to": "2028-03-31",
        "bb": 100.0,
        "hb": 120.0,
        "fb": 160.0
      }
    ]
  },
  {
    "hotel": "Club Palm Bay",
    "city": "Marawila",
    "tier": 3,
    "room": "Superior",
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 90.0,
        "hb": 100.0,
        "fb": 110.0
      },
      {
        "from": "2026-12-21",
        "to": "2027-01-15",
        "bb": 135.0,
        "hb": 145.0,
        "fb": 155.0
      },
      {
        "from": "2027-01-16",
        "to": "2027-03-31",
        "bb": 125.0,
        "hb": 135.0,
        "fb": 145.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-04-30",
        "bb": 90.0,
        "hb": 100.0,
        "fb": 110.0
      }
    ]
  },
  {
    "hotel": "Ekho Surf",
    "city": "Bentota",
    "tier": 4,
    "bb": 221.0
  },
  {
    "hotel": "Ella Flower Garden Resort",
    "city": "Ella",
    "tier": 3,
    "bb": 173.0
  },
  {
    "hotel": "Fairway Colombo",
    "city": "Colombo",
    "tier": 4,
    "room": "Standard room",
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 80.0,
        "hb": 100.0,
        "fb": 124.0
      },
      {
        "from": "2026-12-20",
        "to": "2027-04-30",
        "bb": 85.0,
        "hb": 105.0,
        "fb": 129.0
      },
      {
        "from": "2027-05-01",
        "to": "2027-06-30",
        "bb": 75.0,
        "hb": 95.0,
        "fb": 119.0
      },
      {
        "from": "2027-07-01",
        "to": "2027-10-31",
        "bb": 80.0,
        "hb": 100.0,
        "fb": 124.0
      }
    ]
  },
  {
    "hotel": "Granbell Colombo",
    "city": "Colombo",
    "tier": 4,
    "room": "Superior Room",
    "seasons": [
      {
        "from": "2026-04-01",
        "to": "2026-06-30",
        "bb": 75.0,
        "hb": 113.0,
        "fb": 145.0
      },
      {
        "from": "2026-05-01",
        "to": "2027-10-31",
        "bb": 85.0,
        "hb": 123.0,
        "fb": 155.0
      },
      {
        "from": "2026-07-01",
        "to": "2026-08-31",
        "bb": 80.0,
        "hb": 118.0,
        "fb": 150.0
      },
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 85.0,
        "hb": 123.0,
        "fb": 155.0
      },
      {
        "from": "2026-12-21",
        "to": "2027-01-10",
        "bb": 105.0,
        "hb": 143.0,
        "fb": 175.0
      },
      {
        "from": "2027-01-11",
        "to": "2027-04-30",
        "bb": 95.0,
        "hb": 133.0,
        "fb": 165.0
      }
    ]
  },
  {
    "hotel": "Handagedara Resort & Spa",
    "city": "Mirissa",
    "tier": 3,
    "bb": 65.94
  },
  {
    "hotel": "Hibiscus Beach Hotel",
    "city": "Bentota",
    "tier": 3,
    "bb": 98.0
  },
  {
    "hotel": "Hibiscus Beach Resort",
    "city": "Bentota",
    "tier": 3,
    "bb": 88.0
  },
  {
    "hotel": "Hotel Ashford",
    "city": "Nuwara Eliya",
    "tier": 3,
    "bb": 123.99
  },
  {
    "hotel": "Hotel Gangaaddara",
    "city": "Kandy",
    "tier": 3,
    "bb": 57.39
  },
  {
    "hotel": "Hotel Glendower",
    "city": "Nuwara Eliya",
    "tier": 3,
    "bb": 94.0
  },
  {
    "hotel": "Hotel Sigiriya",
    "city": "Sigiriya",
    "tier": 4,
    "bb": 127.0
  },
  {
    "hotel": "Hotel Sudu Araliya",
    "city": "Polonnaruwa",
    "tier": 4,
    "room": "Deluxe / Suite",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-10-31",
        "bb": 60.0,
        "hb": 70.0,
        "fb": 80.0
      },
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 70.0,
        "hb": 80.0,
        "fb": 90.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-11-30",
        "bb": 65.0,
        "hb": 75.0,
        "fb": 85.0
      },
      {
        "from": "2027-12-01",
        "to": "2028-03-31",
        "bb": 75.0,
        "hb": 85.0,
        "fb": 95.0
      }
    ]
  },
  {
    "hotel": "Hotel Topaz",
    "city": "Kandy",
    "tier": 3,
    "bb": 135.0
  },
  {
    "hotel": "Le Grand Galle",
    "city": "Galle",
    "tier": 5,
    "room": "Deluxe Room",
    "seasons": [
      {
        "from": "2026-04-01",
        "to": "2026-06-30",
        "bb": 170.0,
        "hb": 220.0,
        "fb": 260.0
      },
      {
        "from": "2026-05-01",
        "to": "2027-10-31",
        "bb": 180.0,
        "hb": 230.0,
        "fb": 270.0
      },
      {
        "from": "2026-07-01",
        "to": "2026-08-31",
        "bb": 180.0,
        "hb": 230.0,
        "fb": 270.0
      },
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 200.0,
        "hb": 250.0,
        "fb": 290.0
      },
      {
        "from": "2026-12-21",
        "to": "2027-01-10",
        "bb": 300.0,
        "hb": 350.0,
        "fb": 390.0
      },
      {
        "from": "2027-01-11",
        "to": "2027-04-30",
        "bb": 250.0,
        "hb": 300.0,
        "fb": 340.0
      }
    ]
  },
  {
    "hotel": "Luxor Kirindi Ella Resort & Spa",
    "city": "Ella",
    "tier": 3,
    "bb": 105.82
  },
  {
    "hotel": "Mandara Resort",
    "city": "Mirissa",
    "tier": 4,
    "room": "Deluxe with Jacuzzi",
    "bb": 132.27,
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2026-12-19",
        "bb": 210.0,
        "fb": 256.0
      },
      {
        "from": "2026-12-20",
        "to": "2027-01-10",
        "bb": 250.0,
        "fb": 296.0
      },
      {
        "from": "2027-01-11",
        "to": "2027-03-31",
        "bb": 220.0,
        "fb": 266.0
      }
    ]
  },
  {
    "hotel": "Mirage Hotel Colombo",
    "city": "Colombo",
    "tier": 4,
    "bb": 107.33
  },
  {
    "hotel": "Morven Hotel Colombo",
    "city": "Colombo",
    "tier": 3,
    "bb": 72.6
  },
  {
    "hotel": "Oak Ray Ella Gap Hotel",
    "city": "Ella",
    "tier": 3,
    "bb": 119.0
  },
  {
    "hotel": "Paradise Beach Club (beachside)",
    "city": "Mirissa",
    "tier": 3,
    "bb": 156.0
  },
  {
    "hotel": "Radisson Hotel Kandy",
    "city": "Kandy",
    "tier": 4,
    "bb": 102.44
  },
  {
    "hotel": "Serendip Stone Bungalow & Hotel",
    "city": "Kandy",
    "tier": 4,
    "room": "Boutique Suite",
    "bb": 45.0,
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 205.0,
        "hb": 235.0,
        "fb": 267.0
      },
      {
        "from": "2027-05-01",
        "to": "2027-10-31",
        "bb": 195.0,
        "hb": 225.0,
        "fb": 257.0
      }
    ]
  },
  {
    "hotel": "Sigiriya King's Resort by Araliya",
    "city": "Sigiriya",
    "tier": 5,
    "room": "Bird's Nest (Tree House) with Mountain View",
    "seasons": [
      {
        "from": "2026-04-01",
        "to": "2026-07-31",
        "bb": 180.0,
        "hb": 235.0,
        "fb": 275.0
      },
      {
        "from": "2026-08-01",
        "to": "2026-08-31",
        "bb": 230.0,
        "hb": 280.0,
        "fb": 320.0
      },
      {
        "from": "2026-09-01",
        "to": "2026-10-31",
        "bb": 185.0,
        "hb": 235.0,
        "fb": 280.0
      },
      {
        "from": "2026-11-01",
        "to": "2026-12-19",
        "bb": 180.0,
        "hb": 235.0,
        "fb": 275.0
      },
      {
        "from": "2026-12-20",
        "to": "2027-01-31",
        "bb": 230.0,
        "hb": 280.0,
        "fb": 320.0
      },
      {
        "from": "2027-02-01",
        "to": "2027-03-31",
        "bb": 185.0,
        "hb": 235.0,
        "fb": 280.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-06-30",
        "bb": 190.0,
        "hb": 250.0,
        "fb": 300.0
      },
      {
        "from": "2027-07-01",
        "to": "2027-08-31",
        "bb": 215.0,
        "hb": 275.0,
        "fb": 325.0
      },
      {
        "from": "2027-12-01",
        "to": "2028-03-31",
        "bb": 260.0,
        "hb": 320.0,
        "fb": 370.0
      }
    ]
  },
  {
    "hotel": "Sigiriya Kingdom Gate",
    "city": "Sigiriya",
    "tier": 3,
    "bb": 82.0
  },
  {
    "hotel": "Sigiriya Village",
    "city": "Sigiriya",
    "tier": 4,
    "room": "Superior",
    "seasons": [
      {
        "from": "2026-05-01",
        "to": "2026-06-30",
        "bb": 80.0,
        "hb": 85.0,
        "fb": 105.0
      },
      {
        "from": "2026-07-01",
        "to": "2026-08-31",
        "bb": 95.0,
        "hb": 100.0,
        "fb": 120.0
      },
      {
        "from": "2026-09-01",
        "to": "2026-10-31",
        "bb": 80.0,
        "hb": 85.0,
        "fb": 105.0
      },
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 100.0,
        "hb": 110.0,
        "fb": 130.0
      },
      {
        "from": "2026-12-21",
        "to": "2027-01-15",
        "bb": 150.0,
        "hb": 160.0,
        "fb": 180.0
      },
      {
        "from": "2027-01-16",
        "to": "2027-03-31",
        "bb": 135.0,
        "hb": 145.0,
        "fb": 165.0
      }
    ]
  },
  {
    "hotel": "Te Dalu Resort & Spa",
    "city": "Ella",
    "tier": 4,
    "bb": 215.56
  },
  {
    "hotel": "The Palms Beruwala",
    "city": "Beruwala",
    "tier": 4,
    "room": "Deluxe Room",
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2026-12-20",
        "bb": 140.0,
        "hb": 150.0,
        "fb": 170.0
      },
      {
        "from": "2026-12-21",
        "to": "2027-01-15",
        "bb": 265.0,
        "hb": 275.0,
        "fb": 295.0
      },
      {
        "from": "2027-01-16",
        "to": "2027-02-28",
        "bb": 240.0,
        "hb": 250.0,
        "fb": 270.0
      },
      {
        "from": "2027-03-01",
        "to": "2027-03-31",
        "bb": 190.0,
        "hb": 200.0,
        "fb": 220.0
      },
      {
        "from": "2027-04-01",
        "to": "2027-04-30",
        "bb": 140.0,
        "hb": 150.0,
        "fb": 170.0
      }
    ]
  },
  {
    "hotel": "Tropical Life Resort & Spa",
    "city": "Sigiriya",
    "tier": 4,
    "bb": 117.58
  },
  {
    "hotel": "Wewa Addara Hotel",
    "city": "Sigiriya",
    "tier": 3,
    "bb": 98.96
  },
  {
    "hotel": "Zest Metropole",
    "city": "Colombo",
    "tier": 4,
    "room": "Executive Suite",
    "seasons": [
      {
        "from": "2026-11-01",
        "to": "2027-04-30",
        "bb": 100.0,
        "hb": 125.0,
        "fb": 145.0
      },
      {
        "from": "2027-05-01",
        "to": "2027-10-31",
        "bb": 100.0,
        "hb": 125.0,
        "fb": 145.0
      }
    ]
  }
];

;

/* Nearby source cities used when a planner destination has no exact-city hotel.
   Order = nearest first. Add/edit cities here if you add hotels in new areas. */
const DT_CITY_GROUPS = {
  "Colombo": [
    "Colombo"
  ],
  "Negombo": [
    "Negombo",
    "Marawila",
    "Beruwala",
    "Colombo"
  ],
  "Sigiriya": [
    "Sigiriya",
    "Dambulla",
    "Polonnaruwa"
  ],
  "Dambulla": [
    "Dambulla",
    "Sigiriya"
  ],
  "Polonnaruwa": [
    "Polonnaruwa",
    "Sigiriya"
  ],
  "Anuradhapura": [
    "Anuradhapura",
    "Polonnaruwa",
    "Sigiriya"
  ],
  "Kandy": [
    "Kandy"
  ],
  "Nuwara Eliya": [
    "Nuwara Eliya"
  ],
  "Ella": [
    "Ella",
    "Nuwara Eliya"
  ],
  "Yala": [
    "Yala",
    "Galle",
    "Unawatuna",
    "Mirissa"
  ],
  "Mirissa": [
    "Mirissa",
    "Unawatuna",
    "Galle"
  ],
  "Galle": [
    "Galle",
    "Unawatuna",
    "Mirissa"
  ],
  "Bentota": [
    "Bentota",
    "Beruwala",
    "Marawila"
  ],
  "Trincomalee": [
    "Trincomalee",
    "Sigiriya",
    "Polonnaruwa"
  ],
  "Jaffna": [
    "Jaffna",
    "Sigiriya",
    "Polonnaruwa"
  ],
  "Arugam Bay": [
    "Arugam Bay",
    "Unawatuna",
    "Galle",
    "Mirissa"
  ]
};
