# PRODUCT REQUIREMENTS DOCUMENT (AI-CODER OPTIMIZED)

## Banua Realty Media

Version: 1.1 (AI-Coder Optimized) Status: MVP Build Specification Tech
Stack: Next.js 14 (App Router), Tailwind CSS, TypeScript, PWA
Deployment: Vercel

------------------------------------------------------------------------

# 1. SYSTEM ARCHITECTURE

Frontend Only (MVP Stage) - Framework: Next.js (App Router) - Styling:
Tailwind CSS - Data Source: Static local JSON/TS file - Hosting:
Vercel - PWA: next-pwa

No backend. No authentication. No database.

------------------------------------------------------------------------

# 2. PROJECT STRUCTURE

/app /page.tsx (Home) /listing/page.tsx /property/\[slug\]/page.tsx
/pasang/page.tsx /components Navbar.tsx BottomNav.tsx PropertyCard.tsx
SearchBar.tsx FilterBar.tsx WhatsAppButton.tsx /data properties.ts
/types property.ts /utils formatPrice.ts /public /icons manifest.json

------------------------------------------------------------------------

# 3. DATA MODEL

File: /data/properties.ts

export interface Property { id: string slug: string title: string city:
"Banjarmasin" \| "Banjarbaru" price: number type: "jual" \| "sewa"
bedrooms: number bathrooms: number landSize: number buildingSize: number
featured: boolean images: string\[\] description: string
locationEmbedUrl: string }

Export default array of Property.

------------------------------------------------------------------------

# 4. PAGES SPECIFICATION

## 4.1 Home Page

Components: - Navbar - Hero section with search - Featured properties
(featured=true) - Latest properties (sorted by id desc) - CTA section -
BottomNav

Logic: - Filter by city (client-side) - Link to /property/\[slug\]

------------------------------------------------------------------------

## 4.2 Listing Page

Query Params: - ?city= - ?minPrice= - ?maxPrice= - ?type=

Filtering: Client-side array filter.

------------------------------------------------------------------------

## 4.3 Property Detail Page

Route: /property/\[slug\]

Logic: - Find property by slug - If not found → 404()

Components: - Image gallery (swiper style scroll) - Price display (large
font) - Specs grid - Description - Google Maps iframe - Sticky WhatsApp
button

WhatsApp Format: https://wa.me/62XXXXXXXXXX?text=Halo saya tertarik
dengan properti {title}

------------------------------------------------------------------------

## 4.4 Pasang Properti Page

Simple Form: - Nama - Nomor WA - Lokasi - Harga - Upload foto (no
storage, just preview) - Submit → redirect to WhatsApp Admin with
formatted text

------------------------------------------------------------------------

# 5. PWA CONFIGURATION

manifest.json: - name: Banua Realty Media - short_name: Banua Realty -
display: standalone - background_color: #0B1F3B - theme_color: #0B1F3B

Service Worker: - Cache homepage - Cache listing page - Cache static
assets - Offline fallback basic page

------------------------------------------------------------------------

# 6. PERFORMANCE REQUIREMENTS

-   Use next/image
-   Max image width: 1200px
-   Lazy loading enabled
-   Avoid heavy libraries
-   Lighthouse mobile score target: 85+

------------------------------------------------------------------------

# 7. SEO REQUIREMENTS

Each property page: - Dynamic title: {title} \| Banua Realty Media -
Meta description from property description (truncate 160 char) - Open
Graph tags - Sitemap.xml - robots.txt

City landing pages (optional next phase): /banjarmasin /banjarbaru

------------------------------------------------------------------------

# 8. DEPLOYMENT FLOW

1.  Push to GitHub
2.  Connect to Vercel
3.  Add custom domain
4.  Enable HTTPS (auto)
5.  Submit sitemap to Google Search Console

------------------------------------------------------------------------

# 9. MVP SUCCESS METRICS

-   20 active listings
-   50+ unique visitors/week
-   5+ WhatsApp inquiries/week

------------------------------------------------------------------------

# 10. FUTURE PHASE (NOT IN MVP)

-   Admin dashboard
-   Supabase integration
-   Listing submission approval
-   User login
-   Paid featured automation

------------------------------------------------------------------------

END OF AI-CODER SPECIFICATION
