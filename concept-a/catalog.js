// Store snapshot, December 17, 2026. All times Eastern. Monetary amounts in cents.
const catalog = [
  {
    "id": 13,
    "aisle": 0,
    "name": "Suave Aluminum Free Deodorant, Rose & Jasmine, 2-Pack",
    "source": "https://themarkdownshop.com/products/suave-aluminum-free-deodorant-rose-petal-jasmine-2-6-oz-2-pack",
    "price": 1129,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1399
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1690
      }
    ]
  },
  {
    "id": 15,
    "aisle": 0,
    "name": "Gillette Body Razor Blade Refills, 4 Cartridges",
    "source": "https://themarkdownshop.com/products/gillette-body-razor-blade-refills-2-count-2-pack",
    "price": 1795,
    "checks": [
      {
        "store": "Amazon",
        "price": 1999,
        "checked": "Dec 17 · 8:30am"
      }
    ]
  },
  {
    "id": 16,
    "aisle": 0,
    "name": "Gillette Custom Plus 3 Disposable Razors, 36 Count",
    "source": "https://themarkdownshop.com/products/gillette-custom-plus-3-disposable-razors-36-ct",
    "price": 2180,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2300
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 3299
      }
    ]
  },
  {
    "id": 50,
    "aisle": 0,
    "name": "Gillette Venus Extra Smooth Razor Refills, 6 Count",
    "source": "https://themarkdownshop.com/products/gillette-venus-extra-smooth-razor-refills-6-count",
    "price": 2657,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2797
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 2495
      }
    ]
  },
  {
    "id": 52,
    "aisle": 0,
    "name": "King C. Gillette Beard Trimmer PRO",
    "source": "https://themarkdownshop.com/products/king-c-gillette-beard-trimmer-pro",
    "price": 3988,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 15 · 9:15am",
        "price": 3499
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 4967
      }
    ]
  },
  {
    "id": 7,
    "aisle": 0,
    "name": "Glee Face Wax Strips, 24 Count",
    "source": "https://themarkdownshop.com/products/joy-glee-face-wax-strips-24-count",
    "price": 495,
    "checks": [
      {
        "store": "Amazon",
        "price": 536,
        "checked": "Dec 17 · 8:30am"
      }
    ]
  },
  {
    "id": 29,
    "aisle": 1,
    "name": "Flonase Sensimist Allergy Relief Nasal Spray, 72 Sprays",
    "source": "https://themarkdownshop.com/products/flonase-sensimist-24hr-allergy-relief-72-sprays",
    "price": 1471,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1732
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1749
      }
    ]
  },
  {
    "id": 30,
    "aisle": 1,
    "name": "Flonase Allergy Relief Nasal Spray, 90 Sprays",
    "source": "https://themarkdownshop.com/products/flonase-allergy-relief-nasal-spray-90-sprays",
    "price": 1611,
    "checks": [
      {
        "store": "Walmart",
        "price": 1694,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 8,
    "aisle": 2,
    "name": "Coppertone Sport Face Sunscreen SPF 60+, 2.5 fl oz",
    "source": "https://themarkdownshop.com/products/coppertone-sport-face-sunscreen-spf-60-2-5-oz",
    "price": 996,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1048
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1048
      }
    ]
  },
  {
    "id": 1,
    "aisle": 2,
    "name": "e.l.f. Power Grip Primer Duo, 2.5 + 0.5 fl oz",
    "source": "https://themarkdownshop.com/products/elf-power-grip-primer-duo",
    "price": 2180,
    "checks": [
      {
        "store": "Walmart",
        "price": 2295,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 2,
    "aisle": 2,
    "name": "ChapStick Candy Cane Lip Balm, 12-Pack",
    "source": "https://themarkdownshop.com/products/chapstick-candy-cane-lip-balm-12-count",
    "price": 1139,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2199
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1199
      }
    ]
  },
  {
    "id": 3,
    "aisle": 2,
    "name": "Nivea Mango Lip Balm, 0.17 oz, 4-Pack",
    "source": "https://themarkdownshop.com/products/nivea-mango-lip-balm-0-17-oz-4-pack",
    "price": 995,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1049
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1000
      }
    ]
  },
  {
    "id": 4,
    "aisle": 2,
    "name": "Nivea Dewy Hyaluronic Acid Lip Balm, 4-Pack",
    "source": "https://themarkdownshop.com/products/nivea-dewy-lip-balm-hyaluronic-acid-4-pack",
    "price": 1225,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1282
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1282
      }
    ]
  },
  {
    "id": 6,
    "aisle": 2,
    "name": "ChapStick Vanilla Icing Lip Balm, 12-Pack",
    "source": "https://themarkdownshop.com/products/chapstick-holiday-vanilla-icing-lip-balm-12-count",
    "price": 1054,
    "checks": [
      {
        "store": "Walmart",
        "price": 1499,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 9,
    "aisle": 2,
    "name": "Coppertone After Sun Cooling Mist, 6.7 fl oz",
    "source": "https://themarkdownshop.com/products/coppertone-after-sun-soothing-cooling-mist-6-7-oz",
    "price": 699,
    "checks": [
      {
        "store": "Amazon",
        "price": 775,
        "checked": "Dec 17 · 8:30am"
      }
    ]
  },
  {
    "id": 10,
    "aisle": 2,
    "name": "Aquaphor Healing Ointment 1.75 oz, 3-Pack",
    "source": "https://themarkdownshop.com/products/aquaphor-healing-ointment-1-75-oz-3-pack",
    "price": 1662,
    "checks": [
      {
        "store": "Amazon",
        "price": 1749,
        "checked": "Dec 17 · 8:30am"
      }
    ]
  },
  {
    "id": 11,
    "aisle": 2,
    "name": "Aveeno Skin Relief Healing Ointment Multi-Pack",
    "source": "https://themarkdownshop.com/products/aveeno-skin-relief-healing-ointment-multi-pack",
    "price": 1805,
    "checks": [
      {
        "store": "Walmart",
        "price": 1899,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 63,
    "aisle": 2,
    "name": "Olay Advanced Anti-Aging Eye Cream, 0.51 fl oz, 2-Pack",
    "source": "https://themarkdownshop.com/products/olay-advanced-anti-aging-eye-cream-2-pack",
    "price": 2370,
    "checks": [
      {
        "store": "Walmart",
        "price": 2495,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 64,
    "aisle": 2,
    "name": "Neutrogena Hydro Boost Gel Eye Cream, 0.5 fl oz",
    "source": "https://themarkdownshop.com/products/neutrogena-hydro-boost-gel-eye-cream-0-5-oz",
    "price": 1176,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1114
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1114
      }
    ]
  },
  {
    "id": 21,
    "aisle": 3,
    "name": "Pantene Moroccan Rose & Manuka Honey Shampoo, 38.2 oz",
    "source": "https://themarkdownshop.com/products/pantene-moroccan-rose-manuka-honey-shampoo-38-2-fl-oz",
    "price": 1888,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2698
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1987
      }
    ]
  },
  {
    "id": 20,
    "aisle": 3,
    "name": "Pantene Multi-Tasker 10 Shampoo, 38.2 fl oz",
    "source": "https://themarkdownshop.com/products/pantene-multi-tasker-10-shampoo-38-2-fl-oz",
    "price": 1749,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1899
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1850
      }
    ]
  },
  {
    "id": 19,
    "aisle": 3,
    "name": "TRESemmé Extra Hold Hairspray, 16.5 oz, 2-Pack",
    "source": "https://themarkdownshop.com/products/tresemme-extra-hold-hairspray-16-5-oz-2-pack",
    "price": 1423,
    "checks": [
      {
        "store": "Walmart",
        "price": 1498,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 25,
    "aisle": 3,
    "name": "Olay Advanced Moisture Body Wash, 23.6 fl oz, 3-Pack",
    "source": "https://themarkdownshop.com/products/olay-advanced-moisture-body-wash-collagen-peptide-3-pack",
    "price": 2138,
    "checks": [
      {
        "store": "Walmart",
        "price": 2250,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 27,
    "aisle": 4,
    "name": "Tom's of Maine Antiplaque & Whitening Toothpaste, 4-Pack",
    "source": "https://themarkdownshop.com/products/toms-of-maine-antiplaque-whitening-toothpaste-peppermint-4-7-oz-4-pack",
    "price": 1795,
    "checks": [
      {
        "store": "Walmart",
        "price": 1889,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 28,
    "aisle": 4,
    "name": "Reach Mint Waxed Dental Floss, 100 yd, 5-Pack",
    "source": "https://themarkdownshop.com/products/reach-mint-waxed-dental-floss-5-pack",
    "price": 1395,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1897
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1888
      }
    ]
  },
  {
    "id": 69,
    "aisle": 4,
    "name": "Oral-B Glide Floss Picks Winter Mint, 150 Ct, 3-Pack",
    "source": "https://themarkdownshop.com/products/oral-b-glide-floss-picks-winter-mint-150-ct-3-pack",
    "price": 1984,
    "checks": []
  },
  {
    "id": 83,
    "aisle": 5,
    "name": "Swiffer Sweeper Dry Cloths, Hair Magnet, 16 Count",
    "source": "https://themarkdownshop.com/products/swiffer-sweeper-dry-cloths-16-count",
    "price": 890,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 900
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 843
      }
    ]
  },
  {
    "id": 74,
    "aisle": 5,
    "name": "Palmolive Ultra Oxy Dish Soap, 25 fl oz, 4-Pack",
    "source": "https://themarkdownshop.com/products/palmolive-ultra-oxy-dish-soap-25-fl-oz-4-pack",
    "price": 1495,
    "checks": []
  },
  {
    "id": 75,
    "aisle": 5,
    "name": "Glad Press'n Seal Wrap, 140 sq ft, 3-Pack",
    "source": "https://themarkdownshop.com/products/glad-pressn-seal-140-sq-ft-3-pack",
    "price": 1709,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2498
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1748
      }
    ]
  },
  {
    "id": 40,
    "aisle": 6,
    "name": "LEGO Firework Celebrations 40689, 184 Pieces",
    "source": "https://themarkdownshop.com/products/lego-firework-celebrations-40689",
    "price": 1515,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 1595
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 2000
      }
    ]
  },
  {
    "id": 46,
    "aisle": 6,
    "name": "Fisher-Price Little People Floor Puzzle, 36 Pieces",
    "source": "https://themarkdownshop.com/products/fisher-price-little-people-floor-puzzle-36-pieces",
    "price": 1395,
    "checks": [
      {
        "store": "Walmart",
        "price": 1495,
        "checked": "Dec 17 · 8:29am"
      }
    ]
  },
  {
    "id": 47,
    "aisle": 6,
    "name": "Utter Nonsense Party Game of Voices and Accents",
    "source": "https://themarkdownshop.com/products/utter-nonsense-party-game-of-voices-and-accents",
    "price": 1899,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 2299
      },
      {
        "store": "Walmart",
        "checked": "Dec 17 · 8:29am",
        "price": 1999
      }
    ]
  }
];
