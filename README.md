# JAYKAY TRANS — Corporate Website

Official corporate website for **JAYKAY TRANS**, a Chennai-based service provider established in 2009 specializing in **Solid Waste Management**, **Heavy-Duty Taurus Lorry Garbage Transportation**, and **Manpower Supply**.

> **"CLEAN NATURE IS OUR PRIDE"**  
> *Building a Cleaner, Greener and Healthier Tomorrow.*

---

## Technology Stack

- **React 18** (JavaScript)
- **Vite** (Build & Dev Server)
- **Tailwind CSS** (Brand design tokens & responsive utilities)
- **React Router DOM** (Clean client routing & section deep-links)
- **Framer Motion** (Reduced-motion-aware scroll & transition animations)
- **Lucide React** (Crisp corporate & industrial iconography)

---

## Project Structure

```text
src/
├── assets/
│   ├── images/          # Actual JAYKAY TRANS Taurus Lorry & workforce photographs + supporting visuals
│   └── logo/            # Official JK TRANS logo preserving original proportions
├── components/          # Reusable UI components (Navbar, Footer, Button, ServiceCard, StatCard, Modals, ContactForm)
├── data/                # Grounded company info, services, experience locations & fleet metadata
├── hooks/               # Scroll detection, active section observer & counter animation hooks
├── layouts/             # Page layout wrapper with skip-to-content accessibility & BackToTop
├── sections/            # All 13 corporate page sections (Hero through Contact)
├── services/            # Enquiry form validation and frontend demonstration handler
├── App.jsx              # Root router & smooth section navigation
├── main.jsx             # React entry point
└── index.css            # Tailwind setup, typography & reduced-motion utilities
```

---

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm (v9+ recommended)

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal (by default `http://localhost:5173`).

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## Contact Enquiry Backend Integration

The Business Enquiry form in `src/components/ContactForm.jsx` performs full client-side validation and currently runs in **frontend-only demonstration mode** via `submitEnquiryDemo` in `src/services/enquiryApi.js` (also providing one-click Email `mailto:` and WhatsApp handoff).

To connect a live backend endpoint, replace the body of `submitEnquiryDemo` in `src/services/enquiryApi.js` with a `fetch()` request to your API endpoint (see the `API INTEGRATION POINT` comment inside that file).
