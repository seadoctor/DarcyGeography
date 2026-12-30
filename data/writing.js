window.GeoApp = window.GeoApp || {};
window.GeoApp.WRITING = [
  {
    "id": "w_uk_climate_4m",
    "day": 2,
    "unit": 1,
    "topic": "pressure_uk",
    "marks": 4,
    "badge": "Exact Unit 1 Assessment Q2",
    "prompt": "Explain two factors that influence the UK's climate. (4 marks)",
    "guidance": "Give TWO distinct points (1 mark each) with a clear causal explanation for each one (1 mark each). Use connectives like 'because', 'therefore', or 'as a result'.",
    "scaffolds": [
      "Point 1 (e.g. Gulf Stream / Ocean Currents or Continentality): State the factor → explain HOW it warms or moderates UK temperatures.",
      "Point 2 (e.g. Prevailing SW Tropical Maritime winds / Relief / Latitude): State a second factor → explain HOW it shapes UK rainfall or regional warmth."
    ],
    "rubric": [
      {
        "label": "Factor 1 named (Gulf Stream / ocean current / continentality / latitude / air masses / relief)",
        "patterns": [
          "gulf stream",
          "ocean current",
          "thermohaline",
          "continentality",
          "distance from",
          "surrounded by",
          "sea",
          "ocean",
          "latitude",
          "air mass",
          "tropical maritime",
          "polar",
          "relief",
          "mountain",
          "prevailing wind"
        ],
        "example": "Point 1 (e.g. Gulf Stream / Ocean Currents or Continentality): State the factor → explain HOW it warms or moderates UK temperatures."
      },
      {
        "label": "Factor 2 (a second distinct climate control)",
        "patterns": [
          "second",
          "another",
          "also",
          "in addition",
          "furthermore",
          "however",
          "moreover",
          "rain shadow",
          "west",
          "south",
          "atlantic",
          "relief",
          "air mass",
          "gulf stream"
        ],
        "distinctGroups": [
          [
            "gulf stream",
            "warm current",
            "thermohaline",
            "ocean current"
          ],
          [
            "continentality",
            "surrounded by water",
            "surrounded by sea",
            "island",
            "distance from the sea",
            "distance from ocean"
          ],
          [
            "latitude",
            "equator",
            "north pole",
            "50",
            "52"
          ],
          [
            "air mass",
            "tropical maritime",
            "polar",
            "prevailing wind",
            "south-west",
            "atlantic"
          ],
          [
            "relief",
            "mountain",
            "altitude",
            "rain shadow",
            "pennines",
            "west coast"
          ]
        ],
        "minGroups": 2,
        "example": "Point 2 (e.g. Prevailing SW Tropical Maritime winds / Relief / Latitude): State a second factor → explain HOW it shapes UK rainfall or regional warmth."
      },
      {
        "label": "Process mechanism (heat transfer / warms / cools / rises / condenses / heats & cools slower)",
        "patterns": [
          "warm",
          "mild",
          "cool",
          "slower",
          "faster",
          "rise",
          "rising",
          "condens",
          "moist",
          "dry",
          "heat",
          "concentrated",
          "spread"
        ],
        "example": "Point 2 (e.g. Prevailing SW Tropical Maritime winds / Relief / Latitude): State a second factor → explain HOW it shapes UK rainfall or regional warmth."
      },
      {
        "label": "Causal connective (because / therefore / so / as a result / meaning)",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "due to",
          "leads to",
          "meaning",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "which means"
        ],
        "example": "Point 2 (e.g. Prevailing SW Tropical Maritime winds / Relief / Latitude): State a second factor → explain HOW it shapes UK rainfall or regional warmth."
      }
    ],
    "modelAnswer": "Firstly, the UK is warmed by the **Gulf Stream** (part of thermohaline circulation), a warm ocean current flowing north-east from the Gulf of Mexico across the Atlantic. **Because** this warm water releases heat to the air above it, the UK has much milder winters than other places at the same latitude (52°N) such as Calgary or Moscow. Secondly, the UK is an island surrounded by oceans (**continentality**) and receives prevailing **Tropical Maritime** winds from the south-west Atlantic. **As a result**, oceans heat up and cool down slower than land (preventing extreme temperatures), while moist Atlantic air is forced to rise over western uplands (**relief rainfall**), cooling and condensing so the west is much wetter than the sheltered east."
  },
  {
    "id": "w_gac_4m",
    "day": 3,
    "unit": 1,
    "topic": "circulation_zones",
    "marks": 4,
    "badge": "Exact Unit 1 Assessment Q3",
    "prompt": "Explain how the global atmospheric circulation creates tropical rainforests and hot deserts. (4 marks)",
    "guidance": "Give ONE clear point + explanation for tropical rainforests (2 marks) and ONE clear point + explanation for hot deserts (2 marks).",
    "scaffolds": [
      "Tropical Rainforests (0° Equator): Concentrated solar radiation → warm air RISES → low pressure → cools & condenses → heavy rainfall.",
      "Hot Deserts (~30° N/S): Air travels poleward in the Hadley Cell → cools & SINKS → high pressure → air warms/dries → no clouds or rainfall."
    ],
    "rubric": [
      {
        "label": "Equator (0°) rising air & low pressure",
        "patterns": [
          "equator",
          "0°",
          "0 degree",
          "rise",
          "rising",
          "rises",
          "low pressure"
        ],
        "example": "Tropical Rainforests (0° Equator): Concentrated solar radiation → warm air RISES → low pressure → cools & condenses → heavy rainfall."
      },
      {
        "label": "Cooling & condensation → heavy rain (Rainforest)",
        "patterns": [
          "cool",
          "condens",
          "cloud",
          "rain",
          "precipit",
          "rainforest"
        ],
        "example": "Hot Deserts (~30° N/S): Air travels poleward in the Hadley Cell → cools & SINKS → high pressure → air warms/dries → no clouds or rainfall."
      },
      {
        "label": "30° N/S sinking air & high pressure (Hadley Cell)",
        "patterns": [
          "30",
          "sink",
          "sinking",
          "sinks",
          "descend",
          "subside",
          "high pressure",
          "hadley"
        ],
        "example": "Hot Deserts (~30° N/S): Air travels poleward in the Hadley Cell → cools & SINKS → high pressure → air warms/dries → no clouds or rainfall."
      },
      {
        "label": "Dry / no clouds → Hot Desert + causal connective",
        "patterns": [
          "arid",
          "as a result",
          "because",
          "causing",
          "desert",
          "dry",
          "due to",
          "leads to",
          "meaning",
          "no cloud",
          "no rain",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "which means"
        ],
        "example": "Hot Deserts (~30° N/S): Air travels poleward in the Hadley Cell → cools & SINKS → high pressure → air warms/dries → no clouds or rainfall."
      }
    ],
    "modelAnswer": "**Tropical rainforests** form around the **Equator (0°)** because intense, concentrated solar radiation heats the ground, causing warm, moist air to **rise** and create **low pressure**. As this air rises in the **Hadley Cell**, it **cools and condenses** into thick clouds, bringing heavy daily rainfall needed for dense rainforests. In contrast, **hot deserts** form around **30° N and S** because the air that rose at the Equator travels poleward high in the atmosphere, cools, and **sinks** back down to Earth. This sinking air creates **high pressure** and warms as it descends, **therefore** preventing clouds from forming and leaving arid, cloudless conditions."
  },
  {
    "id": "w_uk_mild",
    "day": 1,
    "unit": 1,
    "topic": "climate_factors",
    "marks": 4,
    "badge": "Lesson 1 Challenge",
    "prompt": "Explain why London (52°N) has a much milder winter than Moscow (56°N) or Calgary (51°N), despite their similar latitude. (4 marks)",
    "guidance": "Refer to TWO climate factors from Lesson 1 (Continentality + Gulf Stream / Altitude) and explain the physics behind each.",
    "scaffolds": [
      "Factor 1 (Continentality): Coastal UK vs inland Moscow/Calgary—land heats and cools much faster than sea.",
      "Factor 2 (Gulf Stream / Altitude): Warm Atlantic current warms UK air (and Calgary is also 1,045 m high, cooling by ~1°C per 100 m)."
    ],
    "rubric": [
      {
        "label": "Continentality / distance from ocean",
        "patterns": [
          "continental",
          "inland",
          "coast",
          "island",
          "sea",
          "ocean"
        ],
        "example": "Factor 1 (Continentality): Coastal UK vs inland Moscow/Calgary—land heats and cools much faster than sea."
      },
      {
        "label": "Land heats & cools faster than water",
        "patterns": [
          "faster",
          "slower",
          "extreme",
          "moderate",
          "retain",
          "heat"
        ],
        "example": "Factor 2 (Gulf Stream / Altitude): Warm Atlantic current warms UK air (and Calgary is also 1,045 m high, cooling by ~1°C per 100 m)."
      },
      {
        "label": "Gulf Stream / warm ocean current (or Altitude)",
        "patterns": [
          "gulf stream",
          "warm current",
          "thermohaline",
          "altitude",
          "100m",
          "100 m",
          "higher"
        ],
        "example": "Factor 2 (Gulf Stream / Altitude): Warm Atlantic current warms UK air (and Calgary is also 1,045 m high, cooling by ~1°C per 100 m)."
      },
      {
        "label": "Causal connective",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "due to",
          "leads to",
          "meaning",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "which means"
        ],
        "example": "Factor 2 (Gulf Stream / Altitude): Warm Atlantic current warms UK air (and Calgary is also 1,045 m high, cooling by ~1°C per 100 m)."
      }
    ],
    "modelAnswer": "Firstly, **continentality** plays a major role: land heats up and cools down much faster than oceans. **Because** Moscow and Calgary lie far inland, they lose heat rapidly in winter (dropping to −7°C to −10°C), whereas London is moderated by the surrounding sea. Secondly, the UK is warmed by the **Gulf Stream**, a warm surface ocean current transferring heat from the tropics across the Atlantic; **therefore**, London's January average stays a mild +4°C (and Calgary is additionally cooled by its high **altitude** of 1,045 m).",
    "banned": [
      {
        "pat": "wilder",
        "warn": "Spelling slip alert: you wrote 'wilder' instead of 'milder' — examiners read 'wilder' as stormier!",
        "fix": "London has a much MILDER winter than Moscow or Calgary because it is close to the ocean and warmed by the Gulf Stream."
      }
    ]
  },
  {
    "id": "w_relief_rain",
    "day": 1,
    "unit": 1,
    "topic": "climate_factors",
    "marks": 4,
    "badge": "Lesson 2 Core Process",
    "prompt": "Explain step-by-step how relief (orographic) rainfall happens and why the East of the UK is drier than the West. (4 marks)",
    "guidance": "Trace the 4-stage sequence from ocean wind to mountain slope to rain shadow.",
    "scaffolds": [
      "Step 1–2: Moist air blows in from the Atlantic (SW) and hits western mountains → forced to rise.",
      "Step 3–4: Rising air cools and condenses into clouds → rains on windward side → drier air sinks on leeward eastern side (rain shadow)."
    ],
    "rubric": [
      {
        "label": "Moist air forced up over mountains/high ground",
        "patterns": [
          "moist",
          "atlantic",
          "mountain",
          "hill",
          "high ground",
          "forced to rise",
          "rises"
        ],
        "example": "Step 1–2: Moist air blows in from the Atlantic (SW) and hits western mountains → forced to rise."
      },
      {
        "label": "Cools and condenses into clouds",
        "patterns": [
          "cool",
          "condens",
          "cloud",
          "droplet"
        ],
        "example": "Step 3–4: Rising air cools and condenses into clouds → rains on windward side → drier air sinks on leeward eastern side (rain shadow)."
      },
      {
        "label": "Rainfall on windward/western side",
        "patterns": [
          "rain",
          "precipit",
          "west",
          "windward"
        ],
        "example": "Step 3–4: Rising air cools and condenses into clouds → rains on windward side → drier air sinks on leeward eastern side (rain shadow)."
      },
      {
        "label": "Drier air descends on east / leeward / rain shadow",
        "patterns": [
          "dry",
          "drier",
          "east",
          "leeward",
          "rain shadow",
          "sinks",
          "descend"
        ],
        "example": "Step 3–4: Rising air cools and condenses into clouds → rains on windward side → drier air sinks on leeward eastern side (rain shadow)."
      }
    ],
    "modelAnswer": "Prevailing south-westerly winds carry **moist air** from the Atlantic Ocean towards the UK. When this air reaches mountains in the **west** (such as Wales or the Scottish Highlands), it is **forced to rise**. As it rises, the air **cools** and water vapour **condenses** into tiny water droplets, forming clouds and heavy **rain** on the windward western slopes. **As a result**, by the time the air descends down the eastern (leeward) side, it has lost most of its moisture and warms up, creating a much drier **rain shadow** across Eastern England."
  },
  {
    "id": "w_anticyclone_winter",
    "day": 2,
    "unit": 1,
    "topic": "pressure_uk",
    "marks": 4,
    "badge": "Lesson 4–5 Reading Check",
    "prompt": "Compare the weather conditions and hazards of a SUMMER anticyclone and a WINTER anticyclone in the UK. (4 marks)",
    "guidance": "Identify ONE similarity (sinking air / clear skies / light winds) and contrast the distinct summer vs winter impacts & hazards.",
    "scaffolds": [
      "Similarity + Summer: Both have high pressure/sinking air/clear skies. In summer → heatwaves, high pollen, poor air quality, occasional thunderstorms, night dew.",
      "Winter contrast: Clear skies allow rapid heat loss at night → freezing temperatures, frost, and slow-clearing fog in light winds."
    ],
    "rubric": [
      {
        "label": "High pressure / sinking air / clear skies / light winds",
        "patterns": [
          "high pressure",
          "sink",
          "subside",
          "clear sk",
          "cloudless",
          "light wind"
        ],
        "example": "Similarity + Summer: Both have high pressure/sinking air/clear skies. In summer → heatwaves, high pollen, poor air quality, occasional thunderstorms, night dew."
      },
      {
        "label": "Summer weather & hazard (heatwave / pollen / dew / air quality)",
        "patterns": [
          "summer",
          "heatwave",
          "hot",
          "pollen",
          "air quality",
          "dew",
          "thunderstorm"
        ],
        "example": "Winter contrast: Clear skies allow rapid heat loss at night → freezing temperatures, frost, and slow-clearing fog in light winds."
      },
      {
        "label": "Winter weather & hazard (cold / rapid heat loss / frost / fog)",
        "patterns": [
          "winter",
          "cold",
          "frost",
          "fog",
          "heat loss",
          "heat escapes",
          "freeze"
        ],
        "example": "Winter contrast: Clear skies allow rapid heat loss at night → freezing temperatures, frost, and slow-clearing fog in light winds."
      },
      {
        "label": "Comparative connective (whereas / however / in contrast / both)",
        "patterns": [
          "as a result",
          "because",
          "both",
          "causing",
          "due to",
          "however",
          "in contrast",
          "leads to",
          "meaning",
          "similarly",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "whereas",
          "which means",
          "while"
        ],
        "example": "Winter contrast: Clear skies allow rapid heat loss at night → freezing temperatures, frost, and slow-clearing fog in light winds."
      }
    ],
    "modelAnswer": "Both summer and winter anticyclones are caused by **sinking air** creating **high pressure**, **clear skies**, and **light winds**. **In summer**, the lack of clouds allows intense sunshine all day, causing **heatwaves**, high pollen counts, and poor air quality in cities (with cool nights forming **dew**). **Whereas in winter**, clear skies allow heat to escape rapidly from the ground at night; **therefore**, temperatures plunge sharply, producing icy **frost** and thick **fog** that lingers into the morning due to light winds."
  },
  {
    "id": "w_milankovitch",
    "day": 4,
    "unit": 1,
    "topic": "climate_change",
    "marks": 4,
    "badge": "Lesson 9 Natural Causes",
    "prompt": "Explain two natural causes of climate change (choose from Milankovitch Cycles, Solar Variability, or Volcanic Eruptions). (4 marks)",
    "guidance": "Name TWO distinct natural causes and explain the exact physical mechanism by which each warms or cools Earth.",
    "scaffolds": [
      "Cause 1 (e.g. Volcanic Eruptions): Eruptions release SO₂ into the stratosphere → forms sulphuric acid aerosols → reflects sunlight back to space → global cooling.",
      "Cause 2 (e.g. Milankovitch Cycles or Sunspots): Orbit eccentricity/tilt changes solar radiation received (OR more sunspots = stronger solar output = warming)."
    ],
    "rubric": [
      {
        "label": "Natural cause 1 named (Volcanic / Milankovitch / Eccentricity / Obliquity / Sunspots)",
        "patterns": [
          "volcan",
          "milankovitch",
          "eccentricity",
          "obliquity",
          "precession",
          "sunspot",
          "solar"
        ],
        "example": "Cause 1 (e.g. Volcanic Eruptions): Eruptions release SO₂ into the stratosphere → forms sulphuric acid aerosols → reflects sunlight back to space → global cooling."
      },
      {
        "label": "Natural cause 2 named (a second distinct mechanism)",
        "patterns": [
          "second",
          "another",
          "also",
          "sulphur",
          "so2",
          "tilt",
          "orbit",
          "wobble",
          "sunspot"
        ],
        "example": "Cause 2 (e.g. Milankovitch Cycles or Sunspots): Orbit eccentricity/tilt changes solar radiation received (OR more sunspots = stronger solar output = warming)."
      },
      {
        "label": "Mechanism (reflect sunlight / sulphuric acid / closer to Sun / stronger radiation)",
        "patterns": [
          "reflect",
          "sulphur",
          "stratosphere",
          "ellipse",
          "oval",
          "tilt",
          "radiation",
          "energy",
          "cool",
          "warm"
        ],
        "example": "Cause 2 (e.g. Milankovitch Cycles or Sunspots): Orbit eccentricity/tilt changes solar radiation received (OR more sunspots = stronger solar output = warming)."
      },
      {
        "label": "Causal connective",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "due to",
          "leads to",
          "meaning",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "which causes",
          "which means"
        ],
        "example": "Cause 2 (e.g. Milankovitch Cycles or Sunspots): Orbit eccentricity/tilt changes solar radiation received (OR more sunspots = stronger solar output = warming)."
      }
    ],
    "modelAnswer": "Firstly, **major volcanic eruptions** eject large amounts of **sulphur dioxide (SO₂)** high into the stratosphere. This reacts with water to form sulphuric acid droplets that **reflect incoming solar radiation** back into space, **therefore** causing short-term global **cooling**. Secondly, **Milankovitch Cycles** alter Earth's orbit and tilt over thousands of years—for example, **eccentricity** changes Earth's orbit from nearly circular to more elliptical every ~100,000 years, and **obliquity** shifts axial tilt (22.1°–24.5°), **which changes** the amount of solar radiation reaching Earth and triggers natural glacial and interglacial periods."
  },
  {
    "id": "w_gdp_vs_hdi",
    "day": 5,
    "unit": 2,
    "topic": "dev_indicators",
    "marks": 4,
    "badge": "Unit 2 Evaluation",
    "prompt": "Explain why the Human Development Index (HDI) is a better measure of development than GDP per capita alone. (4 marks)",
    "guidance": "State a limitation of GDP per capita (2 marks) and explain what extra dimensions HDI captures (2 marks).",
    "scaffolds": [
      "Limitation of GDP per capita: Measures only average money/income; hides inequality between rich & poor and ignores health/education/unpaid care.",
      "Advantage of HDI: Compound indicator combining 3 dimensions (life expectancy, years of schooling, and GNI per capita) to show true quality of life."
    ],
    "rubric": [
      {
        "label": "Limitation of GDP per capita (money only / hides inequality / average)",
        "patterns": [
          "money",
          "average",
          "inequal",
          "rich and poor",
          "only economic",
          "hides",
          "distribution"
        ],
        "example": "Limitation of GDP per capita: Measures only average money/income; hides inequality between rich & poor and ignores health/education/unpaid care."
      },
      {
        "label": "HDI is a compound indicator",
        "patterns": [
          "hdi",
          "compound",
          "combine",
          "multiple",
          "three",
          "3"
        ],
        "example": "Advantage of HDI: Compound indicator combining 3 dimensions (life expectancy, years of schooling, and GNI per capita) to show true quality of life."
      },
      {
        "label": "Mentions health (life expectancy) & education (schooling) + GNI",
        "patterns": [
          "life expectancy",
          "health",
          "school",
          "education",
          "literacy",
          "gni",
          "living"
        ],
        "example": "Advantage of HDI: Compound indicator combining 3 dimensions (life expectancy, years of schooling, and GNI per capita) to show true quality of life."
      },
      {
        "label": "Evaluative/causal connective",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "due to",
          "however",
          "leads to",
          "meaning",
          "more accurate",
          "quality of life",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "whereas",
          "which means"
        ],
        "example": "Advantage of HDI: Compound indicator combining 3 dimensions (life expectancy, years of schooling, and GNI per capita) to show true quality of life."
      }
    ],
    "modelAnswer": "**GDP per capita** only measures economic wealth and is a national average; **therefore**, it hides huge inequality between the rich and poor and ignores whether citizens actually have clean water, hospitals, or schools. **In contrast**, the **Human Development Index (HDI)** is a **compound indicator** that combines three dimensions—**life expectancy** (health), **mean and expected years of schooling** (knowledge), and **GNI per capita** (standard of living). **As a result**, HDI gives a far more accurate picture of people's overall social and economic quality of life."
  },
  {
    "id": "w_uk_nepal_dr",
    "day": 6,
    "unit": 2,
    "topic": "dtm_pyramids",
    "marks": 4,
    "badge": "Exact Lesson 5 Worksheet Challenge",
    "prompt": "Why is the United Kingdom's death rate (10 per 1,000) higher than Nepal's or Cambodia's (6 per 1,000), even though the UK has much better healthcare? (4 marks)",
    "guidance": "Link DTM Stage 4/5 & Population Pyramid structure (ageing vs youthful population) to explain this famous paradox.",
    "scaffolds": [
      "UK (Stage 4): High life expectancy + low birth rate → large proportion of elderly people (ageing population) → more people reaching old age and dying each year.",
      "Nepal/Cambodia (Stage 3): Much younger population (wider pyramid base) + basic healthcare cuts infant deaths → fewer elderly people dying overall."
    ],
    "rubric": [
      {
        "label": "UK has an ageing / older population",
        "patterns": [
          "ageing",
          "aging",
          "older",
          "elderly",
          "old age",
          "higher proportion of old"
        ],
        "example": "UK (Stage 4): High life expectancy + low birth rate → large proportion of elderly people (ageing population) → more people reaching old age and dying each year."
      },
      {
        "label": "Links to UK high life expectancy & low birth rate (Stage 4)",
        "patterns": [
          "life expectancy",
          "low birth rate",
          "stage 4",
          "live longer"
        ],
        "example": "Nepal/Cambodia (Stage 3): Much younger population (wider pyramid base) + basic healthcare cuts infant deaths → fewer elderly people dying overall."
      },
      {
        "label": "Contrasts with Nepal/Cambodia having a younger population",
        "patterns": [
          "young",
          "youth",
          "nepal",
          "cambodia",
          "stage 3",
          "fewer old",
          "fewer elderly"
        ],
        "example": "Nepal/Cambodia (Stage 3): Much younger population (wider pyramid base) + basic healthcare cuts infant deaths → fewer elderly people dying overall."
      },
      {
        "label": "Causal connective explaining why crude death rate rises",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "due to",
          "leads to",
          "meaning",
          "more people die",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "which means"
        ],
        "example": "Nepal/Cambodia (Stage 3): Much younger population (wider pyramid base) + basic healthcare cuts infant deaths → fewer elderly people dying overall."
      }
    ],
    "modelAnswer": "Even though the UK has advanced healthcare, it is in **Stage 4** of the DTM with high **life expectancy** (~81) and a **low birth rate**. **As a result**, the UK has an **ageing population** with a much larger proportion of elderly people; **because** older people naturally die at higher rates, the overall death rate per 1,000 is higher (10‰). **In contrast**, Nepal and Cambodia (Stage 3) have improved basic healthcare enough to reduce infant deaths, yet still have a **much younger population** with very few elderly citizens, keeping their crude death rate low (6‰)."
  },
  {
    "id": "w_africa_4m",
    "day": 7,
    "unit": 2,
    "topic": "uneven_africa",
    "marks": 4,
    "badge": "Lesson 8–9 Core Essay",
    "prompt": "Explain one PHYSICAL factor and one HUMAN factor that have hindered development in many African countries. (4 marks)",
    "guidance": "Give 1 Physical barrier + mechanism (2 marks) and 1 Human/Historical barrier + mechanism (2 marks), ideally naming a specific example.",
    "scaffolds": [
      "Physical factor (e.g. Landlocked / unnavigable rivers like Zambezi & Victoria Falls / Sahara isolation / malaria & drought): Explain how it blocks trade, farming, or health.",
      "Human factor (e.g. Colonialism & artificial borders / raw-material economies / corruption): Explain how it triggers conflict, weak industry, or lost investment."
    ],
    "rubric": [
      {
        "label": "Physical factor named (landlocked / rapids / waterfalls / Sahara / climate / drought / malaria)",
        "patterns": [
          "landlocked",
          "river",
          "waterfall",
          "rapid",
          "zambezi",
          "victoria falls",
          "sahara",
          "desert",
          "drought",
          "climate",
          "malaria",
          "mosquito",
          "shallow"
        ],
        "example": "Physical factor (e.g. Landlocked / unnavigable rivers like Zambezi & Victoria Falls / Sahara isolation / malaria & drought): Explain how it blocks trade, farming, or health."
      },
      {
        "label": "Physical impact explained (blocks trade / high transport cost / hard farming / illness)",
        "patterns": [
          "trade",
          "transport",
          "cargo",
          "farm",
          "crop",
          "isolat",
          "sick",
          "work",
          "cost"
        ],
        "example": "Human factor (e.g. Colonialism & artificial borders / raw-material economies / corruption): Explain how it triggers conflict, weak industry, or lost investment."
      },
      {
        "label": "Human factor named (colonialism / artificial borders / raw materials / corruption / conflict)",
        "patterns": [
          "colonial",
          "border",
          "ethnic",
          "raw material",
          "corrupt",
          "conflict",
          "war",
          "instab"
        ],
        "example": "Human factor (e.g. Colonialism & artificial borders / raw-material economies / corruption): Explain how it triggers conflict, weak industry, or lost investment."
      },
      {
        "label": "Human impact explained + causal connective",
        "patterns": [
          "as a result",
          "because",
          "causing",
          "destroy",
          "deter",
          "due to",
          "infrastruct",
          "invest",
          "leads to",
          "meaning",
          "since",
          "so ",
          "so that",
          "therefore",
          "this causes",
          "unstable",
          "which means"
        ],
        "example": "Human factor (e.g. Colonialism & artificial borders / raw-material economies / corruption): Explain how it triggers conflict, weak industry, or lost investment."
      }
    ],
    "modelAnswer": "A major **physical factor** is Africa's geography of **unnavigable rivers and landlocked countries** (such as Chad and Niger). Rivers like the **Zambezi** drop over steep rapids and **Victoria Falls**, making cargo shipping impossible, while landlocked nations lack coastlines; **therefore**, transport costs are high and global trade is severely restricted. A major **human factor** is **European colonialism**, which left economies reliant on exporting low-value **raw materials** and drew arbitrary borders ignoring ethnic groups. **As a result**, many countries suffered post-independence **conflict** and political instability that destroyed infrastructure and deterred foreign investment."
  },
  {
    "id": "w_aid_compare_4m",
    "day": 8,
    "unit": 2,
    "topic": "dev_aid",
    "marks": 6,
    "badge": "Lesson 7 High-Value Evaluation",
    "prompt": "Using named examples, compare ONE Top-Down aid project and ONE Bottom-Up aid project, including an important consideration (drawback) for each. (6 marks)",
    "guidance": "Name both projects + locations, explain how each improves development, AND evaluate one limitation ('important consideration') for each!",
    "scaffolds": [
      "Top-Down (e.g. Kenya SGR Railway or Sardar Sarovar Dam, India): Large scale + benefits → HOWEVER, debt burden or >32,000 families relocated.",
      "Bottom-Up (e.g. WaterAid Arusha, Goat Aid Malawi, or Kitui Sand Dams): Local community ownership + self-sufficiency → HOWEVER, needs maintenance, vet care, or specific environment."
    ],
    "rubric": [
      {
        "label": "Named Top-Down example (Kenya SGR / Sardar Sarovar Dam / HIPC / Nets for Life)",
        "patterns": [
          "railway",
          "sgr",
          "mombasa",
          "sardar sarovar",
          "narmada",
          "hipc",
          "debt relief",
          "nets for life"
        ],
        "example": "Top-Down (e.g. Kenya SGR Railway or Sardar Sarovar Dam, India): Large scale + benefits → HOWEVER, debt burden or >32,000 families relocated."
      },
      {
        "label": "Named Bottom-Up example (WaterAid / Goat Aid / ActionAid / Sand Dams)",
        "patterns": [
          "wateraid",
          "arusha",
          "goat aid",
          "malawi",
          "actionaid",
          "sand dam",
          "kitui",
          "sasol"
        ],
        "example": "Bottom-Up (e.g. WaterAid Arusha, Goat Aid Malawi, or Kitui Sand Dams): Local community ownership + self-sufficiency → HOWEVER, needs maintenance, vet care, or specific environment."
      },
      {
        "label": "Development benefits explained (trade / HEP / clean water / school / food security / self-sufficient)",
        "patterns": [
          "trade",
          "job",
          "electric",
          "hep",
          "irrigat",
          "clean water",
          "cholera",
          "school",
          "girl",
          "milk",
          "food security",
          "self-sufficien",
          "resilien"
        ],
        "example": "Bottom-Up (e.g. WaterAid Arusha, Goat Aid Malawi, or Kitui Sand Dams): Local community ownership + self-sufficiency → HOWEVER, needs maintenance, vet care, or specific environment."
      },
      {
        "label": "Critical evaluation / important considerations included for BOTH",
        "patterns": [
          "however",
          "debt",
          "repay",
          "32,000",
          "relocat",
          "displac",
          "mainten",
          "repair",
          "vet",
          "drought",
          "environment",
          "limit"
        ],
        "example": "Bottom-Up (e.g. WaterAid Arusha, Goat Aid Malawi, or Kitui Sand Dams): Local community ownership + self-sufficiency → HOWEVER, needs maintenance, vet care, or specific environment."
      }
    ],
    "modelAnswer": "A **Top-Down** example is **Kenya's Standard Gauge Railway (SGR)** linking Mombasa port to Nairobi, which boosts national trade, exports, and jobs. **However**, it was funded largely by expensive Chinese loans, leaving heavy **debt repayments** that divert government funds away from schools and hospitals (similarly, India's **Sardar Sarovar Dam** generates 1,450 MW of HEP but displaced **over 32,000 families**). In contrast, a **Bottom-Up** example is **WaterAid's Arusha project in Tanzania** (or **Kitui Sand Dams in Kenya**), which involves local villagers in building clean water taps and training local technicians—slashing waterborne diseases like cholera and freeing girls to attend school. **However**, even Bottom-Up systems require ongoing **maintenance** skills and spare parts to keep pumps working long-term."
  }
];
