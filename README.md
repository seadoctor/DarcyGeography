# TerraAtlas · Year 8 Geography Mastery Studio

An interactive, modular, zero-dependency **KS3 Year 8 Geography** revision web application engineered specifically for **iPad Safari (PWA)** and desktop browsers, covering **Unit 1: Meteorology** and **Unit 2: Development**.

## Project Structure (Modular Multi-File Architecture)

```text
ks3-geography-mastery-studio/
├── index.html              # Responsive PWA app shell (iPad Landscape rail & Portrait bottom tab bar)
├── manifest.json           # Web App Manifest for iPad "Add to Home Screen"
├── sw.js                   # Network-first offline Service Worker
├── icon.svg                # Vector cartographic compass icon
├── css/
│   └── styles.css          # Cartographic Editorial design system
├── data/                   # Cleanly separated curriculum content (easy to extend for Spring Term!)
│   ├── syllabus.js         # 9-Day Expedition Plan & 8 Topic definitions
│   ├── terms.js            # 66 Key Terms with British English definitions, real examples & exam traps
│   ├── labs.js             # Real climate cities, UK air masses, 15 DTM countries, Africa & 8 Aid cases
│   ├── questions.js        # 48 MCQs, 12 Trap Duels & 3 Precision Cloze passages
│   └── writing.js          # 10 Extended 4–6 Mark Exam Prompts with live keyword/connective rubrics
└── js/
    ├── storage.js          # localStorage auto-save, SRS, 5-tag error logs, JSON export/import & TTS
    ├── svgs.js             # Dynamic inline vector diagrams (Rainfall, Pressure, GAC, UK Map, Graphs, DTM, Pyramids)
    ├── views-dashboard.js  # 9-Day Mission Dashboard & 4-Block Daily Micro-Flow
    ├── views-terms.js      # Spaced Repetition Deck, Trap Duels & Searchable Glossary
    ├── views-labs.js       # 7 Interactive Visual & Data Geo-Labs
    ├── views-practice.js   # MCQs, Exact Cloze, Unit 1 Retake & Day 9 Timed Mock Exam
    ├── views-writing.js    # 4–6 Mark Writing Studio with auto-rubric & model answers
    ├── views-analytics.js  # Diagnostic Hub & 1-tap Parent Summary Report
    └── app.js              # Router & global shell controller
```

## 3-Minute Deployment on GitHub Pages (No Git CLI Required)

1. Sign in to GitHub → Click **`+`** → **`New repository`** → Name it e.g. `ks3-geography-studio` → Choose **Public** → Click **Create repository**.
2. Click **`uploading an existing file`** (or **Add file → Upload files**).
3. Drag **all files and folders INSIDE `ks3-geography-mastery-studio/`** (`index.html`, `manifest.json`, `sw.js`, `icon.svg`, `css/`, `data/`, `js/`) into the upload box so `index.html` sits at the repository root. Click **Commit changes**.
4. Go to **Settings → Pages → Branch**, choose **`main`** and **`/ (root)`**, and click **Save**.
5. After ~60 seconds, open your live URL (`https://<username>.github.io/ks3-geography-studio/`) in **iPad Safari**, tap the **Share** icon → **Add to Home Screen**.

## Extending for Spring Term (Biomes, Coral Reefs & Extinction)

Because curriculum data is completely decoupled inside `/data/`, adding Spring Term units later requires only appending new entries to `data/terms.js`, `data/questions.js`, `data/writing.js`, and `data/syllabus.js`.
