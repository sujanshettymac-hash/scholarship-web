# ScholarSetu — Scholarship & Government Scheme Eligibility Checker

A static, zero-dependency web application that matches students with eligible Central, AICTE, UGC, Disability, Minority, Worker-Ward, and State government scholarships and welfare schemes based on their academic, financial, and demographic profile.

## Features

- **Real-Time Rule-Based Matching**: Evaluates education level, field of study, annual family income, previous exam marks (%), social category, gender, state domicile, institution type, and special welfare conditions (PwD ≥ 40%, Single Girl Child, First-Gen Student, Hosteller, Worker/Farmer Ward).
- **Transparent Eligibility Diagnostics**: Displays match percentages, **Eligible** vs. **Near Match** vs. **Not Eligible** status, and criterion-by-criterion explanations.
- **Quick Persona Presets**: One-click sample student profiles for instant testing.
- **Interactive Document Checklist & Bookmarks**: Track required documents and bookmark schemes locally in `localStorage`.
- **Side-by-Side Comparison & Print Report**: Compare up to 3 schemes across benefits, income limits, marks cut-offs, and deadlines, or print a clean eligibility summary.

## Project Structure

```text
├── index.html          # Main application markup and modals
├── css/
│   └── styles.css      # Responsive civic-modern design system & print styles
├── data/
│   └── schemes.js      # Curated dataset of 22 scholarship & welfare schemes
└── js/
    ├── matcher.js      # Deterministic eligibility evaluation engine
    └── app.js          # UI state controller, filters, comparison & storage
```

## Deployment

This project consists purely of static HTML, CSS, and JavaScript files and can be deployed directly on **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages** with no build step required:

- **GitHub Pages**: Enable Pages from repository **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
- **Local Preview**: Open `index.html` directly in a browser or serve locally with `python -m http.server 8765`.
