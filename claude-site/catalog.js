// Existing catalog prices preserved. Additional Shopify listings captured Dec 18, 2026. Cents, Eastern time.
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
    ],
    "description": "Suave Aluminum Free deodorant stick in Rose Petal & Jasmine, with 48-hour odor protection.",
    "features": [
      "2 sticks, 2.6 oz each",
      "48-hour odor protection",
      "No aluminum, parabens, dyes or talc"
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
    ],
    "description": "Gillette Body razor blade refills for men, made for shaving the body.",
    "features": [
      "4 cartridges: 2 packs of 2",
      "For men's body shaving",
      "Razor handle not included"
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
    ],
    "description": "A bulk box of Gillette Custom Plus 3 disposable razors: three blades for a close, comfortable shave, enough for a household, gym or guest bathroom.",
    "features": [
      "36 disposable razors in one box",
      "3-blade razor heads",
      "Ready to use, no handle or refills needed"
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
    ],
    "description": "Gillette Venus Extra Smooth 5-blade women's razor refills. One pack of 6 cartridges.",
    "features": [
      "6 refill cartridges",
      "5 blades per cartridge"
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
    ],
    "description": "The King C. Gillette Beard Trimmer PRO uses a precision wheel to set and keep your beard length.",
    "features": [
      "Precision wheel for setting beard length",
      "Beard trimmer from King C. Gillette",
      "Includes attachments as shown on the package"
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
    ],
    "description": "Glee face wax strips in a raspberry scent, for removing facial hair, with wipes included.",
    "features": [
      "24 face wax strips",
      "12 wipes",
      "Raspberry scent"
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
    ],
    "description": "Flonase Sensimist 24-hour allergy relief nasal spray with a gentle, scent-free mist. Buy one bottle or a 2-pack.",
    "features": [
      "72 metered sprays per bottle (2-pack = 2 bottles)",
      "Active ingredient: fluticasone furoate 27.5 mcg per spray",
      "Scent-free gentle mist"
    ],
    "pack": "Single"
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
    ],
    "description": "Flonase Allergy Relief is a 24-hour allergy symptom reliever nasal spray. One bottle with 90 metered sprays.",
    "features": [
      "1 bottle, 0.44 fl oz, 90 metered sprays",
      "Active ingredient: fluticasone propionate (glucocorticoid) 50 mcg per spray",
      "Non-drowsy"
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
    ],
    "description": "Coppertone Sport water-resistant face sunscreen, broad spectrum SPF 60+.",
    "features": [
      "2.5 fl oz tube",
      "Broad spectrum SPF 60+",
      "Water resistant"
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
    ],
    "description": "e.l.f. Power Grip Primer is a gel primer that helps grip makeup in place and hydrates skin. This duo has a jumbo tube and a travel size.",
    "features": [
      "2 tubes: 1 jumbo (2.5 fl oz) and 1 travel size (0.5 fl oz)",
      "Hydrating gel primer"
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
    ],
    "description": "ChapStick Candy Cane lip balm is a limited-edition holiday flavor. Twelve sticks for stockings, gift bags and sharing.",
    "features": [
      "12 sticks × 0.15 oz",
      "Candy Cane flavor",
      "Limited holiday edition"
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
    ],
    "description": "Nivea Mango lip care sticks, one each for your bag, desk, car and nightstand.",
    "features": [
      "4 sticks, 0.17 oz each",
      "Mango lip care"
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
    ],
    "description": "Nivea Dewy lip balm with hyaluronic acid for soft, hydrated lips with a dewy look. Four sticks: one for your bag, your desk, your car and your nightstand.",
    "features": [
      "4 sticks × 0.18 oz (0.72 oz total)",
      "With hyaluronic acid",
      "Dewy finish"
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
    ],
    "description": "Limited-edition holiday ChapStick in Vanilla Icing flavor. Twelve sticks for stockings, gift bags and sharing.",
    "features": [
      "12 sticks × 0.15 oz",
      "Vanilla Icing flavor",
      "Limited holiday edition"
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
    ],
    "description": "Coppertone After Sun mist cools and moisturizes skin after a day in the sun, with aloe vera and hyaluronic acid.",
    "features": [
      "1 bottle, 6.7 fl oz (200 mL)",
      "Aloe vera and hyaluronic acid",
      "48 hours of moisture"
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
    ],
    "description": "Aquaphor Healing Ointment protects dry, cracked or irritated skin. Three tubes: home, bag and car.",
    "features": [
      "3 tubes × 1.75 oz (5.25 oz total)",
      "Multi-purpose skin protectant",
      "For dry, cracked or irritated skin"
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
    ],
    "description": "Aveeno Skin Relief Healing Ointment repairs and protects dry, cracked and sensitive skin. Fragrance-free, with a non-greasy feel.",
    "features": [
      "3 tubes: 2 × 7.2 oz and 1 × 2 oz",
      "Glycerin skin protectant with Triple Oat and shea butter",
      "For body, face, hands and lips"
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
    ],
    "description": "Olay Advanced anti-aging eye cream for the delicate skin around the eyes, in Olay's own 2-pack.",
    "features": [
      "2 tubes × 0.51 fl oz (15 mL) each (1.02 fl oz total)",
      "Manufacturer-sealed 2-pack: two tubes in one sealed pack",
      "Made for the delicate under-eye area"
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
    ],
    "description": "Neutrogena Hydro Boost gel eye cream with hyaluronic acid for the under-eye area.",
    "features": [
      "0.5 fl oz (14 ml) tube",
      "With hyaluronic acid",
      "Lightweight gel-cream"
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
    ],
    "description": "Pantene Essential Botanicals Moroccan Rose & Manuka Honey is a sulfate free shampoo.",
    "features": [
      "1 pump bottle, 38.2 fl oz (1.13 L)",
      "Sulfate free",
      "No parabens, dyes or mineral oil"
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
    ],
    "description": "Pantene Pro-V Multi-Tasker 10 shampoo is made with keratin, vitamin E, coconut oil and pro-vitamin B5.",
    "features": [
      "1 pump bottle, 38.2 fl oz",
      "Keratin, vitamin E, coconut oil",
      "Moisturizes and detangles"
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
    ],
    "description": "TRESemmé Extra Hold hairspray. This pack has 2 cans.",
    "features": [
      "2 cans, 16.5 oz (467 g) each",
      "Extra hold"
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
    ],
    "description": "Olay Advanced Moisture body wash has a Renewal Blend with collagen peptide and shea butter to nourish dry skin.",
    "features": [
      "3 bottles × 23.6 fl oz (700 mL) = 70.8 fl oz total",
      "Renewal Blend + collagen peptide",
      "Made with shea butter"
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
    ],
    "description": "Tom's of Maine Antiplaque & Whitening toothpaste in Peppermint. Four tubes in one pack.",
    "features": [
      "4 tubes × 4.7 oz (18.8 oz total)",
      "Antiplaque and whitening",
      "Peppermint flavor"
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
    ],
    "description": "Reach Mint Waxed dental floss slides easily between teeth and resists shredding. ADA Accepted.",
    "features": [
      "5 floss packs × 100 yd (500 yd total)",
      "ADA Accepted",
      "Slides easily, shred resistant"
    ]
  },
  {
    "id": 69,
    "aisle": 4,
    "name": "Oral-B Glide Floss Picks Winter Mint, 150 Ct, 3-Pack",
    "source": "https://themarkdownshop.com/products/oral-b-glide-floss-picks-winter-mint-150-ct-3-pack",
    "price": 1984,
    "checks": [],
    "description": "Oral-B Glide floss picks in Winter Mint make everyday flossing quick. This 3-pack holds 450 picks.",
    "features": [
      "3 bags × 150 picks (450 total)",
      "Glide floss on an easy-hold pick",
      "Winter Mint flavor"
    ]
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
    ],
    "description": "Swiffer Sweeper dry sweeping cloths (Hair Magnet) trap and lock dirt, dust and hair. Unscented.",
    "features": [
      "16 dry cloths, 26.5 × 20.3 cm (10.4 × 8.0 in) each",
      "Unscented",
      "Fits Swiffer Sweeper"
    ]
  },
  {
    "id": 74,
    "aisle": 5,
    "name": "Palmolive Ultra Oxy Dish Soap, 25 fl oz, 4-Pack",
    "source": "https://themarkdownshop.com/products/palmolive-ultra-oxy-dish-soap-25-fl-oz-4-pack",
    "price": 1495,
    "checks": [],
    "description": "Palmolive Ultra Oxy Power Degreaser dish soap attacks grease and stains. This pack has four 25 fl oz bottles.",
    "features": [
      "4 bottles × 25 fl oz (739 mL) = 100 fl oz total",
      "Power degreaser",
      "Attacks grease and stains"
    ]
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
    ],
    "description": "Glad Press'n Seal multipurpose sealing wrap. This pack has 3 rolls.",
    "features": [
      "3 rolls, 140 sq ft each (420 sq ft total)"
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
    ],
    "description": "LEGO Firework Celebrations 40689 is a limited edition set with two minifigures enjoying fireworks with a sparkler and a camera.",
    "features": [
      "184 pieces",
      "2 minifigures",
      "Builds over 5.5 in. high, 6.5 in. wide"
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
    ],
    "description": "A big Fisher-Price Little People floor puzzle with a treehouse scene.",
    "features": [
      "36 pieces",
      "30 × 20 in. finished",
      "Treehouse scene"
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
    ],
    "description": "Utter Nonsense is the party game where you say silly phrases in silly accents. A Nonsense Judge picks the winner each round.",
    "features": [
      "500 cards: 50 accent cards, 450 phrase cards",
      "4 or more players",
      "Ages 8+"
    ]
  },
  {
    "id": 0,
    "aisle": 3,
    "name": "Nexxus Advanced Invisible Clean Dry Shampoo, 9 oz",
    "source": "https://themarkdownshop.com/products/nexxus-advanced-invisible-clean-dry-shampoo-9-oz",
    "price": 1662,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1919
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1749
      }
    ],
    "description": "Nexxus Advanced Invisible Clean dry shampoo absorbs oil and refreshes hair between washes.",
    "features": [
      "One full-size 9 oz (255 g) can",
      "Instant oil control",
      "Refreshes hair without water"
    ]
  },
  {
    "id": 5,
    "aisle": 2,
    "name": "NIVEA Lip Care Fruit Variety Pack, Cherry, Strawberry, Watermelon, Blackberry, 4 Count",
    "source": "https://themarkdownshop.com/products/nivea-lip-care-fruit-variety-pack-4-count",
    "price": 1307,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1376
      }
    ],
    "description": "This NIVEA Lip Care variety pack has four fruit lip balms, each with a hint of color and shea butter.",
    "features": [
      "4 lip balms: cherry, strawberry, watermelon, blackberry",
      "Hint of color",
      "With shea butter"
    ]
  },
  {
    "id": 12,
    "aisle": 0,
    "name": "Secret Whole Body Deodorant Spray, Peach & Vanilla Blossom, 3.5 oz, 2-Pack",
    "source": "https://themarkdownshop.com/products/secret-whole-body-deodorant-spray-peach-vanilla-3-5-oz-2-pack",
    "price": 1800,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2199
      }
    ],
    "description": "Secret Whole Body aluminum-free deodorant spray in Peach & Vanilla Blossom. Two cans per order.",
    "features": [
      "2 cans × 3.5 oz (7 oz total)",
      "Aluminum-free deodorant",
      "For use on the whole body"
    ]
  },
  {
    "id": 14,
    "aisle": 0,
    "name": "Gillette SkinGuard Men's Razor Blade Refills, 4 Count",
    "source": "https://themarkdownshop.com/products/gillette-skinguard-razor-blade-refills-4-ct",
    "price": 1422,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1497
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1497
      }
    ],
    "description": "Gillette SkinGuard razor blade refills are designed for men with sensitive skin. Choose a single 4-count pack or a 2-pack with 8 refills.",
    "features": [
      "4 cartridges per pack (2-pack = 8 cartridges)",
      "Fits Gillette SkinGuard razor handles",
      "Designed for sensitive skin"
    ],
    "pack": "Single"
  },
  {
    "id": 17,
    "aisle": 0,
    "name": "Gillette Clear + Dri-Tech Antiperspirant Gel for Men, Cool Wave, 3.8 oz, 5-Pack",
    "source": "https://themarkdownshop.com/products/gillette-clear-gel-antiperspirant-cool-wave-3-8-oz-5-pack",
    "price": 2465,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2595
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2790
      }
    ],
    "description": "Gillette Clear + Dri-Tech clear gel antiperspirant and deodorant in the Cool Wave scent. Five sticks in one pack.",
    "features": [
      "5 sticks × 3.8 oz (19 oz total)",
      "Clear gel formula",
      "Antiperspirant and deodorant in one"
    ]
  },
  {
    "id": 18,
    "aisle": 0,
    "name": "Gillette Dry Spray Antiperspirant & Deodorant for Men, Arctic Ice, 4.3 oz, 3-Pack",
    "source": "https://themarkdownshop.com/products/gillette-dry-spray-antiperspirant-arctic-ice-4-3-oz",
    "price": 2374,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2499
      }
    ],
    "description": "Gillette Dry Spray Arctic Ice is a men's antiperspirant and deodorant that goes on dry, with a crisp scent. This listing is a 3-pack.",
    "features": [
      "3 cans × 4.3 oz (12.9 oz total)",
      "Antiperspirant and deodorant in one",
      "Dry spray application"
    ]
  },
  {
    "id": 22,
    "aisle": 3,
    "name": "Head & Shoulders 2-in-1 Advanced Scalp Care Dandruff Shampoo + Conditioner with Aloe Vera and Coconut Water, 40 fl oz",
    "source": "https://themarkdownshop.com/products/head-and-shoulders-2-in-1-aloe-coconut-water-40-fl-oz",
    "price": 1568,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2069
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1650
      }
    ],
    "description": "Head & Shoulders 2-in-1 Advanced Scalp Care is a pyrithione zinc dandruff shampoo and conditioner in one, with aloe vera and coconut water.",
    "features": [
      "1 pump bottle, 40 fl oz (1.18 L)",
      "Shampoo + conditioner",
      "Pyrithione zinc dandruff shampoo"
    ]
  },
  {
    "id": 23,
    "aisle": 3,
    "name": "Neutrogena Rainbath Replenishing Shower & Bath Gel, Ocean Mist, 40 fl oz",
    "source": "https://themarkdownshop.com/products/neutrogena-rainbath-shower-bath-gel-ocean-mist-40-oz",
    "price": 2560,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2695
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2780
      }
    ],
    "description": "Neutrogena Rainbath cleansing shower and bath gel with a fresh Ocean Mist scent. It rinses clean and can double as a shaving gel.",
    "features": [
      "40 fl oz bottle",
      "Body wash, bath gel and shave gel in one",
      "Ocean Mist scent"
    ]
  },
  {
    "id": 24,
    "aisle": 3,
    "name": "Method Body Wash Set, Tropic Wonder and Simply Nourish, 28 fl oz, 2-Pack",
    "source": "https://themarkdownshop.com/products/method-body-wash-tropic-wonder-simply-nourish-2-pack",
    "price": 2695,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2700
      }
    ],
    "description": "This Method body wash set has one Tropic Wonder and one Simply Nourish pump bottle.",
    "features": [
      "2 bottles × 28 fl oz (828 mL) = 56 fl oz total",
      "Tropic Wonder: watermelon, dragon fruit, tiare flower",
      "Simply Nourish: coconut, rice milk, shea butter"
    ]
  },
  {
    "id": 26,
    "aisle": 3,
    "name": "Safeguard Deodorizing Bar Soap, Fresh Clean with Aloe, 4 oz, 12 Bars",
    "source": "https://themarkdownshop.com/products/safeguard-bar-soap-fresh-clean-aloe-4-oz-12-bars",
    "price": 1729,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1749
      }
    ],
    "description": "Safeguard deodorizing bar soap washes away odor-causing bacteria. Fresh clean scent with aloe.",
    "features": [
      "12 bars, 4 oz (113 g) each, 3 lb total",
      "Fresh clean scent with aloe"
    ]
  },
  {
    "id": 31,
    "aisle": 1,
    "name": "Mucinex Fast-Max DM Max Cough & Chest Congestion Liquid, Honey & Berry, 6 fl oz",
    "source": "https://themarkdownshop.com/products/mucinex-fast-max-dm-max-honey-berry-6-fl-oz",
    "price": 1230,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1295
      }
    ],
    "description": "Mucinex Fast-Max DM Max is a maximum strength cough and chest congestion liquid in Honey & Berry flavor. One 6 fl oz bottle.",
    "features": [
      "1 bottle, 6 fl oz (180 mL)",
      "Active ingredients: dextromethorphan HBr (cough suppressant) and guaifenesin (expectorant)",
      "For ages 12 and up"
    ]
  },
  {
    "id": 32,
    "aisle": 1,
    "name": "Mucinex Fast-Max Maximum Strength Cold, Flu & Sore Throat Liquid Gels, 16 Count",
    "source": "https://themarkdownshop.com/products/mucinex-fast-max-cold-flu-sore-throat-liquid-gels-16-ct",
    "price": 1327,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1397
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1397
      }
    ],
    "description": "Mucinex Fast-Max Maximum Strength liquid gels for adults, for cold, flu and sore throat symptoms including chest congestion.",
    "features": [
      "16 liquid gels",
      "Maximum strength, for adults",
      "Over-the-counter cold and flu medicine"
    ]
  },
  {
    "id": 33,
    "aisle": 1,
    "name": "MegaRed Omega-3 Krill Oil 350 mg, 60 Softgels",
    "source": "https://themarkdownshop.com/products/megared-omega-3-krill-oil-350-mg-60-softgels",
    "price": 1900,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 3499
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2499
      }
    ],
    "description": "MegaRed Omega-3 Krill Oil is a dietary supplement with omega-3 EPA and DHA, 350 mg of krill oil per softgel.",
    "features": [
      "60 softgels",
      "350 mg krill oil each",
      "1 softgel daily"
    ]
  },
  {
    "id": 34,
    "aisle": 1,
    "name": "Biofreeze Menthol Pain Relieving Large Patches, 5 Count, 2-Pack (10 Patches)",
    "source": "https://themarkdownshop.com/products/biofreeze-large-pain-relieving-patches-10-count",
    "price": 1610,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1695
      }
    ],
    "description": "Biofreeze large patches are flexible fabric patches with a menthol pain relieving formula, for up to 8 hours of relief.",
    "features": [
      "2 boxes × 5 patches (10 patches total)",
      "Each patch 5.5 × 3.94 in (14 × 10 cm)",
      "Menthol pain relieving patch"
    ]
  },
  {
    "id": 35,
    "aisle": 1,
    "name": "Eye See Plush Gel Eye Mask with Fabric Back, Blue, Reusable Cold or Warm Compress",
    "source": "https://themarkdownshop.com/products/eye-see-plush-gel-eye-mask-fabric-back-blue",
    "price": 895,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 995
      }
    ],
    "description": "The Eye See plush gel eye mask has a soft fabric back. Use it chilled from the refrigerator or warmed in the microwave.",
    "features": [
      "1 eye mask, blue",
      "Fabric-back ice pack",
      "Chill it in the refrigerator"
    ]
  },
  {
    "id": 36,
    "aisle": 1,
    "name": "Eye See Gel Bead Eye Mask, Purple, Reusable Cold or Warm Compress",
    "source": "https://themarkdownshop.com/products/eye-see-gel-bead-eye-mask-purple",
    "price": 895,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 995
      }
    ],
    "description": "The Eye See gel bead eye mask is flexible and can be used cold or warm.",
    "features": [
      "1 gel eye mask, purple gel beads",
      "Use cold or warm",
      "Microwave safe"
    ]
  },
  {
    "id": 37,
    "aisle": 1,
    "name": "Eye See Hard Contact Lens Remover Plunger with Keyring, Pink, 5 Count",
    "source": "https://themarkdownshop.com/products/eye-see-hard-contact-lens-remover-plunger-pink-5-count",
    "price": 895,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 999
      }
    ],
    "description": "Eye See contact lens remover plungers are for hard and RGP lenses. Each one comes in its own case with a keyring.",
    "features": [
      "5 plungers, pink",
      "Each in its own case, keyring on each",
      "For hard and RGP lenses"
    ]
  },
  {
    "id": 38,
    "aisle": 1,
    "name": "K-Y UltraGel Water-Based Personal Lubricant, 4.5 fl oz",
    "source": "https://themarkdownshop.com/products/k-y-ultragel-water-based-lubricant-4-5-fl-oz",
    "price": 1135,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1338
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1426
      }
    ],
    "description": "K-Y UltraGel is a water-based personal lubricant. Choose one bottle or a 2-pack.",
    "features": [
      "Single: 1 bottle, 4.5 fl oz (133 mL)",
      "2-Pack: 2 bottles, 4.5 fl oz each (9 fl oz total)",
      "Water-based"
    ],
    "pack": "Single"
  },
  {
    "id": 39,
    "aisle": 1,
    "name": "Liquid I.V. Sugar-Free Hydration Multiplier, Lemon Lime & White Peach, 30 Sticks",
    "source": "https://themarkdownshop.com/products/liquid-iv-sugar-free-lemon-lime-white-peach-30-sticks",
    "price": 2849,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 4197
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 3799
      }
    ],
    "description": "Liquid I.V. Sugar-Free Hydration Multiplier is an electrolyte drink mix. This variety pack has 30 single-serve sticks.",
    "features": [
      "30 sticks: 15 Lemon Lime and 15 White Peach",
      "Sugar-free, no artificial sweeteners",
      "Mix one stick with water"
    ]
  },
  {
    "id": 41,
    "aisle": 6,
    "name": "LEGO BrickHeadz Fortnite Brite Bomber 40728 Building Set, 151 Pieces, Ages 10+",
    "source": "https://themarkdownshop.com/products/lego-brickheadz-fortnite-brite-bomber-40728",
    "price": 1415,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1489
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1499
      }
    ],
    "description": "Build Brite Bomber from Fortnite as a LEGO BrickHeadz figure, with pink hair, sunglasses and a pickaxe.",
    "features": [
      "151 pieces, builds 1 figure",
      "Over 3 in. (8 cm) tall",
      "Pink hair and sunglasses, comes with a pickaxe"
    ]
  },
  {
    "id": 42,
    "aisle": 6,
    "name": "Disney Encanto We Don't Talk About Bruno 3-Inch Doll Set, 7 Dolls with Accessories",
    "source": "https://themarkdownshop.com/products/disney-encanto-we-dont-talk-about-bruno-doll-set",
    "price": 1461,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1538
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1546
      }
    ],
    "description": "Play out the We Don't Talk About Bruno scene from Disney's Encanto with seven small dolls and accessories.",
    "features": [
      "7 dolls, 3 in. tall: Mirabel, Pepa, Felix, Dolores, Camilo, Isabela, Bruno",
      "2 ponchos, 4 accessories",
      "Arms and hips move"
    ]
  },
  {
    "id": 43,
    "aisle": 6,
    "name": "Disney Encanto Mi Familia Figurine Set, 12 Figures",
    "source": "https://themarkdownshop.com/products/disney-encanto-mi-familia-figurine-set-12-figures",
    "price": 1710,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1800
      }
    ],
    "description": "The Disney Encanto Mi Familia set has 12 Madrigal family figures in a gift box designed to look like Casita.",
    "features": [
      "12 Madrigal family figures",
      "Casita-style gift box",
      "Ages 3+"
    ]
  },
  {
    "id": 44,
    "aisle": 6,
    "name": "Disney Encanto Dolores Madrigal 11-Inch Fashion Doll with Accessories",
    "source": "https://themarkdownshop.com/products/disney-encanto-dolores-madrigal-fashion-doll",
    "price": 1420,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1699
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1495
      }
    ],
    "description": "Dolores Madrigal from Disney's Encanto, as an 11-inch fashion doll with her curly hair and signature look.",
    "features": [
      "1 doll, 11 in. tall",
      "Dress, hair bow, shoes, earrings and necklace",
      "Curly hair like the film"
    ]
  },
  {
    "id": 45,
    "aisle": 6,
    "name": "Baby Alive Splash 'n Snuggle Baby Blonde Hair Doll for Water Play, with Accessories, Ages 3+",
    "source": "https://themarkdownshop.com/products/baby-alive-splash-n-snuggle-baby-blonde",
    "price": 1795,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1995
      }
    ],
    "description": "Baby Alive Splash 'n Snuggle Baby can play in water and out. She has blonde hair and a swimsuit, plus a towel and a pacifier.",
    "features": [
      "1 doll with blonde hair and swimsuit",
      "Towel and pacifier",
      "Plays in and out of water"
    ]
  },
  {
    "id": 48,
    "aisle": 6,
    "name": "Utter Nonsense Naughty Edition Party Game of Voices and Accents, Adult Version, Ages 17+",
    "source": "https://themarkdownshop.com/products/utter-nonsense-naughty-edition-adult-party-game",
    "price": 1541,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2074
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1895
      }
    ],
    "description": "Utter Nonsense Naughty Edition is the adult version of the party game where you say silly phrases in silly accents. A Nonsense Judge picks the funniest one each round.",
    "features": [
      "1 game (adult version)",
      "For 4 or more players, ages 17+",
      "Mature content"
    ]
  },
  {
    "id": 49,
    "aisle": 6,
    "name": "Relative Insanity Family Gatherin' Expansion Pack, Party Card Game, Ages 14 to Adult",
    "source": "https://themarkdownshop.com/products/relative-insanity-family-gatherin-expansion-pack",
    "price": 809,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 17 · 3:07pm",
        "price": 899
      }
    ],
    "description": "The Family Gatherin' expansion pack adds family-gathering theme cards to your Relative Insanity party game.",
    "features": [
      "1 expansion pack",
      "Ages 14 to adult",
      "Adds to your Relative Insanity game"
    ]
  },
  {
    "id": 51,
    "aisle": 0,
    "name": "Gillette ProGlide Men's Razor Blade Refills, 8 Count (6 ProGlide Power + 2 ProGlide Shield)",
    "source": "https://themarkdownshop.com/products/gillette-proglide-razor-blade-refills-8-ct",
    "price": 2004,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1899
      }
    ],
    "description": "A mixed box of Gillette ProGlide replacement cartridges: six ProGlide Power and two ProGlide Shield.",
    "features": [
      "8 cartridges in one box",
      "6 ProGlide Power cartridges",
      "2 ProGlide Shield cartridges"
    ]
  },
  {
    "id": 53,
    "aisle": 0,
    "name": "Degree Men Max Protection Antiperspirant Deodorant Spray, 4.8 oz, 4-Pack",
    "source": "https://themarkdownshop.com/products/degree-men-max-protection-antiperspirant-spray-4-8-oz-4-pack",
    "price": 1899,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 3400
      }
    ],
    "description": "Degree Men Max Protection dry spray protects against sweat, odor and stains in one. Four cans in Degree's own 4-pack.",
    "features": [
      "4 cans × 4.8 oz (19.2 oz total)",
      "3-in-1 protection: sweat, odor and stains",
      "Antiperspirant deodorant dry spray"
    ]
  },
  {
    "id": 54,
    "aisle": 0,
    "name": "Old Spice GentleMan's Blend Total Body Deodorant Spray, Cucumber + Avocado, 3.5 oz",
    "source": "https://themarkdownshop.com/products/old-spice-gentlemans-blend-total-body-spray-cucumber-avocado",
    "price": 1056,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 999
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1130
      }
    ],
    "description": "Old Spice GentleMan's Blend aluminum-free deodorant spray for the whole body, in a fresh cucumber and avocado scent. Buy one can or a 3-pack.",
    "features": [
      "3.5 oz can (3-pack = 3 cans, 10.5 oz total)",
      "Aluminum-free deodorant",
      "For use on the whole body"
    ],
    "pack": "Single"
  },
  {
    "id": 55,
    "aisle": 0,
    "name": "Veet Infini'Silk Pro IPL Hair Removal Device with 2 Refill Cartridges",
    "source": "https://themarkdownshop.com/products/veet-infinisilk-pro-ipl-hair-removal-device",
    "price": 3999,
    "checks": [],
    "description": "Veet Infini'Silk Pro is an IPL device for permanent hair reduction at home. This value pack includes refill cartridges.",
    "features": [
      "1 Infini'Silk Pro IPL device",
      "Value pack with 2 refill cartridges",
      "FDA cleared, designed for home treatment"
    ]
  },
  {
    "id": 56,
    "aisle": 0,
    "name": "Mando Whole Body Deodorant Spray, Bourbon Leather, 3.6 oz",
    "source": "https://themarkdownshop.com/products/mando-whole-body-deodorant-spray-bourbon-leather-3-6-oz",
    "price": 1056,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1000
      }
    ],
    "description": "Mando Whole Body Deodorant Spray is an aluminum-free deodorant for use anywhere on the body. Bourbon Leather scent.",
    "features": [
      "1 can, 3.6 oz",
      "Aluminum-free",
      "72-hour odor control"
    ]
  },
  {
    "id": 57,
    "aisle": 1,
    "name": "Mucinex Sinus Clear & Cool Saline Nasal Spray with Aloe and Menthol, Drug-Free, 2-in-1 Jet and Mist Nozzle, 4.5 oz",
    "source": "https://themarkdownshop.com/products/mucinex-sinus-clear-and-cool-saline-nasal-spray-4-5-oz",
    "price": 928,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 879
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 942
      }
    ],
    "description": "Mucinex Sinus Clear & Cool is a drug-free saline nasal spray with menthol and aloe. Its 2-in-1 nozzle has a Power-Jet and a Gentle-Mist setting.",
    "features": [
      "1 spray, 4.5 oz (127 g)",
      "Drug-free saline",
      "With menthol and aloe"
    ]
  },
  {
    "id": 58,
    "aisle": 1,
    "name": "Nicorette Mini Nicotine Lozenges, 2 mg, Peppermint, 81 Count",
    "source": "https://themarkdownshop.com/products/nicorette-mini-lozenges-2mg-peppermint-81-ct",
    "price": 2849,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2999
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 3124
      }
    ],
    "description": "Nicorette Mini 2 mg nicotine lozenges, a stop-smoking aid in a peppermint flavor.",
    "features": [
      "81 lozenges per pack",
      "2 mg nicotine per lozenge (nicotine polacrilex)",
      "Mini size, peppermint flavor"
    ]
  },
  {
    "id": 59,
    "aisle": 1,
    "name": "Nicorette Mini Nicotine Lozenges 2 mg, Peppermint, 20 Count",
    "source": "https://themarkdownshop.com/products/nicorette-mini-lozenges-2-mg-peppermint-20-count",
    "price": 1050,
    "checks": [],
    "description": "Nicorette Mini lozenges are a stop smoking aid. Each pack holds 20 peppermint lozenges. Choose one pack or a 3-pack.",
    "features": [
      "Single: 1 pack, 20 lozenges",
      "3-Pack: 3 packs, 60 lozenges total",
      "Active ingredient: nicotine polacrilex 2 mg per lozenge"
    ],
    "pack": "Single"
  },
  {
    "id": 60,
    "aisle": 1,
    "name": "Durex Pleasure Pack Assorted Lubricated Latex Condoms, Regular Fit, 3 Count",
    "source": "https://themarkdownshop.com/products/durex-pleasure-pack-latex-condoms-3-count",
    "price": 632,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 599
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 699
      }
    ],
    "description": "The Durex Pleasure Pack has three assorted lubricated natural latex condoms in a regular fit.",
    "features": [
      "3 condoms: 1 Extra Sensitive Thin, 1 Extra Sensitive Stimulating, 1 Performax Intense",
      "Natural latex, lubricated",
      "Regular fit"
    ]
  },
  {
    "id": 61,
    "aisle": 2,
    "name": "Maybelline Sky High Mascara, Blackest Black, 3-Pack",
    "source": "https://themarkdownshop.com/products/maybelline-sky-high-mascara-blackest-black-3-pack",
    "price": 2755,
    "checks": [],
    "description": "Maybelline Lash Sensational Sky High mascara in Blackest Black. This pack has 3 tubes.",
    "features": [
      "3 tubes, 7.2 mL (0.24 fl oz) each",
      "Shade: Blackest Black"
    ]
  },
  {
    "id": 62,
    "aisle": 2,
    "name": "NYX Lip IV Hydrating Gloss Stain, 3-Pack",
    "source": "https://themarkdownshop.com/products/nyx-lip-iv-hydrating-gloss-stain-3-pack",
    "price": 1800,
    "checks": [],
    "description": "NYX Professional Makeup Lip IV is a hydrating gloss stain. This pack has 3 glosses in assorted shades.",
    "features": [
      "3 gloss stains, assorted shades",
      "Hydrating formula"
    ]
  },
  {
    "id": 65,
    "aisle": 2,
    "name": "Edge+ Sensitive Face Wash for Men, 4 fl oz",
    "source": "https://themarkdownshop.com/products/edge-sensitive-face-wash-4-oz",
    "price": 695,
    "checks": [],
    "description": "Edge+ Sensitive Face Wash is a lathering face wash that gently cleanses for fresh, clean-feeling skin.",
    "features": [
      "1 tube, 4 fl oz",
      "Lathering formula for sensitive skin",
      "Step 1, Cleanse, in the Edge+ men's grooming system"
    ]
  },
  {
    "id": 66,
    "aisle": 2,
    "name": "Bioré UV Aqua Rich Weightless Moisturizer SPF 50 Sunscreen, 1.7 fl oz, 3-Pack",
    "source": "https://themarkdownshop.com/products/biore-uv-aqua-rich-spf-50-moisturizer-1-7-oz-3-pack",
    "price": 3795,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 4491
      }
    ],
    "description": "Bioré UV Aqua Rich is a moisturizer and broad spectrum SPF 50 sunscreen in one, with a weightless feel.",
    "features": [
      "3 tubes, 1.7 fl oz (50 mL) each",
      "Broad spectrum SPF 50",
      "Weightless daily moisturizer"
    ]
  },
  {
    "id": 67,
    "aisle": 3,
    "name": "SheaMoisture Lavender Calming Creme Body Scrub, 11.3 oz",
    "source": "https://themarkdownshop.com/products/sheamoisture-lavender-creme-body-scrub-11-3-oz",
    "price": 1056,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1000
      }
    ],
    "description": "SheaMoisture Lavender Calming Creme Body Scrub, made with fair trade shea butter.",
    "features": [
      "1 jar, 11.3 oz (320 g)",
      "Lavender scent",
      "With fair trade shea butter"
    ]
  },
  {
    "id": 68,
    "aisle": 3,
    "name": "J.R. Watkins Foaming Hand Soap, Lemon, 1.6 fl oz Travel Size, 3-Pack",
    "source": "https://themarkdownshop.com/products/jr-watkins-foaming-hand-soap-lemon-travel-size-3-pack",
    "price": 850,
    "checks": [],
    "description": "J.R. Watkins foaming hand soap in Lemon, in travel-size pump bottles. This pack has 3 bottles.",
    "features": [
      "3 bottles, 1.6 fl oz (48 mL) each",
      "Lemon scent",
      "Foaming pump"
    ]
  },
  {
    "id": 70,
    "aisle": 4,
    "name": "Oral-B Glide Threader Floss, 30 Count, 4-Pack",
    "source": "https://themarkdownshop.com/products/oral-b-glide-threader-floss-30-ct-4-pack",
    "price": 2676,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2543
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2537
      }
    ],
    "description": "Oral-B Glide threader floss has a stiff threader end that slips under braces, bridges and implants. This 4-pack gives you 120 single-use strands.",
    "features": [
      "4 boxes × 30 strands (120 total)",
      "Stiff threader end for braces, bridges and implants",
      "Single-use floss strands"
    ]
  },
  {
    "id": 71,
    "aisle": 5,
    "name": "Clorox Disinfecting Mist Refill, Lemongrass Mandarin, 16 fl oz, 2-Pack",
    "source": "https://themarkdownshop.com/products/clorox-disinfecting-mist-refill-lemongrass-mandarin-16-fl-oz-2-pack",
    "price": 1800,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2574
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1895
      }
    ],
    "description": "Clorox Disinfecting Mist multi-surface refill in Lemongrass Mandarin. Kills 99.9% of bacteria and viruses, as stated on the label. This pack has 2 bottles.",
    "features": [
      "2 refill bottles, 16 fl oz (473 mL) each",
      "Lemongrass Mandarin scent"
    ]
  },
  {
    "id": 72,
    "aisle": 5,
    "name": "Great Value Duster Refills, 12 Count",
    "source": "https://themarkdownshop.com/products/great-value-duster-refills-12-count",
    "price": 1420,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1495
      }
    ],
    "description": "Great Value duster refills with fibers that trap dirt, dust and hair. Choose 2 boxes or a 4-box case.",
    "features": [
      "12 refills per box",
      "2-pack = 24 refills; 4-pack = 48 refills",
      "Traps dirt, dust and hair"
    ],
    "pack": "2-pack"
  },
  {
    "id": 73,
    "aisle": 5,
    "name": "Cascade Platinum Dishwasher Cleaner, Fresh Scent, 8 Count",
    "source": "https://themarkdownshop.com/products/cascade-platinum-dishwasher-cleaner-8-count",
    "price": 1887,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1996
      }
    ],
    "description": "Cascade Platinum dishwasher cleaner in Fresh Scent. One pouch per cleaning.",
    "features": [
      "8 pouches, 1 cleaner each",
      "Fresh Scent"
    ]
  },
  {
    "id": 76,
    "aisle": 5,
    "name": "Cuisinart 5-Speed Hand Mixer with Whisk and Storage Case, HM-300, White",
    "source": "https://themarkdownshop.com/products/cuisinart-5-speed-hand-mixer-hm-300-white",
    "price": 4084,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 4299
      }
    ],
    "description": "The Cuisinart HM-300 is a lightweight 5-speed hand mixer with an ergonomic handle and a storage case.",
    "features": [
      "1 hand mixer, white, model HM-300",
      "Beaters and whisk",
      "Storage case"
    ]
  },
  {
    "id": 77,
    "aisle": 5,
    "name": "Green Mountain Coffee Roasters Pumpkin Spice Coffee K-Cup Pods, Light Roast, 10 Count, 6-Pack (60 Pods)",
    "source": "https://themarkdownshop.com/products/green-mountain-pumpkin-spice-k-cup-pods-60-count",
    "price": 2395,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 17 · 8:30am",
        "price": 5694
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2695
      }
    ],
    "description": "Green Mountain Coffee Roasters Pumpkin Spice is a light roast coffee with cinnamon and nutmeg flavor, in genuine K-Cup pods for Keurig brewers.",
    "features": [
      "6 boxes × 10 pods (60 K-Cup pods total)",
      "3.3 oz (94 g) per box",
      "Light roast, caffeinated"
    ]
  },
  {
    "id": 78,
    "aisle": 5,
    "name": "Nylabone Broth Bones Beef Flavor Dog Chew Treats, 60 Count, 2.6 lb",
    "source": "https://themarkdownshop.com/products/nylabone-broth-bones-beef-dog-treats-60-count",
    "price": 2123,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2235
      }
    ],
    "description": "Nylabone Broth Bones are beef flavor dog chew treats made with real beef bone broth.",
    "features": [
      "60 treats, 2.6 lb bag",
      "Made with real beef bone broth",
      "No corn, chicken or wheat"
    ]
  },
  {
    "id": 79,
    "aisle": 5,
    "name": "HotHands Body & Hand Super Warmers, 20 Count",
    "source": "https://themarkdownshop.com/products/hothands-body-hand-super-warmers-20-count",
    "price": 1841,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2056
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1969
      }
    ],
    "description": "HotHands Body & Hand Super Warmers are air-activated and ready to use. This pack has 20 warmers.",
    "features": [
      "20 warmers, each in its own pack",
      "Up to 18 hours of heat",
      "Air-activated, odorless, natural heat"
    ]
  },
  {
    "id": 80,
    "aisle": 5,
    "name": "Rayovac 8-Bay USB Battery Charger for AA and AAA Rechargeable Batteries",
    "source": "https://themarkdownshop.com/products/rayovac-8-bay-usb-battery-charger",
    "price": 1420,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1495
      }
    ],
    "description": "Rayovac 8-bay USB charger for NiMH AA and AAA rechargeable batteries, with automatic shut-off.",
    "features": [
      "Charges up to 8 AA or AAA NiMH batteries",
      "Charges by USB, cable included",
      "Automatic shut-off"
    ]
  },
  {
    "id": 81,
    "aisle": 5,
    "name": "Dixie Plastic Coffee Stirrers, 5.5 in, 10,000 Count (10 Boxes of 1,000)",
    "source": "https://themarkdownshop.com/products/dixie-plastic-coffee-stirrers-5-5-inch-10000-ct",
    "price": 3795,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 3995
      }
    ],
    "description": "Dixie 5.5-inch plastic stir sticks for coffee and drinks, packed for offices, break rooms and food service.",
    "features": [
      "10 boxes × 1,000 stirrers (10,000 total)",
      "5.5 in plastic stirrers",
      "For coffee, tea and mixed drinks"
    ]
  },
  {
    "id": 82,
    "aisle": 5,
    "name": "Clorox Disinfecting Mist Refill, Eucalyptus Peppermint, 16 fl oz",
    "source": "https://themarkdownshop.com/products/clorox-disinfecting-mist-refill-eucalyptus-peppermint-16-fl-oz",
    "price": 1285,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 1217
      },
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1295
      }
    ],
    "description": "Clorox Disinfecting Mist multi-surface refill in Eucalyptus Peppermint. Kills 99.9% of bacteria and viruses, as stated on the label.",
    "features": [
      "1 refill bottle, 16 fl oz (473 mL)",
      "Eucalyptus Peppermint scent"
    ]
  },
  {
    "id": 84,
    "aisle": 6,
    "name": "What Do You Meme? Family Meme Night Card Game, Ages 10+",
    "source": "https://themarkdownshop.com/products/family-meme-night-card-game",
    "price": 1610,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 1695
      }
    ],
    "description": "In Family Meme Night, players match a caption card to the photo card, and a rotating judge picks the winner each round.",
    "features": [
      "150 cards: 120 caption cards, 30 photo cards",
      "3 or more players",
      "Ages 10+"
    ]
  }
];
const variants = [
  {
    "id": 114,
    "aisle": 0,
    "name": "Gillette SkinGuard Men's Razor Blade Refills, 4 Count · 2-pack (8 refills)",
    "source": "https://themarkdownshop.com/products/gillette-skinguard-razor-blade-refills-4-ct?variant=68304718266678",
    "price": 2275,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 2395
      }
    ],
    "pack": "2-pack (8 refills)",
    "parent": 14
  },
  {
    "id": 129,
    "aisle": 1,
    "name": "Flonase Sensimist 24Hr Allergy Relief Nasal Spray, 72 Sprays · 2-pack",
    "source": "https://themarkdownshop.com/products/flonase-sensimist-24hr-allergy-relief-72-sprays?variant=68304718823734",
    "price": 3321,
    "checks": [
      {
        "store": "Walmart",
        "checked": "Dec 18 · 9:07am",
        "price": 3498
      }
    ],
    "pack": "2-pack",
    "parent": 29
  },
  {
    "id": 138,
    "aisle": 1,
    "name": "K-Y UltraGel Water-Based Personal Lubricant, 4.5 fl oz · 2-Pack",
    "source": "https://themarkdownshop.com/products/k-y-ultragel-water-based-lubricant-4-5-fl-oz?variant=68372786053430",
    "price": 2377,
    "checks": [
      {
        "store": "Amazon",
        "checked": "Dec 18 · 9:09am",
        "price": 2502
      }
    ],
    "pack": "2-Pack",
    "parent": 38
  },
  {
    "id": 154,
    "aisle": 0,
    "name": "Old Spice GentleMan's Blend Total Body Deodorant Spray, Cucumber + Avocado, 3.5 oz · 3-pack",
    "source": "https://themarkdownshop.com/products/old-spice-gentlemans-blend-total-body-spray-cucumber-avocado?variant=68304718725430",
    "price": 1899,
    "checks": [],
    "pack": "3-pack",
    "parent": 54
  },
  {
    "id": 159,
    "aisle": 1,
    "name": "Nicorette Mini Nicotine Lozenges 2 mg, Peppermint, 20 Count · 3-Pack",
    "source": "https://themarkdownshop.com/products/nicorette-mini-lozenges-2-mg-peppermint-20-count?variant=68372786151734",
    "price": 2836,
    "checks": [],
    "pack": "3-Pack",
    "parent": 59
  },
  {
    "id": 172,
    "aisle": 5,
    "name": "Great Value Duster Refills, 12 Count · 4-pack",
    "source": "https://themarkdownshop.com/products/great-value-duster-refills-12-count?variant=68304723214646",
    "price": 2690,
    "checks": [],
    "pack": "4-pack",
    "parent": 72
  }
];
