## Routes

#### Code routes

- / → Home (Discover Work-Friendly Spaces in Kigali)
- /explore → Browse all spots (grid + map view)
- /explore/free → Free work spots in Kigali
- /explore/coworking → Coworking spaces in Kigali
- /explore/cafes → Laptop-friendly cafés in Kigali
- /explore/libraries → Quiet libraries & study spaces
- /explore/near-me → Work spots near me

#### location based

- /kigali → <i>Work from Kigali (pillar page)</i>
- /kigali/kimihurura → <i>Best places to work from in Kimihurura</i>
- /kigali/kacyiru → <i>Best places to work from in Kacyiru</i>
- /kigali/nyarutarama → <i>Work-friendly spots in Nyarutarama</i>

#### Individual spot

- /spot/question-coffee-kimihurura
- /spot/impact-hub-kigali
- /spot/kigali-public-library

#### Community

- /recommend-a-spot → Submit a place
- /reviews → Community reviews
- /favorites → Saved places (auth required)
- /dashboard → User profile

### PRO TIPS

###### City → Area → Category → Spot

- /kigali/kacyiru/coworking/impact-hub

## JSON Schema for each spot

```
{
  "@context": "https://schema.org",
  "@type": "CoworkingSpace",
  "name": "Impact Hub Kigali",
  "image": "https://yourdomain.rw/images/impact-hub-kigali.jpg",
  "url": "https://yourdomain.rw/coworking/impact-hub-kigali",
  "telephone": "+250788XXXXXX",
  "priceRange": "$$",
  "description": "Impact Hub Kigali is a coworking space in Kigali offering reliable WiFi, stable electricity, meeting rooms, and a productive work environment for remote workers.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "KN 78 St",
    "addressLocality": "Kigali",
    "addressRegion": "Kigali City",
    "addressCountry": "RW"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -1.9441,
    "longitude": 30.0619
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:00",
      "closes": "18:00"
    }
  ],
  "amenityFeature": [
    {
      "@type": "LocationFeatureSpecification",
      "name": "High-speed WiFi",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Reliable Power Backup",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Comfortable Seating",
      "value": true
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "87"
  }
}
```

# FUTURE

### Pages:

- **Explore:** _This will work as how ai landing is with simply search.. and then user can enter where or what then asked like 3-5 questions to get custom spots._
- **Blog:** _Its about making sure we have stories, blogs, articles that drives traffic to the site._
- ***

### Others:

- **Location based routes:** _these includes routes like **/kigali/spot/impact-hub** that can drive location based searches on Google._
- **Each page needs** _atleast following_
  - _1 Strong H1_
  - _3-6 H2 sections_
  - **1000+ words about:**
    - _remote work in Rwanda_
    - _internet quality_
    - _power reliability_
    - _why workfrom exists_
    - _how spots are verified_
  - **each page needs:**
    - 800-1500 words
    - structured data
    - internal links
    - listing embedded
- **Internal linking structure:**
  - _category pages_
  - _area pages (kimihurura, kacyiru,..)_
  - _filter pages indexed properly_
  -

  ### SEO

  **Add Real SEO Content on Homepage**
  - Your homepage must have:
    - 1 strong H1
    - 4–6 H2 sections
    - 800–1200 words
  - Sections like:
    - Why remote workers struggle in Kigali
    - How Workfrom verifies spots
    - Best neighborhoods for working
    - Power & WiFi reliability in Kigali
    - CTA

  **Add Schema to Every Spot Page**
  - For each spot page:
    - LocalBusiness schema
    - AggregateRating
    - GeoCoordinates
    - Amenities
    - Inject it dynamically per page.

  **Internal Linking Structure**

  _Every spot page must link to:_
  - Category page
  - Area page
  - Related spots

    **Example:**

    _Impact Hub Kigali page links to:_
    - Coworking spaces in Kigali
    - Work spots in Kimihurura
    - Similar coworking spaces

    _This builds authority._

  __Create 5 High-Intent Landing Pages Immediately__

  _Start with:_
  - Best Cafes to Work in Kigali
  - Coworking Spaces in Kigali
  - Quiet Study Spots in Kigali
  - Work-Friendly Hotels in Kigali
  - Free WiFi Places in Kigali
  
    _These will bring traffic first._