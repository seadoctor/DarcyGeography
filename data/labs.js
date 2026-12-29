window.GeoApp = window.GeoApp || {};
window.GeoApp.LABS = {
  "climateCities": [
    {
      "id": "london",
      "name": "London, England",
      "lat": "52°N 0°",
      "elev": "24 m",
      "zone": "Temperate Maritime",
      "avgTemp": 10.1,
      "totalPrecip": 610,
      "hemisphere": "Northern",
      "temps": [
        4,
        5,
        6,
        9,
        12,
        15,
        17,
        17,
        14,
        10,
        7,
        5
      ],
      "precip": [
        49,
        39,
        39,
        41,
        47,
        48,
        59,
        60,
        52,
        65,
        59,
        51
      ],
      "summary": "Mild winters (4°C), cool summers (17°C), small temperature range (13°C), and steady rainfall all year (39–65 mm/month) due to the Gulf Stream and ocean proximity.",
      "quiz": {
        "q": "What is the annual temperature range (highest minus lowest monthly average) in London?",
        "options": [
          "10.1°C",
          "13°C (17°C − 4°C)",
          "17°C",
          "21°C"
        ],
        "ans": 1,
        "exp": "Highest average is 17°C (Jul/Aug) and lowest is 4°C (Jan). 17 − 4 = 13°C—a small range typical of a maritime climate."
      }
    },
    {
      "id": "singapore",
      "name": "Singapore",
      "lat": "1°N 105°E",
      "elev": "16 m",
      "zone": "Equatorial (Tropical Rainforest)",
      "avgTemp": 26.8,
      "totalPrecip": 2150,
      "hemisphere": "Northern (Equatorial)",
      "temps": [
        26,
        26,
        27,
        27,
        28,
        27,
        27,
        27,
        27,
        27,
        26,
        26
      ],
      "precip": [
        198,
        154,
        171,
        141,
        158,
        140,
        145,
        143,
        177,
        167,
        252,
        304
      ],
      "summary": "Consistently hot year-round (26–28°C, range just 2°C) with heavy rainfall every month (>140 mm) caused by concentrated equatorial sunlight and rising Hadley Cell air.",
      "quiz": {
        "q": "Why does Singapore stay 26–28°C with over 2,100 mm of rain all year?",
        "options": [
          "High altitude and sinking Polar Cell air",
          "Concentrated solar radiation at 1°N causing warm air to rise, cool and condense (Hadley Cell)",
          "Cold ocean currents from the Arctic",
          "Rain shadow effect from nearby mountains"
        ],
        "ans": 1,
        "exp": "At 1°N (Equator), solar radiation is concentrated all year, driving intense convectional rising air (low pressure) and heavy rainfall."
      }
    },
    {
      "id": "cairo",
      "name": "Cairo, Egypt",
      "lat": "30°N 31°E",
      "elev": "23 m",
      "zone": "Arid (Hot Desert)",
      "avgTemp": 21.7,
      "totalPrecip": 25,
      "hemisphere": "Northern",
      "temps": [
        14,
        15,
        17,
        21,
        25,
        27,
        28,
        28,
        26,
        24,
        19,
        15
      ],
      "precip": [
        5,
        4,
        4,
        2,
        1,
        0,
        0,
        0,
        0,
        1,
        3,
        6
      ],
      "summary": "Hot summers (28°C), mild winters (14°C), and extreme aridity (only 25 mm/year; 0 mm Jun–Sep) because sinking air at 30°N creates permanent high pressure.",
      "quiz": {
        "q": "Why does Cairo (30°N) receive only 25 mm of rain in an entire year?",
        "options": [
          "Cool dry air sinks at 30°N (Hadley/Ferrel boundary), creating high pressure with no clouds",
          "It is too cold for water to evaporate",
          "Prevailing winds bring too much relief rainfall",
          "It sits in the Southern Hemisphere"
        ],
        "ans": 0,
        "exp": "At ~30°N, air descending from the top of the Hadley Cell warms and dries as it sinks, preventing cloud formation and creating hot deserts."
      }
    },
    {
      "id": "calgary",
      "name": "Calgary, Canada",
      "lat": "51°N 114°W",
      "elev": "1,045 m",
      "zone": "Continental / Snow",
      "avgTemp": 4.4,
      "totalPrecip": 419,
      "hemisphere": "Northern",
      "temps": [
        -7,
        -5,
        -2,
        5,
        10,
        14,
        17,
        16,
        11,
        5,
        -2,
        -7
      ],
      "precip": [
        9,
        9,
        18,
        25,
        57,
        94,
        66,
        57,
        45,
        15,
        13,
        10
      ],
      "summary": "At almost the exact same latitude as London (51°N vs 52°N), Calgary drops to -7°C in winter (range 24°C) because it is far inland (continentality) and high up (1,045 m altitude)!",
      "quiz": {
        "q": "Calgary (51°N) is at the same latitude as London (52°N), yet its January average is -7°C vs London's +4°C. Which TWO factors best explain this?",
        "options": [
          "Equatorial heating & Trade Winds",
          "Continentality (far inland, no warm ocean) & High Altitude (1,045 m)",
          "Tropical Continental air & Volcanoes",
          "ITCZ movement & Polar Maritime air"
        ],
        "ans": 1,
        "exp": "Land cools far faster than oceans (Continentality) AND Calgary sits at 1,045 m altitude (cooling air by ~1°C per 100 m), plus it lacks the Gulf Stream."
      }
    },
    {
      "id": "darwin",
      "name": "Darwin, Australia",
      "lat": "12°S 131°E",
      "elev": "35 m",
      "zone": "Tropical Wet-Dry (Monsoon)",
      "avgTemp": 27.6,
      "totalPrecip": 1707,
      "hemisphere": "Southern",
      "temps": [
        28,
        28,
        28,
        29,
        27,
        25,
        25,
        26,
        28,
        29,
        29,
        29
      ],
      "precip": [
        437,
        343,
        342,
        85,
        29,
        2,
        1,
        8,
        19,
        76,
        131,
        234
      ],
      "summary": "Hot all year (25–29°C) with extreme rainfall seasonality: torrential rain Dec–Mar (437 mm in Jan when ITCZ moves south) and almost zero rain Jun–Aug (1 mm in Jul).",
      "quiz": {
        "q": "How can you tell from the climate graph alone that Darwin is in the Southern Hemisphere?",
        "options": [
          "It rains every month equally",
          "Its coolest (and driest) months are June–July, while peak heat/wet season occurs in Dec–Feb",
          "Temperatures drop below 0°C in July",
          "Total rainfall is below 300 mm"
        ],
        "ans": 1,
        "exp": "In the Southern Hemisphere, winter occurs in June–August (coolest dip at 25°C) and summer/ITCZ wet season peaks in Dec–Mar."
      }
    },
    {
      "id": "rome",
      "name": "Rome, Italy",
      "lat": "42°N 13°E",
      "elev": "20 m",
      "zone": "Mediterranean",
      "avgTemp": 16.4,
      "totalPrecip": 792,
      "hemisphere": "Northern",
      "temps": [
        9,
        9,
        11,
        14,
        18,
        22,
        25,
        25,
        22,
        18,
        14,
        11
      ],
      "precip": [
        81,
        63,
        70,
        56,
        53,
        36,
        18,
        28,
        61,
        118,
        111,
        98
      ],
      "summary": "Classic Mediterranean pattern: hot, dry summers (25°C, only 18 mm in July) and mild, wetter autumn/winters (9–11°C, 81–118 mm Oct–Jan).",
      "quiz": {
        "q": "Which distinct seasonal pattern defines a Mediterranean climate graph like Rome?",
        "options": [
          "Wettest in summer, bone dry in winter",
          "Hot dry summers paired with mild, wetter winters",
          "Below freezing for 6 months of the year",
          "Constant 27°C with >150 mm every month"
        ],
        "ans": 1,
        "exp": "Notice the 'opposite curves': temperature peaks in Jul/Aug (25°C) right when rainfall dips to its lowest (18–28 mm)."
      }
    }
  ],
  "ukAirMasses": [
    {
      "id": "pm",
      "name": "Polar Maritime (Pm)",
      "dir": "NW",
      "origin": "Greenland / North Atlantic & Arctic Sea",
      "weather": "Cold, wet air bringing cold, showery weather (especially to NW Scotland & western hills).",
      "color": "#2B6CB0"
    },
    {
      "id": "am",
      "name": "Arctic Maritime (Am)",
      "dir": "N",
      "origin": "Arctic Ocean / North Pole",
      "weather": "Very cold, wet air that brings heavy snow to northern and eastern UK in winter.",
      "color": "#1A365D"
    },
    {
      "id": "pc",
      "name": "Polar Continental (Pc)",
      "dir": "E / NE",
      "origin": "Central Europe / Siberia",
      "weather": "Dry air crossing land: brings hot, dry spells in summer, and freezing temperatures + snow showers in winter.",
      "color": "#5A67D8"
    },
    {
      "id": "tc",
      "name": "Tropical Continental (Tc)",
      "dir": "SE",
      "origin": "North Africa / Sahara Desert",
      "weather": "Hot, dry air bringing heatwaves and drought risk to South-East England in summer.",
      "color": "#C85A32"
    },
    {
      "id": "tm",
      "name": "Tropical Maritime (Tm)",
      "dir": "SW",
      "origin": "Warm Atlantic Ocean (Caribbean/Azores)",
      "weather": "The UK's most common prevailing air mass: warm, moist air bringing cloud, mild temperatures, and heavy rain to the West.",
      "color": "#1E6B52"
    }
  ],
  "dtmStages": [
    {
      "stage": 1,
      "name": "Stage 1 · High Stationary",
      "br": "Very High (35+)",
      "dr": "Very High (35+)",
      "ni": "Close to 0 (Fluctuating)",
      "why": "Pre-industrial societies. High infant mortality, disease, famine, and lack of contraception keep both rates very high. Few remote indigenous tribes remain here."
    },
    {
      "stage": 2,
      "name": "Stage 2 · Early Expanding",
      "br": "High (28–45)",
      "dr": "Falls Rapidly (6–15)",
      "ni": "Very High (+15 to +35)",
      "why": "Population Explosion! Basic healthcare, vaccines, clean water, and improved food supply slash death rates, while large families remain traditional (e.g., Niger, Chad)."
    },
    {
      "stage": 3,
      "name": "Stage 3 · Late Expanding",
      "br": "Falling (13–27)",
      "dr": "Low (5–9)",
      "ni": "Moderate (+6 to +15)",
      "why": "Slowing Growth. Urbanisation, girls' education, access to contraception, and higher child survival encourage smaller families (e.g., India, Nepal, Bangladesh, Vietnam)."
    },
    {
      "stage": 4,
      "name": "Stage 4 · Low Stationary",
      "br": "Low (9–12)",
      "dr": "Low (7–11)",
      "ni": "Low / Stable (0 to +4)",
      "why": "Zero/Slow Growth. High living standards, career-focused women, and high cost of raising children keep birth rates low (e.g., UK, USA, Argentina, Australia, Brazil)."
    },
    {
      "stage": 5,
      "name": "Stage 5 · Natural Decline",
      "br": "Very Low (5–8)",
      "dr": "Rising Slightly (8–14)",
      "ni": "Negative (−1 to −8)",
      "why": "Natural Decline. Ageing population means more elderly people dying than babies being born (e.g., Japan, Germany, China)."
    }
  ],
  "dtmCountries": [
    {
      "id": 1,
      "name": "United Kingdom",
      "region": "Europe",
      "income": "High Income",
      "br": 10,
      "dr": 10,
      "ni": 0,
      "stage": [
        4
      ]
    },
    {
      "id": 2,
      "name": "Niger",
      "region": "Sub-Saharan Africa",
      "income": "Low Income",
      "br": 42,
      "dr": 9,
      "ni": 33,
      "stage": [
        2
      ]
    },
    {
      "id": 3,
      "name": "Brazil",
      "region": "South America",
      "income": "Upper-Middle",
      "br": 12,
      "dr": 7,
      "ni": 5,
      "stage": [
        4,
        3
      ]
    },
    {
      "id": 4,
      "name": "Japan",
      "region": "East Asia",
      "income": "High Income",
      "br": 6,
      "dr": 13,
      "ni": -7,
      "stage": [
        5
      ]
    },
    {
      "id": 5,
      "name": "India",
      "region": "South Asia",
      "income": "Lower-Middle",
      "br": 16,
      "dr": 7,
      "ni": 9,
      "stage": [
        3
      ]
    },
    {
      "id": 6,
      "name": "Chad",
      "region": "Sub-Saharan Africa",
      "income": "Low Income",
      "br": 43,
      "dr": 11,
      "ni": 32,
      "stage": [
        2
      ]
    },
    {
      "id": 7,
      "name": "Germany",
      "region": "Europe",
      "income": "High Income",
      "br": 8,
      "dr": 12,
      "ni": -4,
      "stage": [
        5
      ]
    },
    {
      "id": 8,
      "name": "Nepal",
      "region": "South Asia",
      "income": "Lower-Middle",
      "br": 19,
      "dr": 6,
      "ni": 13,
      "stage": [
        3
      ]
    },
    {
      "id": 9,
      "name": "United States",
      "region": "North America",
      "income": "High Income",
      "br": 11,
      "dr": 9,
      "ni": 2,
      "stage": [
        4
      ]
    },
    {
      "id": 10,
      "name": "Bangladesh",
      "region": "South Asia",
      "income": "Lower-Middle",
      "br": 16,
      "dr": 6,
      "ni": 10,
      "stage": [
        3
      ]
    },
    {
      "id": 11,
      "name": "Cambodia",
      "region": "Southeast Asia",
      "income": "Lower-Middle",
      "br": 19,
      "dr": 6,
      "ni": 13,
      "stage": [
        3
      ]
    },
    {
      "id": 12,
      "name": "China",
      "region": "East Asia",
      "income": "Upper-Middle",
      "br": 7,
      "dr": 8,
      "ni": -1,
      "stage": [
        5
      ]
    },
    {
      "id": 13,
      "name": "Australia",
      "region": "Oceania",
      "income": "High Income",
      "br": 12,
      "dr": 7,
      "ni": 5,
      "stage": [
        4,
        3
      ]
    },
    {
      "id": 14,
      "name": "Argentina",
      "region": "South America",
      "income": "Upper-Middle",
      "br": 12,
      "dr": 8,
      "ni": 4,
      "stage": [
        4
      ]
    },
    {
      "id": 15,
      "name": "Vietnam",
      "region": "Southeast Asia",
      "income": "Lower-Middle",
      "br": 14,
      "dr": 6,
      "ni": 8,
      "stage": [
        3
      ]
    }
  ],
  "africaFactors": [
    {
      "type": "Physical",
      "title": "Sahara & Ocean Isolation",
      "detail": "The vast Sahara Desert, Sahel, and surrounding oceans cut off Sub-Saharan Africa from early trade, technology, and idea-sharing networks across Eurasia."
    },
    {
      "type": "Physical",
      "title": "Unnavigable Rivers (Rapids & Waterfalls)",
      "detail": "Most African rivers start on high plateaus and plunge sharply—e.g. the Zambezi River has white-water rapids and Victoria Falls, making inland cargo shipping impossible."
    },
    {
      "type": "Physical",
      "title": "Landlocked Countries & Shallow Seas",
      "detail": "Many African states (e.g., Chad, Niger, South Sudan) have no coastline; shallow coastal waters also limit natural deep-water harbours for global shipping."
    },
    {
      "type": "Physical",
      "title": "Challenging Climates & Difficult Farming",
      "detail": "Large areas of desert, rainforest, and swampland plus alternating droughts and floods make reliable food surpluses harder than in temperate Europe."
    },
    {
      "type": "Physical",
      "title": "Untameable Wildlife & Tropical Disease",
      "detail": "Unlike horses/donkeys in Eurasia, zebras could not be domesticated as beasts of burden; warm humid climates foster mosquitoes spreading malaria and yellow fever."
    },
    {
      "type": "Human",
      "title": "Colonial Exploitation & Raw-Material Economies",
      "detail": "European colonial powers extracted raw materials rather than building local factories, leaving newly independent states reliant on volatile, low-value exports."
    },
    {
      "type": "Human",
      "title": "Arbitrary Colonial Borders → Modern Conflict",
      "detail": "Straight-line colonial borders ignored existing ethnic and cultural groups, sparking post-independence civil wars that destroy infrastructure and deter investment."
    },
    {
      "type": "Human",
      "title": "Resource Curse, Corruption & Rapid Growth",
      "detail": "Over-reliance on a single resource fuels corruption and instability, while rapid Stage 2 population growth strains schools, hospitals, housing, and jobs."
    }
  ],
  "aidCases": [
    {
      "id": "sgr",
      "type": "Top-Down",
      "name": "Kenya's Standard Gauge Railway (SGR)",
      "location": "Mombasa to Nairobi, Kenya",
      "scale": "Large-scale infrastructure (Chinese loans, opened 2017)",
      "benefits": [
        "Faster, easier freight transport between Mombasa port and inland Nairobi boosts trade and exports.",
        "Created construction and operational jobs for Kenyan workers.",
        "Quicker passenger travel connects people to urban employment opportunities."
      ],
      "whyEffective": "Provides long-term national transport infrastructure linking a major port to the capital city.",
      "consideration": "Extremely expensive: massive Chinese loan repayments create heavy national debt, diverting government funds away from healthcare and education."
    },
    {
      "id": "dam",
      "type": "Top-Down",
      "name": "Sardar Sarovar Dam",
      "location": "River Narmada, Gujarat, Western India",
      "scale": "Large-scale multi-purpose dam (Indian government)",
      "benefits": [
        "Canal network irrigates drought-prone farmland, raising crop yields and farmer incomes.",
        "Supplies safe drinking water to thousands of villages and towns.",
        "Generates up to 1,450 MW of clean hydroelectric power (HEP) for homes and industry."
      ],
      "whyEffective": "Tackles water supply, food production, energy, and employment simultaneously at massive scale.",
      "consideration": "Over 32,000 families were affected and required relocation/rehabilitation—large top-down projects can harm local communities even while helping others."
    },
    {
      "id": "hipc",
      "type": "Top-Down",
      "name": "HIPC Debt Relief Initiative",
      "location": "36 Developing Countries (mainly Africa)",
      "scale": "International financial aid (World Bank & IMF, 1996)",
      "benefits": [
        "Cancels/reduces existing debts rather than lending more, freeing budgets for hospitals, doctors, and medicines.",
        "Increases government investment in schools, teachers, and poverty reduction.",
        "Allows countries to fund their own infrastructure and development plans."
      ],
      "whyEffective": "Tackles a root structural barrier—36 poorest nations reached full debt relief.",
      "consideration": "Does not automatically guarantee development: governments must spend savings wisely and avoid accumulating fresh debt."
    },
    {
      "id": "nets",
      "type": "Top-Down",
      "name": "Nets for Life (Malaria Prevention)",
      "location": "Sub-Saharan Africa (e.g., Nigeria, Ghana)",
      "scale": "International health aid + local partners",
      "benefits": [
        "Long-lasting insecticide-treated nets drastically cut mosquito bites and malaria deaths (especially children & pregnant women).",
        "Healthier children attend school regularly; adults lose fewer working days to illness.",
        "One Nigerian programme distributed >930,000 nets benefiting over 2 million people."
      ],
      "whyEffective": "Low-cost, high-impact disease prevention paired with community education on proper use.",
      "consideration": "Nets must be used properly, replaced when torn or worn out, and paired with wider malaria treatments."
    },
    {
      "id": "wateraid",
      "type": "Bottom-Up",
      "name": "WaterAid (Arusha Water Project)",
      "location": "Tanzania, Bangladesh & Ethiopia",
      "scale": "Community-based charity aid",
      "benefits": [
        "Storage tanks, pipes, and public taps across 5 villages slash waterborne diseases (cholera, diarrhoea).",
        "Children—especially girls—no longer spend hours fetching water and can attend school.",
        "Adults gain extra time to work; >23,000 people reached by hygiene/handwashing campaigns."
      ],
      "whyEffective": "Locals help decide locations and are trained to manage and maintain systems, reducing outside dependence.",
      "consideration": "Pumps, pipes, and taps require regular maintenance—communities need ongoing repair skills and spare-part funds."
    },
    {
      "id": "goataid",
      "type": "Bottom-Up",
      "name": "Goat Aid",
      "location": "Rural Malawi, South-East Africa",
      "scale": "Small-scale livestock & agricultural aid",
      "benefits": [
        "Goats supply milk (nutrition) and meat, strengthening household food security.",
        "Selling milk and offspring raises family income and builds drought resilience if crops fail.",
        "Families pass young goats on to neighbours, multiplying community impact."
      ],
      "whyEffective": "Low-cost and self-sustaining: unlike one-off food aid, goats reproduce and build self-sufficiency.",
      "consideration": "Families still need animal feed, water, and veterinary care; severe drought or livestock disease can threaten success."
    },
    {
      "id": "actionaid",
      "type": "Bottom-Up",
      "name": "ActionAid (Supporting Women Farmers)",
      "location": "Eastern Kenya & developing countries",
      "scale": "Community-led charity training",
      "benefits": [
        "Teaches sustainable, drought-adapted farming methods that boost crop yields despite erratic rain.",
        "Promotes gender equality by encouraging women into community leadership and decision-making.",
        "Builds lasting climate resilience using skills locals keep long after the charity leaves."
      ],
      "whyEffective": "Addresses locally chosen priorities rather than imposing outside plans; empowering women uplifts whole families.",
      "consideration": "Results take time to show, and poor farmers may still struggle to afford quality seeds or tools without financial support."
    },
    {
      "id": "sanddams",
      "type": "Bottom-Up",
      "name": "Sand Dams (SASOL)",
      "location": "Kitui County, South-East Kenya",
      "scale": "Small-scale community-built infrastructure",
      "benefits": [
        "Concrete barriers across seasonal riverbeds trap sand & store water underground—cutting evaporation.",
        "Provides dry-season water for drinking, irrigation, livestock, and hygiene.",
        "Reduced household water-collection distance by ~1.7 km on average, freeing girls for school."
      ],
      "whyEffective": "Inexpensive, uses local labour/materials, fosters local ownership, and prevents evaporation losses seen in open reservoirs.",
      "consideration": "Only works in specific physical environments (seasonal sandy riverbeds) and requires proper siting and maintenance."
    }
  ]
};
