window.GeoApp = window.GeoApp || {};
window.GeoApp.TERMS = [
  {
    "id": "t01",
    "term": "Weather",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "The day-to-day, short-term state of the atmosphere in a specific place (e.g., today's rain, wind, or sunshine).",
    "example": "London had sunny weather this morning followed by afternoon showers.",
    "trap": "Do not confuse with Climate (long-term average over 30+ years)."
  },
  {
    "id": "t02",
    "term": "Climate",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "The long-term average weather pattern of a place measured over many years (typically 30+ years).",
    "example": "The UK has a temperate maritime climate with mild winters and cool summers.",
    "trap": "A single snowy week in winter is weather, not climate change."
  },
  {
    "id": "t03",
    "term": "Latitude",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "How far north or south a location is from the Equator (0°). Higher latitudes are colder because sunlight spreads over a larger surface area and travels through more atmosphere.",
    "example": "France is warmer than the UK mainly because it lies at a lower latitude closer to the Equator.",
    "trap": "Remember: HIGH latitude = near the poles (COLD); LOW latitude = near the Equator (HOT)."
  },
  {
    "id": "t04",
    "term": "Altitude",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "The height of land above sea level. Temperature drops by roughly 1°C for every 100 m rise because air becomes less dense and holds less heat.",
    "example": "Mount Kilimanjaro has snow at its summit despite sitting near the Equator, and the Alps (>4,000 m) are ~40°C colder than sea level.",
    "trap": "Watch out for the True/False trap: as altitude increases, temperature DECREASES (not increases!)."
  },
  {
    "id": "t05",
    "term": "Continentality",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "The effect of distance from the sea on temperature. Land heats up and cools down faster than oceans, so inland areas have more extreme hot summers and freezing winters than coastal areas.",
    "example": "Although Copenhagen and Moscow share a similar latitude (~55°N), inland Moscow has far colder winters (-10°C) than coastal Copenhagen.",
    "trap": "Always state WHY: 'Land heats up and cools down faster than oceans.'"
  },
  {
    "id": "t06",
    "term": "Thermohaline Circulation",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "The global system of ocean currents driven by differences in water temperature (thermo-) and salinity/saltiness (-haline) that transfers heat around Earth.",
    "example": "Warm surface water flows northwards in the Atlantic, releasing heat to the air over Western Europe.",
    "trap": "Don't forget both drivers: HEAT (temperature) and SALINITY (salt content)."
  },
  {
    "id": "t07",
    "term": "Gulf Stream",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "A powerful warm ocean current flowing north-east across the Atlantic from the Gulf of Mexico towards the UK and Western Europe, keeping Britain mild despite its high latitude (~52°N).",
    "example": "London (52°N) averages 4°C in January thanks to the Gulf Stream, whereas Calgary at 51°N averages -7°C.",
    "trap": "Top exam point for 'Why does the UK have a mild climate?'—pair Gulf Stream with Continentality (island surrounded by sea)."
  },
  {
    "id": "t08",
    "term": "Precipitation",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "Any form of water—rain, snow, sleet, or hail—falling from clouds in the atmosphere to the Earth's surface.",
    "example": "High-altitude or polar regions often receive precipitation as snow rather than rain.",
    "trap": "Clouds themselves are NOT water vapour (invisible gas)—they are tiny liquid water droplets or ice crystals formed by condensation!"
  },
  {
    "id": "t09",
    "term": "Relief (Orographic) Rainfall",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "Rainfall formed when moist air is forced to rise over mountains/high ground; it cools, water vapour condenses into clouds, and rain falls on the windward slope, leaving a drier rain shadow on the leeward side.",
    "example": "Prevailing SW Atlantic winds hit mountains in Wales, the Lake District and Western Scotland, making western UK much wetter than eastern UK.",
    "trap": "Must include the 4-step chain: Forced to rise → Cools → Condenses into clouds → Rains."
  },
  {
    "id": "t10",
    "term": "Convectional Rainfall",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "Rainfall caused when intense sunlight heats the ground, warming the air above it so it rises rapidly, cools, and condenses into tall storm clouds bringing heavy downpours.",
    "example": "Common almost daily in Equatorial rainforests and during hot UK summer afternoons.",
    "trap": "Driven by intense surface HEATING by the Sun, not mountains or colliding air masses."
  },
  {
    "id": "t11",
    "term": "Frontal Rainfall",
    "unit": 1,
    "day": 1,
    "topic": "climate_factors",
    "def": "Rainfall occurring where a warm air mass meets a cold air mass; the lighter warm air is forced to rise over the denser cold air, cooling and condensing to form clouds and rain.",
    "example": "Very frequent in the UK because warm tropical air and cold polar air meet around 50°–60°N.",
    "trap": "Warm air ALWAYS rises OVER cold air because warm air is less dense."
  },
  {
    "id": "t12",
    "term": "Air Pressure",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "The weight of air pressing down onto the Earth's surface, measured with a barometer in millibars (mb) or hectopascals (hPa). Standard sea-level pressure is 1013 mb.",
    "example": "A synoptic chart showing 1028 mb indicates a high-pressure system.",
    "trap": "Standard sea-level air pressure is 1013 mb (remember both the instrument: barometer, and unit: mb/hPa)."
  },
  {
    "id": "t13",
    "term": "Anticyclone (High Pressure)",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "A high-pressure system where cold air sinks (subsides) towards the ground, warming and drying as it descends. Brings settled weather, clear skies, light winds, and widely spaced isobars.",
    "example": "In summer, UK anticyclones bring heatwaves and morning dew; in winter, they bring freezing nights, frost, and lingering fog.",
    "trap": "High pressure = SINKING air (NOT rising!). Winds blow clockwise around High pressure in the Northern Hemisphere."
  },
  {
    "id": "t14",
    "term": "Depression (Low Pressure)",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "A low-pressure system (<1013–1016 mb) where warm air rises, cools, and condenses to form thick clouds and rain. Shown by closely spaced isobars bringing strong winds and unsettled weather.",
    "example": "Atlantic depressions regularly sweep across the UK bringing bands of frontal rainfall and gales.",
    "trap": "Low pressure = RISING air → Clouds & Rain. Wind ALWAYS blows from High pressure to Low pressure."
  },
  {
    "id": "t15",
    "term": "Isobars",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "Lines on a synoptic weather chart joining places of equal atmospheric pressure (measured in mb). Closely packed isobars indicate steep pressure differences and strong winds.",
    "example": "Widely spaced isobars around 'HIGH 1032' signal calm, gentle winds.",
    "trap": "Close isobars = STRONG winds; Wide isobars = LIGHT winds."
  },
  {
    "id": "t16",
    "term": "Weather Front",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "The boundary where two different air masses meet. Warm fronts use red semi-circles; cold fronts use blue triangles (moving faster to undercut warm air); mixed fronts become occluded fronts.",
    "example": "A cold front moves quicker than a warm front, forcing warm air up rapidly and bringing heavy rain.",
    "trap": "Know all three symbols: Warm = red semi-circles, Cold = blue triangles, Occluded = alternating purple/mixed triangles & semi-circles."
  },
  {
    "id": "t17",
    "term": "Air Mass",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "A large body of air with uniform temperature, humidity, and weather characteristics, named after its source region (Polar/Tropical/Arctic + Maritime over sea / Continental over land).",
    "example": "The UK has highly variable weather because five different air masses meet over it.",
    "trap": "Decode the name easily: Maritime = wet (over sea), Continental = dry (over land); Polar/Arctic = cold, Tropical = warm."
  },
  {
    "id": "t18",
    "term": "Temperate Maritime Climate",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "A climate type with mild winters, cool summers, small annual temperature range, and rainfall spread throughout the year due to ocean proximity (e.g., the UK).",
    "example": "London averages 4°C in January and 17°C in July with 39–65 mm of rain every month.",
    "trap": "Do not say 'the UK is always freezing or boiling'—maritime means MODERATE / MILD without extremes."
  },
  {
    "id": "t19",
    "term": "Summer vs Winter Anticyclone",
    "unit": 1,
    "day": 2,
    "topic": "pressure_uk",
    "def": "Because clear skies let sunlight in by day and heat escape at night, summer anticyclones bring heatwaves, high pollen & night dew, while winter anticyclones bring cold sunny days, night frost & lingering fog.",
    "example": "In winter, light winds and clear skies under an anticyclone cause thick fog that lingers well into the morning.",
    "trap": "Clear skies do NOT mean warm in winter—with no cloud blanket, heat escapes rapidly at night causing frost!"
  },
  {
    "id": "t20",
    "term": "Differential Heating",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The uneven heating of Earth's curved surface by the Sun: solar radiation is concentrated over a small area at the Equator (hot) and spread over a much larger area at the poles (cold).",
    "example": "Differential heating creates the surplus heat at the Equator that global circulation redistributes toward the poles.",
    "trap": "Explain WHY using Earth's curvature and surface area—don't just say 'the Equator is closer to the Sun' (that is a misconception!)."
  },
  {
    "id": "t21",
    "term": "Hadley Cell",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The tropical atmospheric circulation cell between 0° and 30° N/S. Intense heat causes air to rise at the Equator (low pressure, heavy rain → rainforests), travel poleward, cool, and sink at 30° N/S (high pressure, dry → hot deserts).",
    "example": "Both the Amazon rainforest (0°) and the Sahara Desert (~23–30°N) are driven by the Hadley Cell.",
    "trap": "Exam favourite! Always link 0° RISING → cooling/condensing → rainforests AND 30° SINKING → dry/no clouds → hot deserts."
  },
  {
    "id": "t22",
    "term": "Ferrel Cell",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The mid-latitude atmospheric cell between 30° and 60° N/S. Crucially, it is NOT driven directly by temperature—it acts like a mechanical cog turned by the Hadley and Polar cells.",
    "example": "Where the Ferrel and Polar cells meet at ~60°N, warm air rises over cold air, bringing wet, changeable weather to the UK.",
    "trap": "Remember the exact Geog Your Memory question: 'Which atmospheric cell is NOT driven by temperature?' → Ferrel Cell!"
  },
  {
    "id": "t23",
    "term": "Polar Cell",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The high-latitude atmospheric cell between 60° and 90° N/S. Very cold air sinks at the North and South Poles creating dry high pressure (polar deserts), then flows toward 60° where it warms and rises.",
    "example": "Antarctica has very low precipitation (e.g., Scott Base 201 mm/yr) because sinking cold air prevents cloud formation.",
    "trap": "Poles are DRY despite being covered in ice—sinking air = high pressure = very little precipitation!"
  },
  {
    "id": "t24",
    "term": "Coriolis Effect",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The deflection of moving air (winds) caused by the Earth's rotation—deflecting winds to the right in the Northern Hemisphere and to the left in the Southern Hemisphere.",
    "example": "Because of the Coriolis effect, surface winds returning to the Equator curve into NE and SE Trade Winds instead of blowing straight.",
    "trap": "Caused by the Earth's ROTATION (spinning), not gravity or mountains."
  },
  {
    "id": "t25",
    "term": "Trade Winds",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "Steady surface winds blowing from the subtropical high-pressure belts at 30° N/S towards the equatorial low-pressure belt (0°), deflected westwards by the Coriolis effect.",
    "example": "Historically used by sailing ships to cross the Atlantic Ocean reliably.",
    "trap": "Surface winds always flow from HIGH pressure (30°) to LOW pressure (0°)."
  },
  {
    "id": "t26",
    "term": "ITCZ (Intertropical Convergence Zone)",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "The low-pressure belt of rising air and heavy rain near the Equator where NE and SE trade winds meet. It shifts north (up to ~25°N) in July and south (down to ~20°S) in January following peak solar insolation.",
    "example": "The seasonal movement of the ITCZ creates distinct wet and dry seasons in places like Darwin and Bangkok.",
    "trap": "It moves because of Earth's axial tilt shifting the zone of maximum solar insolation through the year."
  },
  {
    "id": "t27",
    "term": "Climate Graph",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "A three-axis chart showing monthly average precipitation as vertical bars and monthly average temperature as a continuous line across all 12 months (J–D).",
    "example": "A flat red line near 27°C with tall blue bars all year identifies an Equatorial climate like Singapore.",
    "trap": "Always check BOTH y-axes (mm vs °C) and notice whether peak temperature is in Jul (Northern Hemisphere) or Jan (Southern Hemisphere)!"
  },
  {
    "id": "t28",
    "term": "Seasonality",
    "unit": 1,
    "day": 3,
    "topic": "circulation_zones",
    "def": "How strongly temperature or rainfall varies between different times of the year (e.g., distinct wet/dry seasons or hot summer/freezing winter contrasts).",
    "example": "Darwin has extreme rainfall seasonality (437 mm in Jan vs 1 mm in Jul), whereas London has low rainfall seasonality.",
    "trap": "Quote actual figures (highest month vs lowest month) from the climate graph to earn full marks!"
  },
  {
    "id": "t29",
    "term": "Climate Change",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "A long-term shift in global or regional average weather patterns and temperatures over decades to millions of years.",
    "example": "Earth's climate has shifted naturally between glacials and interglacials, but is now warming rapidly due to human emissions.",
    "trap": "Never define climate change as 'a hot summer day'—always include 'long-term shift in average weather patterns'."
  },
  {
    "id": "t30",
    "term": "Glacials & Interglacials",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Glacials are cold periods in Earth's history when glaciers advance and ice sheets grow; Interglacials are warmer periods when glaciers retreat and ice sheets shrink.",
    "example": "Sediment cores and Antarctic ice cores (Vostok/EPICA) show recurring 41 kyr and 100 kyr glacial-interglacial cycles.",
    "trap": "Don't mix them up: INTER-glacial = warm period IN BETWEEN ice ages."
  },
  {
    "id": "t31",
    "term": "Greenhouse Effect (Exact Chain)",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "A natural process keeping Earth habitable: incoming SHORTWAVE solar radiation warms Earth's surface → Earth releases LONGWAVE radiation → greenhouse gases (CO₂, methane, water vapour) absorb and RE-EMIT energy back to Earth.",
    "example": "Burning fossil fuels, deforestation and agriculture have STRENGTHENED the natural greenhouse effect, causing global warming.",
    "trap": "EXACT EXAM TRAP: Incoming = SHORTWAVE; Outgoing = LONGWAVE; Gases = RE-EMIT (NOT reflect!); Humans = STRENGTHENED it!"
  },
  {
    "id": "t32",
    "term": "Anthropogenic",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Caused or produced by human activity (such as burning fossil fuels, deforestation, and intensive agriculture).",
    "example": "Modern volcanic CO₂ emissions equal only about 1% of anthropogenic CO₂ emissions.",
    "trap": "Use this high-level word instead of 'made by people' to boost exam terminology marks."
  },
  {
    "id": "t33",
    "term": "Milankovitch Cycles",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Three long-term natural variations in Earth's orbit and tilt affecting how much solar energy reaches Earth: Eccentricity (orbit ovalness, ~100,000 yrs), Obliquity (axial tilt 22.1°–24.5°, ~41,000 yrs), and Precession (axis wobble, ~26,000 yrs).",
    "example": "Greater axial tilt (obliquity) creates hotter summers and colder winters.",
    "trap": "Match each word to its motion: Eccentricity = orbit shape; Obliquity = tilt angle; Precession = spinning-top wobble."
  },
  {
    "id": "t34",
    "term": "Solar Variability (Sunspots)",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Natural changes in the Sun's energy output. Sunspots are dark patches of high solar activity—more sunspots mean greater solar radiation sent to Earth and warmer temperatures.",
    "example": "Periods with very few sunspots in history coincided with cooler European winters.",
    "trap": "Even though sunspots look 'dark', MORE sunspots = MORE solar energy (warmer, not colder!)."
  },
  {
    "id": "t35",
    "term": "Volcanic Cooling (SO₂ Aerosols)",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Major explosive eruptions inject ash and sulphur dioxide (SO₂) into the stratosphere; SO₂ reacts with water to form sulphuric acid droplets that reflect incoming sunlight back to space, cooling the planet.",
    "example": "While ash falls out in days/weeks, stratospheric SO₂ aerosols can cool global temperatures for 1–3 years.",
    "trap": "Distinguish volcanic SO₂ (causes COOLING by reflecting sunlight) from volcanic CO₂ (causes warming, but only ~1% of human emissions)."
  },
  {
    "id": "t36",
    "term": "Albedo & Positive Feedback",
    "unit": 1,
    "day": 4,
    "topic": "climate_change",
    "def": "Albedo is the reflectivity of a surface. White ice has high albedo (reflects sunlight); when warming melts ice, darker ocean/land absorbs more heat, causing even faster warming (positive feedback loop).",
    "example": "Arctic sea-ice loss amplifies warming across northern latitudes via the ice-albedo positive feedback loop.",
    "trap": "In science/geography, 'positive feedback' does NOT mean 'good'—it means a change AMPLIFIES itself!"
  },
  {
    "id": "t37",
    "term": "Development",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "The process of improving the economic (wealth/jobs), social (education/clean water/health), and political (good governance/democracy) quality of life for people in a country.",
    "example": "Development is not just about money; access to clean water and girls' education are equally vital.",
    "trap": "Always mention all THREE pillars: Economic, Social, and Political—and note it is UNEVEN within and between countries."
  },
  {
    "id": "t38",
    "term": "Development Gap",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "The difference in levels of economic wealth and quality of life between the world's most developed and least developed countries (and also between regions inside a single country).",
    "example": "A wide development gap exists between High Income Countries in Europe and Low Income Countries in the Sahel.",
    "trap": "Remember: uneven development happens INSIDE a country too (e.g., luxury apartments next to informal settlements)."
  },
  {
    "id": "t39",
    "term": "Bias in Development",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "Skewed judgements when development is measured only through Western capitalist/consumer standards, money-only metrics, outsider-planned projects, or male-focused data ignoring unpaid care work.",
    "example": "Bhutan's Gross National Happiness offers an alternative to purely economic Western models of development.",
    "trap": "Link back to Year 7 Geography: quantitative data often misses local realities like unpaid domestic/care work."
  },
  {
    "id": "t40",
    "term": "North-South Divide (Brandt Line)",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "A 1980s line drawn by economist Willy Brandt splitting the world into the 'Rich North' and 'Poor South'. Now outdated because it treats countries as binary (only rich or poor) and ignores rising economies.",
    "example": "Australia and New Zealand are in the Southern Hemisphere yet placed in the 'Rich North', while fast-growing Asian economies don't fit 'Poor South'.",
    "trap": "Know BOTH its name (Brandt Line) and why it's criticised (oversimplified binary & outdated)."
  },
  {
    "id": "t41",
    "term": "First, Second & Third World",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "A Cold War political classification: First World (Western capitalist), Second World (communist/socialist states), Third World (non-aligned/former colonies). Now considered rough, outdated, and offensive.",
    "example": "Calling India 'Third World' is misleading because it has a rapidly growing economy and advanced tech sector.",
    "trap": "Originally a POLITICAL Cold War grouping, not purely an economic scale."
  },
  {
    "id": "t42",
    "term": "LIC / MIC / HIC (World Bank)",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "Modern World Bank classification based on GNI per capita (updated annually): Low Income Countries (LIC), Middle Income Countries (Lower & Upper MIC), and High Income Countries (HIC, >$14,005).",
    "example": "China and Brazil are Upper-Middle Income Countries, India is Lower-Middle, and Niger is Low Income.",
    "trap": "Better than Brandt Line because it has 4 tiers and updates every year—but still focuses mainly on income!"
  },
  {
    "id": "t43",
    "term": "GDP & GDP per capita",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "GDP is the total value of all goods and services produced in a country in one year. GDP per capita divides GDP by the total population to give an average per person.",
    "example": "GDP per capita allows fairer comparisons between large-population countries (India) and smaller ones (UK), yet hides inequality.",
    "trap": "Always list a LIMITATION: it is an average that hides huge inequality between billionaires and the poor."
  },
  {
    "id": "t44",
    "term": "Infant Mortality Rate",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "The number of babies who die before reaching their first birthday, expressed per 1,000 live births per year. Falls sharply as healthcare, clean water, and maternal nutrition improve.",
    "example": "High infant mortality encourages families to have more children so that some survive to adulthood.",
    "trap": "Measured per 1,000 LIVE BIRTHS (not per 1,000 total population!)."
  },
  {
    "id": "t45",
    "term": "Life Expectancy",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "The average number of years a newborn baby is expected to live if current mortality rates stay the same. Global average rose from under 30 before 1800 to 73 years in 2023.",
    "example": "Higher life expectancy reflects better healthcare, sanitation, vaccines, and nutrition (e.g., UK ~81 years).",
    "trap": "Increases as countries develop—do not confuse with Death Rate (which can rise again in Stage 5!)."
  },
  {
    "id": "t46",
    "term": "Literacy Rate",
    "unit": 2,
    "day": 5,
    "topic": "dev_indicators",
    "def": "The percentage of the population aged 15 and over who can read and write (including basic numeracy). A vital social indicator linked to skilled jobs and women's empowerment.",
    "example": "High female literacy rates strongly correlate with lower fertility rates and higher household incomes.",
    "trap": "Measures basic reading/writing only—does not show quality of secondary or university education."
  },
  {
    "id": "t47",
    "term": "Human Development Index (HDI)",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "A compound development indicator (scored 0 to 1) combining three dimensions: Long & healthy life (life expectancy), Knowledge (mean & expected years of schooling), and Decent standard of living (GNI per capita PPP$).",
    "example": "HDI is far more reliable than GDP alone because it measures both economic wealth and social wellbeing.",
    "trap": "Know ALL THREE dimensions! Limitation: still excludes political freedom, gender gap, and environmental sustainability."
  },
  {
    "id": "t48",
    "term": "Fertility Rate",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "The average number of live births per woman over her lifetime. Global fertility fell dramatically from ~5.3 (1960s) to ~2.2–2.3 today due to girls' education, contraception, and higher child survival.",
    "example": "In Hans Rosling's documentary, Bangladesh reduced fertility rapidly through family planning and girls' schooling.",
    "trap": "Do not confuse with Birth Rate (which is births per 1,000 people per year)."
  },
  {
    "id": "t49",
    "term": "Demographic Transition Model (DTM)",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "A 5-stage model showing how a country's Birth Rate, Death Rate, and Total Population change over time as it develops economically and socially.",
    "example": "Niger (Stage 2) has rapid growth; India (Stage 3) is slowing; UK (Stage 4) is stable; Japan & Germany (Stage 5) face natural decline.",
    "trap": "In Stage 2, population explodes NOT because birth rates rise, but because DEATH RATES fall rapidly while birth rates stay high!"
  },
  {
    "id": "t50",
    "term": "Natural Increase / Decrease",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "The change in population caused by births and deaths (ignoring migration), calculated as: Natural Increase = Birth Rate − Death Rate (per 1,000 people). Negative values mean Natural Decrease.",
    "example": "Japan (BR 6 − DR 13 = −7) is experiencing Natural Decrease; Chad (BR 43 − DR 11 = +32) has very high Natural Increase.",
    "trap": "Always subtract in the exact order: Birth Rate MINUS Death Rate (BR − DR)."
  },
  {
    "id": "t51",
    "term": "Population Pyramid",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "A back-to-back bar chart showing a country's population structure by age group and sex (male left, female right). Base width shows birth rate; top width shows life expectancy; middle shows economically active workers.",
    "example": "Ethiopia has a wide base (high birth rate) and narrow tip; Japan has a narrow base and wide top (5.31% aged 85+).",
    "trap": "A shrinking base (narrower at 0–4 than 30–34, like UK/Japan) signals falling birth rates and future workforce shortages."
  },
  {
    "id": "t52",
    "term": "Ageing Population",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "A population in which the proportion of older people (65+) is rising due to high life expectancy and low birth rates. Causes labour shortages, higher healthcare/pension costs, and a slightly rising death rate.",
    "example": "The UK has a higher death rate (10‰) than Nepal (6‰) despite better healthcare because the UK has a much older, ageing population.",
    "trap": "THIS is the #1 paradox question from Lesson 5 Worksheet—never say 'UK has worse hospitals than Nepal'!"
  },
  {
    "id": "t53",
    "term": "Economically Active Population",
    "unit": 2,
    "day": 6,
    "topic": "dtm_pyramids",
    "def": "Working-age people (typically aged 15–64) who are able to work, earn wages, and pay taxes to support young (0–14) and elderly (65+) dependants.",
    "example": "In Stage 5 countries like Japan, a shrinking economically active group must support a growing retired population.",
    "trap": "On a population pyramid, look at the middle bulge (15–64) to judge the size of the workforce."
  },
  {
    "id": "t54",
    "term": "Landlocked",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "A country with no coastline, completely surrounded by other countries. Increases transport costs and blocks direct access to cheap sea-based global trade routes.",
    "example": "Landlocked African nations like Chad, Niger, and South Sudan have some of the lowest HDI scores on the continent.",
    "trap": "Remember: global trade has historically been cheapest and easiest over WATER (sea/navigable rivers), not land!"
  },
  {
    "id": "t55",
    "term": "Infrastructure",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "The essential physical and organisational systems a country needs to function—such as roads, railways, ports, reliable electricity, clean water pipes, and communication networks.",
    "example": "Strong infrastructure attracts foreign investment and helps businesses transport goods efficiently.",
    "trap": "Mountainous terrain, conflict, and lack of government funds make building infrastructure slow and expensive."
  },
  {
    "id": "t56",
    "term": "Early Industrialisation",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "The process of developing manufacturing industries and factories earlier than other countries (e.g., Europe in the 18th–19th centuries), creating a head start in wealth, trade, and technology.",
    "example": "Early industrialised nations exported high-value manufactured goods while colonies exported cheaper raw materials.",
    "trap": "Contrast raw materials (low, unstable prices) with manufactured goods (higher value, stable profits)."
  },
  {
    "id": "t57",
    "term": "Corruption",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "The dishonest or illegal misuse of power by officials or leaders for personal gain—diverting public money away from schools, hospitals, and infrastructure and deterring investors.",
    "example": "Overdependence on a single valuable resource (like oil or minerals) can fuel corruption and political instability.",
    "trap": "Having natural resources does NOT guarantee wealth if corruption and single-resource reliance hold a country back."
  },
  {
    "id": "t58",
    "term": "Colonialism",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "The historical practice of one country taking political and economic control of another territory, exploiting its people and raw materials, and drawing arbitrary borders ignoring local ethnic/cultural groups.",
    "example": "European powers (Britain, France, Belgium, Portugal, etc.) carved up Africa, leaving raw-material economies and post-independence ethnic conflicts.",
    "trap": "Connect HISTORICAL colonialism to MODERN impacts: arbitrary borders → modern conflict; extractive railways → weak local industry."
  },
  {
    "id": "t59",
    "term": "Prisoner of Geography (Africa)",
    "unit": 2,
    "day": 7,
    "topic": "uneven_africa",
    "def": "The idea that physical barriers hindered Africa's early development: Sahara Desert isolation, tough farming climates (drought/jungle), untameable wildlife & malaria mosquitoes, unnavigable rivers with waterfalls (e.g., Zambezi/Victoria Falls), and shallow coasts lacking natural harbours.",
    "example": "The Zambezi River flows across six countries but is blocked by white-water rapids and Victoria Falls, making cargo transport impossible.",
    "trap": "Be balanced in essays: Africa's struggles come from BOTH Physical (geography/climate) AND Human (colonialism/conflict) factors—and parts like North Africa & South Africa have higher HDI!"
  },
  {
    "id": "t60",
    "term": "Top-Down Development Aid",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "Large-scale, expensive development projects planned and funded by national governments or international organisations (e.g., World Bank, IMF, foreign loans), often targeting major infrastructure.",
    "example": "Kenya's Standard Gauge Railway (Mombasa–Nairobi) and India's Sardar Sarovar Dam (1,450 MW HEP) are classic Top-Down projects.",
    "trap": "Always evaluate BOTH sides: big national impact vs high debt (Kenya SGR) or displacement (>32,000 families at Sardar Sarovar Dam)."
  },
  {
    "id": "t61",
    "term": "Bottom-Up Development Aid",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "Small-scale, low-cost, community-led projects (often run with charities/NGOs) that involve local people in decision-making and maintenance so communities become self-sufficient.",
    "example": "WaterAid in Arusha (Tanzania), Goat Aid in Malawi, ActionAid in Eastern Kenya, and Kitui Sand Dams (SASOL) are Bottom-Up projects.",
    "trap": "Remember Bottom-Up has limits too: smaller scale, takes time, needs local repair skills/parts or suitable physical terrain."
  },
  {
    "id": "t62",
    "term": "Debt Relief (HIPC Initiative)",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "Reducing or cancelling loans owed by the world's poorest countries (e.g., World Bank & IMF's 1996 HIPC Initiative, helping 36 countries reach full relief) so budgets can fund schools and hospitals instead of repayments.",
    "example": "Rather than giving extra cash, debt relief removes an underlying barrier so governments can invest in healthcare and education.",
    "trap": "Consideration: Debt relief does NOT automatically guarantee development if governments misspend funds or build up new debt."
  },
  {
    "id": "t63",
    "term": "Self-Sufficiency",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "The ability of families or communities to meet their own needs (food, water, income, repairs) without relying continuously on outside donations or charities.",
    "example": "Unlike one-off food aid, goats in Malawi's Goat Aid reproduce so families build herds and pass offspring to neighbours.",
    "trap": "Great high-scoring exam term when explaining WHY Bottom-Up aid is sustainable."
  },
  {
    "id": "t64",
    "term": "Resilience",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "The capacity of communities or farmers to cope with, adapt to, and recover from shocks such as droughts, floods, crop failure, or climate change.",
    "example": "ActionAid trains women farmers in eastern Kenya in drought-adapted agriculture, while Goat Aid gives backup income if crops fail.",
    "trap": "Link resilience directly to climate shocks (drought / unreliable rainfall) in African case studies."
  },
  {
    "id": "t65",
    "term": "Food Security",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "Having reliable, year-round physical and economic access to enough safe, nutritious food to maintain a healthy, active life.",
    "example": "Sand dams in Kitui County store water underground for dry-season irrigation, boosting crop yields and food security.",
    "trap": "Link Water → Irrigation → Higher crop yields → Food security + Surplus sold for income!"
  },
  {
    "id": "t66",
    "term": "Waterborne Diseases",
    "unit": 2,
    "day": 8,
    "topic": "dev_aid",
    "def": "Illnesses such as cholera and diarrhoea spread by drinking or washing with contaminated water. Prevented by clean water taps, toilets, and hygiene education.",
    "example": "WaterAid's Arusha project reached >23,000 people with handwashing campaigns and clean taps, cutting waterborne disease and freeing girls to attend school.",
    "trap": "Do not confuse Malaria (mosquito-borne, tackled by Nets for Life) with Cholera/Diarrhoea (waterborne, tackled by WaterAid)!"
  }
];
