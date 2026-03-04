module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/data.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "assets",
    ()=>assets,
    "slugify",
    ()=>slugify,
    "spots",
    ()=>spots,
    "spots_v1",
    ()=>spots_v1
]);
const assets = {
    brand: {
        icon: "/images/brand/icon.svg",
        logo: "/images/brand/logo.svg",
        logowhite: "/images/brand/logow.svg"
    },
    other: {
        bg1: "https://images.pexels.com/photos/5447404/pexels-photo-5447404.jpeg",
        bg2: "/images/bg/open.png",
        placeholder: "/images/bg/placeholder.jpeg"
    }
};
const placeholder = "/images/bg/placeholder.jpeg";
const placeholder1 = "/images/place/holder1.jpg";
const placeholder2 = "/images/place/holder2.jpg";
const placeholder3 = "/images/place/holder3.png";
const spots_v1 = [
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1021",
        featured: true,
        name: "Question Coffee",
        slug: "question-coffee-kimihurura",
        type: "cafe",
        description: "A bright specialty coffee shop known for ethically sourced Rwandan beans, reliable WiFi, and a calm mid-morning atmosphere ideal for focused work sessions.",
        teaser: "Specialty coffee, calm mornings, and strong WiFi in the heart of Kimihurura.",
        location: {
            area: "Kimihurura",
            address: "KG 674 St",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Question+Coffee+Kigali",
            latitude: -1.9441,
            longitude: 30.092
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$",
            min_spend: 3000,
            entry: "Free"
        },
        best_time: "Weekdays 8am-12pm",
        amenities: {
            air_conditioning: true,
            parking: true,
            food_available: true,
            coffee_quality: "great"
        },
        reviews: {
            total: 214,
            avg_rating: 4.6
        },
        gallery: [
            placeholder,
            placeholder1,
            placeholder2,
            placeholder3
        ],
        image_url: "",
        contact: {},
        socials: {
            instagram: "@questioncoffee"
        },
        work_score: 89,
        isVerified: true,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1022",
        featured: true,
        name: "Kivu Noir Coffee",
        slug: "kivu-noir-kcc",
        type: "cafe",
        description: "Modern cafe inside Kigali Convention Centre offering stable power, good internet, and comfortable seating for long work sessions.",
        teaser: "Work with a view near Kigali Convention Centre.",
        location: {
            area: "Kacyiru",
            address: "Kigali Convention Centre",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Kivu+Noir+KCC",
            latitude: -1.955,
            longitude: 30.1067
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "excellent",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$"
        },
        best_time: "Weekdays 9am-1pm",
        amenities: {
            air_conditioning: true,
            parking: true,
            security: true,
            food_available: true,
            coffee_quality: "great"
        },
        reviews: {
            total: 167,
            avg_rating: 4.5
        },
        gallery: [
            placeholder1,
            placeholder,
            placeholder2,
            placeholder3
        ],
        contact: {},
        socials: {},
        work_score: 91,
        isVerified: true,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1023",
        featured: true,
        name: "Impact Hub Kigali",
        slug: "impact-hub-kigali",
        type: "coworking",
        description: "One of Kigali's leading coworking spaces with backup generators, high-speed internet, and dedicated work desks.",
        teaser: "Reliable power and serious focus energy.",
        location: {
            area: "Kacyiru",
            address: "KG 541 St",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Impact+Hub+Kigali",
            latitude: -1.9536,
            longitude: 30.0944
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "quiet",
            seating_comfort: "excellent",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$$",
            min_spend: 10000
        },
        best_time: "All day",
        amenities: {
            air_conditioning: true,
            parking: true,
            security: true
        },
        reviews: {
            total: 98,
            avg_rating: 4.7
        },
        gallery: [
            placeholder2,
            placeholder1,
            placeholder,
            placeholder3
        ],
        contact: {},
        socials: {},
        work_score: 96,
        isVerified: true,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1024",
        featured: true,
        name: "The Hut Restaurant & Boutique Hotel",
        slug: "the-hut-kimisagara",
        type: "restaurant",
        description: "Peaceful garden-style restaurant ideal for afternoon work sessions with stable power and shaded outdoor seating.",
        teaser: "Garden vibes, quiet corners, and steady WiFi.",
        location: {
            area: "Kimisagara",
            address: "KN 1 St",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=The+Hut+Kigali",
            latitude: -1.964,
            longitude: 30.0563
        },
        workEnvironment: {
            wifi_quality: "good",
            power_reliability: "mostly",
            noise_level: "quiet",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$"
        },
        best_time: "Weekdays 2pm-5pm",
        amenities: {
            outdoor_seating: true,
            parking: true,
            food_available: true
        },
        reviews: {
            total: 143,
            avg_rating: 4.4
        },
        gallery: [
            placeholder3,
            placeholder1,
            placeholder2,
            placeholder
        ],
        contact: {},
        socials: {},
        work_score: 82,
        isVerified: false,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1025",
        featured: true,
        name: "Inema Arts Center",
        slug: "inema-arts-center",
        type: "public_space",
        description: "Creative art space with occasional quiet corners and cafe service -- better for light tasks than deep focus work.",
        teaser: "Creative energy and colorful surroundings.",
        location: {
            area: "Kacyiru",
            address: "KG 563 St",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Inema+Arts+Center",
            latitude: -1.9506,
            longitude: 30.094
        },
        workEnvironment: {
            wifi_quality: "fair",
            power_reliability: "mostly",
            noise_level: "moderate",
            seating_comfort: "basic",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$"
        },
        best_time: "Weekday mornings",
        amenities: {
            outdoor_seating: true,
            parking: true
        },
        reviews: {
            total: 201,
            avg_rating: 4.3
        },
        gallery: [
            placeholder,
            placeholder1,
            placeholder2,
            placeholder3
        ],
        contact: {},
        socials: {},
        work_score: 70,
        isVerified: false,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1026",
        featured: true,
        name: "Kigali Public Library",
        slug: "kigali-public-library",
        type: "library",
        description: "Quiet study environment with structured seating and minimal distractions.",
        teaser: "Silent focus in the city center.",
        location: {
            area: "Kacyiru",
            address: "KN 3 Rd",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Kigali+Public+Library",
            latitude: -1.9499,
            longitude: 30.0588
        },
        workEnvironment: {
            wifi_quality: "good",
            power_reliability: "mostly",
            noise_level: "quiet",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$"
        },
        best_time: "Weekdays 9am-4pm",
        amenities: {
            security: true
        },
        reviews: {
            total: 120,
            avg_rating: 4.2
        },
        gallery: [
            placeholder2,
            placeholder1,
            placeholder2,
            placeholder3
        ],
        contact: {},
        socials: {},
        work_score: 84,
        isVerified: true,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1027",
        featured: true,
        name: "Heaven Restaurant & Boutique Hotel",
        slug: "heaven-kimisagara",
        type: "restaurant",
        description: "Popular expat-friendly spot with good WiFi and scenic terrace seating.",
        teaser: "Terrace views and reliable connectivity.",
        location: {
            area: "Kimisagara",
            address: "7 KN 29 St",
            city: "Kigali",
            map_link: "https://maps.app.goo.gl/aUuVMPh58RbXd1Ft5",
            latitude: -1.9468614316123372,
            longitude: 30.06009137550167
        },
        workEnvironment: {
            wifi_quality: "good",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "excellent",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$$"
        },
        best_time: "Weekday afternoons",
        amenities: {
            outdoor_seating: true,
            parking: true,
            food_available: true
        },
        reviews: {
            total: 320,
            avg_rating: 4.6
        },
        gallery: [
            placeholder3,
            placeholder1,
            placeholder2,
            placeholder3
        ],
        contact: {
            phone: "250788486581",
            email: "heavenresto@gmail.com"
        },
        socials: {
            website: "http://www.heavenrwanda.com/"
        },
        work_score: 88,
        isVerified: true,
        created_at: "2026-02-19"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1028",
        featured: false,
        name: "Sundowner Bar & Grill",
        slug: "sundowner-kimihurura",
        type: "bar",
        description: "Lively sports bar that works best for casual laptop sessions before evening rush.",
        teaser: "Good WiFi before the game-night noise kicks in.",
        location: {
            area: "Kimihurura",
            address: "KG 667 St",
            city: "Kigali",
            map_link: "https://maps.google.com/?q=Sundowner+Kigali",
            latitude: -1.9448,
            longitude: 30.0894
        },
        workEnvironment: {
            wifi_quality: "good",
            power_reliability: "mostly",
            noise_level: "loud",
            seating_comfort: "basic",
            work_friendly_hours: false
        },
        cost: {
            price_range: "$$"
        },
        best_time: "Weekdays 10am-3pm",
        amenities: {
            parking: true,
            food_available: true
        },
        reviews: {
            total: 250,
            avg_rating: 4.1
        },
        gallery: [
            placeholder1,
            placeholder1,
            placeholder2,
            placeholder3
        ],
        contact: {},
        socials: {},
        work_score: 60,
        isVerified: false,
        created_at: "2026-02-19"
    }
];
const spots = [
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1029",
        featured: true,
        name: "Fab Cafe Kigali",
        slug: "fab-cafe-kigali",
        type: "cafe",
        description: "Fab Cafe Kigali is located in the bustling FabLab Rwanda hub in Kacyiru, near Golf and MINAGRI. It offers a relaxed and well-organized workspace with comfortable desks and seating, ideal for full-day work sessions. The cafe serves a variety of drinks, fast food, and lunch options Monday through Friday, all at affordable prices comparable to other local cafes. Reliable power and strong WiFi make it easy to stay productive, while the calm, creative environment encourages focus. Regular visitors enjoy the blend of innovation hub energy with everyday cafe convenience. Its central location makes it accessible for both locals and visitors seeking a quality workspace with cafe vibes.",
        teaser: "All-day work-friendly cafe with strong WiFi and affordable eats.",
        location: {
            area: "Kacyiru",
            address: "44 KG 548 St",
            city: "Kigali",
            map_link: "https://www.google.com/maps/place/Fab+Cafe+Kigali/@-1.939463836687829,30.088147974487235,17z",
            latitude: -1.939463836687829,
            longitude: 30.088147974487235
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "excellent",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$",
            min_spend: null,
            entry: "Free"
        },
        best_time: "8am–5pm",
        amenities: {
            air_conditioning: false,
            parking: true,
            food_available: true,
            coffee_quality: "good"
        },
        reviews: {
            total: 4,
            avg_rating: 4.0
        },
        gallery: [
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772479259/1_evwiie.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480344/2_gfudzi.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480348/3_heil4b.webp"
        ],
        contact: {
            phone: "+250788756286"
        },
        socials: {},
        work_score: 78,
        isVerified: true,
        created_at: "2026-03-04"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1030",
        featured: false,
        name: "Question Coffee Gishushu",
        slug: "question-coffee-gishushu",
        type: "cafe",
        description: "Question Coffee in Gishushu offers Rwanda's premier specialty coffee experience in a bright and welcoming space. Expertly trained baristas and roasters craft creative drinks, while the cafe emphasizes sustainability by working directly with women farmers. The environment combines casual charm with functional seating, reliable power, and strong WiFi, making it ideal for both work and social meetups. Affordable beverages and light meals keep visitors energized, and the calm atmosphere allows for focus or relaxation. This location is a hub for coffee enthusiasts and professionals alike, blending social impact with excellent cafe culture in Kigali.",
        teaser: "Premium specialty coffee, sustainable sourcing, and work-friendly vibes.",
        location: {
            area: "Gishushu",
            address: "8 KG 8 Ave",
            city: "Kigali",
            map_link: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.4967027348735!2d30.099695375502176!3d-1.9546881316090783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca68ed5b87e6f%3A0x5f882830203e0aa3!2sQuestion%20Coffee%20Gishushu!5e0!3m2!1sen!2srw!4v1772632815184!5m2!1sen!2srw",
            latitude: -1.9546881316090783,
            longitude: 30.099695375502176
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$",
            min_spend: null,
            entry: "Free"
        },
        best_time: "Weekdays 8am–6pm",
        amenities: {
            air_conditioning: true,
            parking: true,
            food_available: true,
            coffee_quality: "excellent"
        },
        reviews: {
            total: 214,
            avg_rating: 4.6
        },
        gallery: [
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480119/5_napzzl.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480333/2_gsbp02.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772479342/6_pjqbo2.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480340/3_qmbugv.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772479348/1_zac7yy.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772479344/4_psxqye.webp"
        ],
        contact: {
            phone: "+250781968027"
        },
        socials: {
            twitter: "https://twitter.com/questioncaferw",
            facebook: "https://facebook.com/questioncaferw",
            instagram: "https://instagram.com/questioncaferw",
            website: "https://www.questioncoffee.com/"
        },
        work_score: 89,
        isVerified: false,
        created_at: "2026-03-04"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1031",
        featured: false,
        name: "Question Coffee Kiyovu",
        slug: "question-coffee-kiyovu",
        type: "cafe",
        description: "Question Coffee in Kiyovu continues Rwanda’s specialty coffee tradition in a stylish, modern environment. Visitors can enjoy expertly roasted and crafted beverages, sustainable sourcing directly from women farmers, and a cafe atmosphere designed for both work and leisure. Comfortable seating, strong WiFi, and reliable power make it perfect for all-day work sessions, casual meetings, or coffee appreciation. Light meals and affordable drinks complement the coffee experience, providing a balanced space for productivity and relaxation. The cafe’s commitment to social impact and high-quality coffee culture makes it a standout destination in Kigali. Every visit supports farmer training and community development.",
        teaser: "Stylish cafe, specialty coffee, and sustainable sourcing.",
        location: {
            area: "Kiyovu",
            address: "House 31, KN 41 St",
            city: "Kigali",
            map_link: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.493647204775!2d30.06756207448731!3d-1.9559741367237402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca7008d31cde3%3A0x1e63f2b063bb5104!2sQuestion%20Coffee%20Kiyovu!5e0!3m2!1sen!2srw!4v1772632790259!5m2!1sen!2srw",
            latitude: -1.9559741367237402,
            longitude: 30.06756207448731
        },
        workEnvironment: {
            wifi_quality: "excellent",
            power_reliability: "always",
            noise_level: "moderate",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$$",
            min_spend: null,
            entry: "Free"
        },
        best_time: "Weekdays 8am–6pm",
        amenities: {
            air_conditioning: true,
            parking: true,
            food_available: true,
            coffee_quality: "excellent"
        },
        reviews: {
            total: 198,
            avg_rating: 4.5
        },
        gallery: [
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480333/2_gsbp02.webp",
            "https://res.cloudinary.com/drhaymf2z/image/upload/v1772480119/5_napzzl.webp",
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq8nGvSj6_rRAj9i3Tdof6pPanqK3ubm9Nb0tfRJvb5yFQN5lVcJYnLOha1YFjNSGS2WAstx5puJj5fR3uuP1qKJyZLS-IJhDKDdO2kz6IeYtdgf6kUKcXB_64YN-ZLCDNWnB8=s1360-w1360-h1020-rw"
        ],
        contact: {
            phone: "+250791212910"
        },
        socials: {
            twitter: "https://twitter.com/questioncaferw",
            facebook: "https://facebook.com/questioncaferw",
            instagram: "https://instagram.com/questioncaferw",
            website: "https://www.questioncoffee.com/"
        },
        work_score: 88,
        isVerified: false,
        created_at: "2026-03-04"
    },
    {
        id: "9f1c2a7e-6b4d-4c91-8e2f-3a7b5d9c1032",
        featured: true,
        name: "Kigali Public Library",
        slug: "rwanda-national-library",
        type: "library",
        description: "The Kigali Public Library, officially known as Inkoranyabitabo y'Igihugu, is Rwanda's national library and a hub for learning, research, and community collaboration. Founded in 1989 and opened in 2012, the library offers both printed and digital collections, supporting diverse user needs from quiet study to collaborative projects. Its environment is peaceful and extremely quiet, ideal for focused work, though power outlets are limited, so plan accordingly. Visitors can also rent private offices for extended sessions. Reliable WiFi covers most areas, and the library staff provide support for all types of work. Centrally located on KN 8 Ave, it’s easily accessible and provides a professional, studious atmosphere for students, professionals, and researchers alike.",
        teaser: "Quiet, professional workspace with digital & print collections.",
        location: {
            area: "Kigali City Center",
            address: "338H+783, KN 8 Ave",
            city: "Kigali",
            map_link: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.543781923925!2d30.076073674487237!3d-1.9347655366776944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca6bad0e6e8f1%3A0xaefc53eb751c9253!2sKigali%20Public%20Library!5e0!3m2!1sen!2srw!4v1772633269100!5m2!1sen!2srw",
            latitude: -1.9347655366776944,
            longitude: 30.076073674487237
        },
        workEnvironment: {
            wifi_quality: "good",
            power_reliability: "limited",
            noise_level: "quiet",
            seating_comfort: "good",
            work_friendly_hours: true
        },
        cost: {
            price_range: "$",
            min_spend: null,
            entry: "Free"
        },
        best_time: "Weekdays 9am–8pm",
        amenities: {
            security: true,
            air_conditioning: false,
            food_available: false,
            coffee_quality: null,
            outdoor_seating: false
        },
        reviews: {
            total: 120,
            avg_rating: 4.4
        },
        gallery: [
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq8EFr5-YIJO6cn1aDBwr2KnTzULfo4IrPEopkDL3RI6HOyrstvmICNsjCY_GLf-UQLCNJFi0CVzrva9sOVzR5QwoKphsIUksQoEeTLq_lK5ynhiboMFSi4T9jUq1s157dcQfqk=w243-h174-n-k-no-nu",
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAwersldFhNZozAX9rTlTDsRrAnY9AVEGwkpPa5c4r1ULLtyurO11KGLzSlCxZ4Dabk5CJJbCuBzXegjO5gq8Q1JtNgmBw8MrWkFwsIKJCl2W7eMLUXWrwBoROD8Ax5oddwlWRJPIsyg=w243-h174-n-k-no-nu",
            "https://lh3.googleusercontent.com/gps-cs-s/AHVAweopgqFUZydCTCxRoYAUAgbSazjTZvKRTSlip1OkFJ14ZE0LDU3e4liRi1ThgJPqrC0crT1bttmpxOKj7JNBnUxGNjBp2RWGvzpjEIdl97U0FgpfYBWybXi9i57yf7gAy783f7VW=w243-h304-n-k-no-nu"
        ],
        contact: {
            phone: "+250788500777"
        },
        socials: {},
        work_score: 85,
        isVerified: true,
        created_at: "2026-03-04"
    }
];
function slugify(text) {
    return text.toString().trim().toLowerCase().replace(/\s+/g, "-").replace(/[^\w\-]+/g, "").replace(/\-\-+/g, "-").replace(/^-+/, "").replace(/-+$/, "");
}
}),
"[project]/components/Header.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$tb$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-icons/tb/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const username = "Victor Iwm.";
function Header() {
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "header",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "content",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "logo",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                src: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["assets"].brand.logowhite,
                                alt: "WorkFrom Kigali",
                                width: 120,
                                height: 32,
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/components/Header.jsx",
                                lineNumber: 20,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/Header.jsx",
                            lineNumber: 19,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "bar",
                            "aria-label": "Main navigation",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/spots",
                                    "aria-label": "Search spots",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": "Search",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$tb$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TbSearch"], {}, void 0, false, {
                                                fileName: "[project]/components/Header.jsx",
                                                lineNumber: 32,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/Header.jsx",
                                            lineNumber: 31,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.jsx",
                                        lineNumber: 30,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/Header.jsx",
                                    lineNumber: 29,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "avatar",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        src: `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=8c8c8c&color=fff`,
                                        alt: username,
                                        width: 38,
                                        height: 38,
                                        crossOrigin: "anonymous"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Header.jsx",
                                        lineNumber: 37,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/Header.jsx",
                                    lineNumber: 36,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Header.jsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Header.jsx",
                    lineNumber: 18,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/Header.jsx",
                lineNumber: 17,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/components/Header.jsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Header.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__3af9eb42._.js.map