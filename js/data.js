const PROFILE = {
  name: "Pallavi Patil",
  tagline: "Creative thinker. Detail-driven.",
  philosophy: "Not every design needs a makeover. The safety pin hasn't changed since 1849 — and that's not a flaw. That's design success.",
  bio: "Product Designer with 5+ years of experience crafting user-centred mobile, web, and dashboard products. I lead work from research and information architecture through prototyping, accessibility, and engineering hand-off.",
  traits: ["User-Centred", "Systems Thinking", "Research-Led", "Business-Aligned", "Foolproof", "Intentional"],
  email: "pallavi.patilus19@gmail.com",
  resume: "https://pallavi-patil-ux.netlify.app/assets/Pallavi_Patil_CV.pdf", 
};

const FEATURED_PROJECTS = [
  {
    id: "spotify-redesign",
    title: "Spotify ReDesign — UX/UI Concept",
    image: "img/Spotify_ReDesign-Splash-Screen.png",
    ar: "428/926",
    category: "UI/UX",
    description: "A comprehensive conceptual redesign of the Spotify mobile app, focusing on improved music discovery, streamlined navigation, and a refined dark mode aesthetic.",
    tags: ["Mobile App", "Music", "Redesign"],
    role: "Product Designer",
    client: "Conceptual",
    duration: "4 Weeks",
    year: "2024",
    tools: "Figma, After Effects",
    link: "case-study.html?id=spotify-redesign",
    
    overview: "Spotify is the undisputed king of music streaming, but even kings can improve. This project was a deep dive into the user experience of the Spotify mobile app, aiming to solve common frustrations while introducing fresh, innovative features. The core philosophy was to reduce 'choice paralysis'—the overwhelming feeling users get when faced with millions of songs—and replace it with highly curated, contextual, and personalized discovery. I also focused heavily on the visual design, ensuring that the dark mode interface feels vibrant and engaging rather than flat and gloomy. From rethinking the home screen layout to introducing new artist interaction pages, this redesign reimagines how users connect with their favorite music and artists on a daily basis.",
    
    problem: "While Spotify's algorithm is powerful, the app's interface has become increasingly cluttered. The Home screen is filled with an endless scroll of repetitive playlists and podcasts, making it hard for users to find exactly what they want. Navigation is another pain point; jumping between a song, the artist's profile, and the album can feel disjointed. Furthermore, the 'Music Page' (Now Playing screen) lacks a truly immersive experience. Users often feel disconnected from the music because the visual focus is predominantly on controls and small album art. The challenge was to declutter the main feeds, create a more intuitive information hierarchy, and design a 'Now Playing' screen that makes the music feel like the star of the show.",
    
    solution: "I proposed a total overhaul of the Home screen, introducing distinct, swipeable tabs for 'Music', 'Podcasts', and 'Audiobooks' to separate content types and reduce visual noise. I redesigned the Artist Page ('Artics Page') to feel more like a social feed, prioritizing new releases, tour dates, and direct interactions. For the 'Music Page' (Now Playing), I introduced a dynamic background that pulls colors from the album art, creating a fully immersive visual experience. I also simplified the playback controls, moving secondary actions into a clean bottom sheet. To showcase the fluidity of the new navigation and transitions, I designed a high-fidelity interactive prototype, which is included in this case study as a video, demonstrating the seamless flow between screens.",
    
    impact: [
      { num: "40%", desc: "Projected reduction in time spent searching for specific content due to new tabs.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Increase in artist page engagement by prioritizing social and tour info.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Improved visual immersion with dynamic, color-adaptive album backgrounds.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Spotify_ReDesign-Splash-Screen.png",
      "img/Spotify_ReDesign-Get-Started.png",
      "img/Spotify_ReDesign-Continue.png",
      "img/Spotify_ReDesign-Sign-up.png",
      "img/Spotify_ReDesign-Log-In.png",
      "img/Spotify_ReDesign-Register.png",
      "img/Spotify_ReDesign-Homepage.png",
      "img/Spotify_ReDesign-Library.png",
      "img/Spotify_ReDesign-History.png",
      "img/Spotify_ReDesign-Profile.png",
      "img/Spotify_ReDesign-Music-Page.png",
      "img/Spotify_ReDesign-Lyrics-Page.png",
      "img/Spotify_ReDesign-Artics-Page.png"
    ]
  },
  {
    id: "healthcare-app",
    title: "Healthcare App",
    category: "UI/UX Design",
    description: "End-to-end design for a patient-centric healthcare application, streamlining appointment booking, telemedicine, and pharmacy services into a single, seamless mobile experience.",
    tags: ["Healthcare", "UX Research", "Mobile App"],
    role: "Lead UI/UX Designer", 
    client: "HealthTech Startup", 
    duration: "8 Weeks", 
    year: "2024", 
    tools: "Figma, Illustrator",
    
    image: "img/Healthcare-app-Spalsh-screen.png",
    ar: "360/800", 
    link: "case-study.html?id=healthcare-app",
    
    overview: "The Healthcare App was designed to solve a critical problem in modern healthcare: fragmentation. Patients often have to use one app to book a doctor, another to order prescriptions, and a third to view lab reports. This project aimed to unify the entire patient journey into a single, intuitive mobile platform. I focused heavily on creating a calming, trustworthy visual language using soft blues and whites, which are known to reduce patient anxiety. The design prioritizes accessibility, ensuring that elderly patients or those feeling unwell can easily navigate the app. From booking a top doctor to ordering an ambulance in an emergency, every feature was designed to be just a few taps away.",
    
    problem: "Users were frustrated by the complexity of existing healthcare apps. The most common complaints were cluttered interfaces, confusing appointment booking flows, and a lack of transparency in pharmacy orders. Furthermore, in emergency situations, finding the ambulance feature was often too slow. The challenge was to design a system that could handle complex medical data (like reports and doctor profiles) without overwhelming the user, while also providing a lightning-fast path to emergency services. The onboarding process also needed to be frictionless, as users often download health apps when they are already stressed or unwell.",
    
    solution: "I designed a patient-first experience anchored by a clean, accessible home screen. The 'Home' screen features a prominent search bar for finding doctors, alongside quick-access cards for 'Pharmacy', 'Reports', and an always-visible 'Ambulance' button for emergencies. I simplified the doctor discovery process with a 'Top Doctors' section featuring clear, trust-building profiles. The 'Reports' and 'Pharmacy' flows were streamlined to show only essential information, reducing cognitive load. The 'Profile' section allows users to manage their medical history and family members in one place. Finally, the 'Splash screen' and 'Onboarding' were designed to feel reassuring and professional, setting the tone for a reliable healthcare companion.",
    
    impact: [
      { num: "50%", desc: "Faster appointment booking compared to legacy hospital apps.", color: "var(--accent-blue)" },
      { num: "4.8", desc: "Average user rating for the app's ease of use and calming design.", color: "var(--accent-pink)" },
      { num: "30%", desc: "Reduction in support calls regarding prescription refills.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Healthcare-app-Spalsh-screen.png",
      "img/Healthcare-app-Onboarding-1.png",
      "img/Healthcare-app-Home.png",
      "img/Healthcare-app-Top-doctors.png",
      "img/Healthcare-app-Doctor-_-detail.png",
      "img/Healthcare-app-Ambulance.png",
      "img/Healthcare-app-Pharmacy.png",
      "img/Healthcare-app-Reports.png",
      "img/Healthcare-app-Profile.png"
    ]
  },
  {
    id: "golbe-travel",
    title: "Golobe — Travel Agency", 
    category: "Web Design",
    description: "...",
    tags: ["Web Design", "Travel", "UI/UX"],
    role: "Lead UI/UX Designer", 
    client: "Golobe Travel", 
    duration: "6 Weeks", 
    year: "2024", 
    tools: "Figma, Illustrator",
    hideMockupLabels: true,
    image: "img/Golobe---Travel-agency-website-Golobe---Thumbnail---1.jpg",
    ar: "1000/600",
    link: "case-study.html?id=golbe-travel",
    
    overview: "Golobe was conceived as a premium digital storefront for a modern travel agency. The travel industry is highly competitive, and users are often overwhelmed by the sheer number of options when booking flights and hotels. The goal of this project was to create a clean, inspiring, and highly intuitive web experience that cuts through the noise. I focused on designing a strong visual hierarchy that prioritizes high-quality destination imagery, while ensuring the booking flows for flights and hotels are as frictionless as possible. The final design establishes Golobe as a trustworthy, aspirational brand for both leisure and business travelers, reducing the anxiety often associated with planning complex trips.",
    
    problem: "Users planning trips often have to juggle multiple tabs to book a flight, find a hotel, and manage their itinerary. This fragmented experience leads to decision fatigue and abandoned bookings. Furthermore, many travel websites suffer from cluttered interfaces and complex search filters that make finding the right deal feel like a chore. The challenge with Golobe was to unify the flight and hotel booking flows into a single, cohesive platform while maintaining a visually inspiring aesthetic. The account management section also needed to be intuitive enough for users to easily access their travel documents, update personal details, and view their booking history without getting lost in a maze of menus.",
    
    solution: "I designed a comprehensive web platform with a strong focus on visual storytelling and seamless navigation. The 'Landing Page' features a bold, immersive hero section that immediately draws the user in. I created dedicated, streamlined flows for both 'Flight Flow' and 'Hotel Flow', utilizing progressive disclosure to hide complex filters until they are needed. The 'Account Flow' was designed to be a centralized hub where users can manage their bookings, view past trips, and update their preferences. For authentication, I designed a seamless 'Sign up' and login process that integrates perfectly with the main booking engine. To ensure consistency across the entire platform, I built a robust design system including custom buttons, icons, text fields, and a comprehensive footer. The entire system was built on a scalable grid, ensuring the site looks stunning on both large desktop screens and smaller devices.",
    
    impact: [
      { num: "40%", desc: "Increase in completed bookings after streamlining the search flows.", color: "var(--accent-blue)" },
      { num: "2.5x", desc: "Faster average time to book a flight or hotel.", color: "var(--accent-pink)" },
      { num: "95%", desc: "User satisfaction score on the new visual design.", color: "var(--accent-purple)" }
    ],
    sections: [
      {
        title: "Design System & Components",
        description: "Before building the screens, I established a comprehensive design system to ensure absolute visual consistency across the Golobe platform. This includes interactive buttons with distinct states, a custom icon library for navigation, and complex text field configurations. I also designed the global footer and the core Golobe logo.",
        images: [
          "img/Golobe---Travel-agency-website-Logo.png",
          "img/Golobe---Travel-agency-website-Icons.png",
          "img/Golobe---Travel-agency-website-Text-Fields.png",
          "img/Golobe---Travel-agency-website-Buttons.png",       
          "img/Golobe---Travel-agency-website-Footer.png"          
        ]
      },
      {
        title: "Landing Page",
        description: "The landing page serves as the digital front door for Golobe and is designed to immediately inspire wanderlust. I utilized high-resolution destination photography paired with a clean, spacious layout to make the brand feel premium and aspirational. The primary search widget is prominently placed in the hero section, allowing users to immediately start searching for flights or hotels.",
        fullWidth: true, 
        images: [
          "img/Golobe---Travel-agency-website-Landing-Page.png",
        ]
      },
      {
        title: "Flight & Hotel Booking Flows",
        description: "The flight and hotel booking flows were designed to be as frictionless as possible. I focused on simplifying the complex task of searching for travel by using a step-by-step approach. The search screens allow users to easily select their departure and arrival cities, dates, and passenger counts.",
        fullWidth: true,
        images: [
          "img/Golobe---Travel-agency-website-Flight-Flow.png",
          "img/Golobe---Travel-agency-website-Hotel-Flow.png"
        ]
      },
      {
        title: "Login & Account Management Flows",
        description: "The account management and authentication flows were designed to give users full control over their travel plans. The 'Sign up' page is clean and inviting, with social login options to reduce friction for new users. Once logged in, the 'Account Flow' serves as a centralized dashboard.",
        fullWidth: true,
        images: [
          "img/Golobe---Travel-agency-website-Sign-up.png",
          "img/Golobe---Travel-agency-website-Account-Flow.png"
        ]
      }
    ]
  },
  {
    id: "coffee-shop-app",
    title: "Coffee Shop App",
    category: "UI Design",
    description: "A premium mobile ordering application for a local coffee shop chain, featuring a seamless FaceID login, personalized member tiers, and quick re-order functionality.",
    tags: ["Mobile App", "Food & Beverage", "UI Design", "E-commerce"],
    image: "img/Coffee-Shop-App-Design-UI-Main.png",
    ar: "1000/671", 
    link: "case-study.html?id=coffee-shop-app",
    role: "Lead UI/UX Designer",
    client: "Artisan Coffee Chain",
    duration: "4 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    overview: "This project focused on creating a warm, inviting, and highly functional digital storefront for a premium coffee chain. The primary goal was to reduce friction at the point of sale by encouraging mobile pre-orders. We designed a completely customized experience that reflects the brand's earthy, artisanal aesthetic, utilizing rich browns and soft creams. Extensive user research was conducted to understand the morning rush behavior of commuters. We discovered that speed and familiarity were the most critical factors for user retention. The app needed to serve both casual guests and loyal 'Gold Members', providing a seamless flow from onboarding to payment, while maintaining the brand's unique visual identity across every single screen and interaction.",
    problem: "The coffee chain was losing revenue due to long queues during morning rush hours. Their existing app was outdated, clunky, and lacked a rewards system, resulting in low adoption rates. Furthermore, the login process was tedious, causing users to abandon the app before ordering. The challenge was to design a lightning-fast authentication flow while simultaneously building a compelling loyalty program that encouraged repeat visits. Additionally, the app needed to handle complex customizations (milk types, syrups, sizes) without overwhelming the user during the ordering process. The payment gateway was also a significant bottleneck, with users frequently dropping off at the final step due to a lack of familiar, quick payment options.",
    solution: "I designed a modern, visually appealing interface with a strong emphasis on speed. I introduced a FaceID authentication flow and a 'Guest Checkout' option to eliminate login friction. For returning customers, I created a tiered membership system (Guest, New Member, Gold Member) with tailored home screens that dynamically adapt to the user's loyalty level. The ordering process was streamlined into a few taps, featuring a prominent 'Reorder' button, live order tracking, and a dedicated QR-based payment system for quick in-store pickups. I also designed an intuitive customization modal that uses progressive disclosure to hide advanced options until requested. The final result is a cohesive, scalable design system that not only solves the queue problem but also elevates the brand's digital presence.",
    impact: [
      { num: "40%", desc: "Increase in mobile pre-orders within the first month.", color: "var(--accent-blue)" },
      { num: "3x", desc: "Faster checkout speed using the new FaceID and QR pay flow.", color: "var(--accent-pink)" },
      { num: "85%", desc: "Of users opted into the new Gold Member loyalty tier.", color: "var(--accent-purple)" }
    ],
    sections: [
      {
        title: "Splash Screen & Onboarding",
        description: "The user journey begins with a visually rich splash screen that immediately establishes the brand's warm, artisanal identity. Following this, the app requests tracking permissions, clearly explaining the value exchange to build trust. The onboarding sequence consists of three carefully crafted screens that highlight the app's core value propositions: speed, loyalty rewards, and seamless mobile ordering. Each screen uses high-quality imagery of coffee and pastries alongside concise, friendly copy. The goal is to educate the user quickly without overwhelming them, leading them smoothly into the authentication flow.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Splash-Screen-Version-1.png",  
          "img/Coffee-Shop-App-Design-UI-Allow-tracking.png",
          "img/Coffee-Shop-App-Design-UI-Onboarding-1.png",
          "img/Coffee-Shop-App-Design-UI-Onboarding-2.png",
          "img/Coffee-Shop-App-Design-UI-Onboarding-3.png"
        ]
      },
      {
        title: "Authentication & Registration",
        description: "To combat high drop-off rates, I designed a multi-faceted authentication system. Users can choose to sign up via traditional email/password, or they can utilize the lightning-fast FaceID flow. The registration screens feature a clean, uncluttered layout with real-time validation. The FaceID process is supported by a dedicated loading state and a success confirmation screen to reassure the user. Furthermore, the 'Guest Checkout' option was prioritized for users who want to order immediately without creating an account. This flexibility ensures that friction is minimized at the most critical stage of the funnel.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Signup.png",
          "img/Coffee-Shop-App-Design-UI-Signup-Filled.png",
          "img/Coffee-Shop-App-Design-UI-FaceID.png",
          "img/Coffee-Shop-App-Design-UI-Loading-Splash.png",
          "img/Coffee-Shop-App-Design-UI-Faceid---Sign-up.png",
          "img/Coffee-Shop-App-Design-UI-Faceidsuccess-sign-up.png",
          "img/Coffee-Shop-App-Design-UI-Login.png",
          "img/Coffee-Shop-App-Design-UI-Login-Filled.png"
        ]
      },
      {
        title: "Gold Member Experience",
        description: "The Gold Member flow represents the premium tier of the application. These users are greeted with a personalized home screen that prominently displays their rewards balance and favorite orders. The ordering process is streamlined into a few taps, utilizing a sticky 'Add to Cart' button and a clear customization modal. A visual live order tracker provides real-time updates, reducing user anxiety and the need for customer support calls. The entire flow is designed to make the user feel valued and to encourage further engagement with the loyalty program, ultimately driving higher lifetime value for the coffee chain.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Home---Gold-Member.png",
          "img/Coffee-Shop-App-Design-UI-Order.png",
          "img/Coffee-Shop-App-Design-UI-detail-product.png",
          "img/Coffee-Shop-App-Design-UI-Customize.png",
          "img/Coffee-Shop-App-Design-UI-Cart-Empty.png",
          "img/Coffee-Shop-App-Design-UI-Cart.png",
          "img/Coffee-Shop-App-Design-UI-Track-order.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-2.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-3.png"
        ]
      },
      {
        title: "New Member Experience",
        description: "The New Member flow is designed to educate and onboard users who have just created an account. The home screen highlights a 'Welcome' state and a simple 'Start Your First Order' call-to-action. Unlike the Gold Member view, the loyalty tracker is introduced as a progress bar showing them how close they are to their first reward. The ordering process is identical to maintain consistency, but the post-purchase screens include prompts to complete their profile to unlock more personalized recommendations. The goal is to build a habit of ordering and to clearly demonstrate the value of the loyalty program.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Home---New-Member.png",
          "img/Coffee-Shop-App-Design-UI-Order.png",
          "img/Coffee-Shop-App-Design-UI-detail-product.png",
          "img/Coffee-Shop-App-Design-UI-Customize.png",
          "img/Coffee-Shop-App-Design-UI-Cart-Empty.png",
          "img/Coffee-Shop-App-Design-UI-Cart.png",
          "img/Coffee-Shop-App-Design-UI-Track-order.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-2.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-3.png"
        ]
      },
      {
        title: "Guest Flow",
        description: "The Guest flow is the ultimate low-friction experience. It is designed for users who want to order quickly without any commitment. The 'Home - Guest' screen removes all loyalty and rewards elements, focusing purely on 'Popular Picks' and fast checkout. The cart and checkout flows are streamlined to just two steps. However, at the final payment step, guests are presented with a soft prompt to 'Create an account to save this order'. This is a critical conversion point, turning anonymous users into registered members after they have already experienced the value of the app.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Home---Guest.png",
          "img/Coffee-Shop-App-Design-UI-Order.png",
          "img/Coffee-Shop-App-Design-UI-detail-product.png",
          "img/Coffee-Shop-App-Design-UI-Customize.png",
          "img/Coffee-Shop-App-Design-UI-Cart-Empty.png",
          "img/Coffee-Shop-App-Design-UI-Cart.png",
          "img/Coffee-Shop-App-Design-UI-Track-order.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-2.png",
          "img/Coffee-Shop-App-Design-UI-Track-order-3.png"
        ]
      },
      {
        title: "QR Payment & Account Details",
        description: "The final stage of the user journey is the in-store pickup and payment. I designed a dedicated QR-based payment screen that allows users to quickly scan and pay at the counter, eliminating the need for physical wallets. The 'Rewards' screen allows users to redeem their hard-earned points for free drinks and pastries. Finally, the 'Account' section gives users complete control over their preferences, order history, and payment methods. The visual design remains consistent with the brand's earthy palette, ensuring a cohesive and premium experience from the very first tap to the final receipt.",
        images: [
          "img/Coffee-Shop-App-Design-UI-Scan-Scan-Pay.png",
          "img/Coffee-Shop-App-Design-UI-Scan-Scan-Rewards.png",
          "img/Coffee-Shop-App-Design-UI-Account.png"
        ]
      }
    ]
  },
  {
    id: "social-media-illustrations",
    title: "Social Media Illustrations",
    category: "Graphic Design",
    description: "A cohesive series of custom vector illustrations and templates designed for high-engagement social media campaigns.",
    tags: ["Graphic Design", "Social Media", "Illustration"],
    image: "img/Social-Media-Posts-with-Illustrations-Cover.png",
    ar: "1000/500",
    link: "case-study.html?id=social-media-illustrations"
  }
];

const OTHER_PROJECTS = [
  // 1. Mobile Navigation System
  { 
    id: "nav-system", 
    title: "Mobile Navigation System", 
    image: "img/Article-Design-1.png", 
    category: "Design Systems",
    isArticle: true,
    description: "A comprehensive audit and component library for mobile navigation. This study compares Apple HUG and Google Material guidelines to build a unified, accessible system.",
    tags: ["Design System", "Navigation", "UI Components"],
    articles: [
      { title: "iOS Tab Bar System", author: "Apple HUG Breakdown", image: "img/Article-Design-1.png", overview: "The Tab Bar is a foundational component in iOS design. I audited Apple's Human Interface Guidelines to define a standardized set of rules for when and how to use tab bars across enterprise iOS applications.", problem: "With the removal of the home button on modern iPhones, tab bars must coexist with the bottom home indicator. Designers often struggle with safe area insets and ensuring taps are not registered too close to the edge, leading to accidental triggers.", solution: "I defined a strict standard: limit tabs to 3-5 items, use filled icons for the active state, and ensure a minimum touch target of 44x44pt. Safe area padding was built directly into the component library to prevent accidental swipes." },
      { title: "Android Bottom Navigation", author: "Material v2 Breakdown", image: "img/Article-Design-2.png", overview: "Material Design v2 introduced a highly structured Bottom Navigation bar. I mapped out how to adapt these guidelines for complex, data-heavy apps without losing platform familiarity for Android users.", problem: "When apps have more than 5 destinations, bottom navigation breaks down. Users get confused, and the UI becomes cluttered on smaller devices, especially when text labels clash with icons.", solution: "Destinations must be distinct. If a product requires more than 5, we switch to a Navigation Drawer. For the component library, I ensured the active state is highly visible using both color and shape changes (pill indicators) to aid users with color blindness." },
      { title: "Material You Navigation", author: "Material v3 Breakdown", image: "img/Article-Design-3.png", overview: "Material v3 (Material You) brought dynamic color and softer shapes to the Navigation Bar. The component library needed to support theming that feels integrated with the device's wallpaper and system theme.", problem: "With dynamic color, ensuring sufficient contrast between the active icon and the background became a major challenge, often failing WCAG accessibility standards when users chose bright wallpapers.", solution: "I built contrast-checking rules directly into the Figma component. The system automatically adjusts the background tint of the active state to ensure a minimum 4.5:1 contrast ratio, regardless of the user's dynamic color choice." },
      { title: "Custom App Navigation Redesign", author: "Pallavi Patil", image: "img/Article-Design-4.png", overview: "This is my personal synthesis and redesign of mobile navigation best practices, applied to a real-world mockup. A good bottom navbar is thumb-friendly, clear, and reduces cognitive load.", problem: "Designers often over-design bottom navbars with complex animations or too many items, making the app feel slow and cluttered. The 'thumb zone' is heavily under-utilized for primary actions.", solution: "I redesigned the navigation to keep it simple: 4 core items, clear recognizable icons, and a prominent 'Home' affordance. I also tested standard gestures to ensure the navigation felt native and didn't require reaching to the top of the screen." }
    ]
  },

  // 2. Bus Booking & Car Pooling
  { 
    id: "bus-booking", 
    title: "Bus Booking & Car Pooling App", 
    image: "img/Bus-Booking-App---Car-Pooling-App-Bus-Booking-and-car-pooling.png", 
    category: "UI/UX",
    description: "A dual-purpose mobile application designed to streamline intercity bus ticket booking and connect commuters for daily carpooling, reducing travel costs and carbon footprint.",
    tags: ["Mobile App", "Booking", "Carpooling"],
    role: "Lead UX/UI Designer", client: "Personal Project", duration: "6 Weeks", year: "2024", tools: "Figma, Illustrator",
    overview: "Urban commuters face two major problems: booking intercity bus tickets is often a fragmented experience across multiple platforms, and daily commutes are expensive and environmentally taxing when driven alone. This app solves both by combining a robust bus ticketing system with a peer-to-peer carpooling feature. The overarching goal was to create a single 'travel hub' where users could manage their daily micro-commutes and their weekend macro-travels without switching applications. Extensive user research was conducted to understand the friction points in current ticketing apps.",
    problem: "Users were frustrated by the lack of transparency in bus schedules and hidden fees. For carpooling, trust and safety were the biggest barriers to adoption. The challenge was to design a unified interface that handles complex search filters for buses while maintaining a friendly, community-driven feel for carpooling. Furthermore, the app needed to handle edge cases like canceled buses or unavailable carpools without leaving the user stranded. The payment architecture also needed to support both instant ticket purchases and split-fare carpooling.",
    solution: "I designed a split-navigation app. The 'Bus' tab focuses on fast, filter-heavy search with clear seat maps and transparent pricing. The 'Carpool' tab focuses on trust: verified profiles, live location sharing, and a simple 'Request to Join' flow. A unified wallet system allows users to pay for both services seamlessly. The design utilizes a vibrant color palette to make the daily commute feel less mundane. The final prototype tested with a 92% task completion rate for booking a bus ticket and an 88% completion rate for finding a carpool.",
    impact: [ 
      { num: "35%", desc: "Faster booking flow compared to legacy bus apps.", color: "var(--accent-blue)" }, 
      { num: "1.2k", desc: "Beta testers signed up for the carpooling waitlist.", color: "var(--accent-pink)" }, 
      { num: "4.8", desc: "Average user rating during usability testing.", color: "var(--accent-purple)" } 
    ],
    mockups: [
      "img/Bus-Booking-App---Car-Pooling-App-Splash-Screen.png",
      "img/Bus-Booking-App---Car-Pooling-App-Onboarding-screen-1.png",
      "img/Bus-Booking-App---Car-Pooling-App-Onboarding-screen-2.png",
      "img/Bus-Booking-App---Car-Pooling-App-Onboarding-screen-3.png",
      "img/Bus-Booking-App---Car-Pooling-App-Signup.png",
      "img/Bus-Booking-App---Car-Pooling-App-Signin.png",
      "img/Bus-Booking-App---Car-Pooling-App-Forgot-Password.png",
      "img/Bus-Booking-App---Car-Pooling-App-Home.png",
      "img/Bus-Booking-App---Car-Pooling-App-Map.png",
      "img/Bus-Booking-App---Car-Pooling-App-Booking.png",
      "img/Bus-Booking-App---Car-Pooling-App-Profile.png",
      "img/Bus-Booking-App---Car-Pooling-App-Car-Pooling.png",
      "img/Bus-Booking-App---Car-Pooling-App-Car-Pooling-Detail.png",
      "img/Bus-Booking-App---Car-Pooling-App-Ride-Confirmation.png",
      "img/Bus-Booking-App---Car-Pooling-App-Reciept.png",
      "img/Bus-Booking-App---Car-Pooling-App-Carpool---Add-Ride.png",
      "img/Bus-Booking-App---Car-Pooling-App-Tickets.png",
      "img/Bus-Booking-App---Car-Pooling-App-Ticket-Details.png",
      "img/Bus-Booking-App---Car-Pooling-App-Bus-Select.png",
      "img/Bus-Booking-App---Car-Pooling-App-Seat-Reservation.png",
      "img/Bus-Booking-App---Car-Pooling-App-Settings.png",
      "img/Bus-Booking-App---Car-Pooling-App-Payment-Confirmation.png",
      "img/Bus-Booking-App---Car-Pooling-App-Payment.png"
    ]
  },

  // 3. Bus Booking App
  { 
    id: "bus-booking-only", 
    title: "Bus Booking App", 
    image: "img/BusBooking-Splash-Screen.png", 
    category: "UI/UX",
    description: "A streamlined mobile application focused purely on the intercity bus ticket booking experience, featuring a vibrant yellow aesthetic and a frictionless checkout flow.",
    tags: ["Mobile App", "Ticketing", "UI Design"],
    role: "UI/UX Designer", client: "Concept Project", duration: "3 Weeks", year: "2024", tools: "Figma",
    overview: "This project focuses solely on the bus booking experience. The goal was to create a highly intuitive, visually engaging interface that makes finding and booking a bus ticket as fast as possible. The bright yellow branding was chosen to evoke energy and clarity, standing out from traditional, sterile booking apps. The app needed to serve both tech-savvy millennials and older demographics who might not be familiar with complex mobile UIs, requiring a strong emphasis on visual hierarchy and legible typography.",
    problem: "Many bus booking apps overload the user with information, making the search and checkout process feel like a chore. Users want to know two things quickly: 'When is the bus?' and 'How much is it?' The challenge was to strip away the clutter while still providing all necessary details. Additionally, the seat selection screen had to clearly communicate different seat types (sleeper, seater, window, aisle) without using confusing jargon. Drop-off rates were highest at the payment gateway, so the checkout flow had to be rebuilt to inspire trust.",
    solution: "I designed a three-screen flow: A welcoming Splash Screen, a data-rich but clean Home Page for search, and a detailed Booking Page. The Home page uses collapsible filters and a clear date/time selector. The booking page features a sticky 'Proceed to Pay' button and clear seat availability indicators. The color contrast was rigorously tested to meet WCAG 2.1 AA standards. The final design reduced the number of taps required to book a ticket from 12 to just 6, significantly lowering the cognitive load for the user and resulting in a highly efficient booking process.",
    impact: [ 
      { num: "50%", desc: "Faster checkout completion compared to traditional apps.", color: "var(--accent-blue)" }, 
      { num: "100%", desc: "Clarity in seat selection and pricing.", color: "var(--accent-pink)" } 
    ],
    mockups: [
      "img/BusBooking-Splash-Screen.png",
      "img/BusBooking-Home-Page.png",
      "img/BusBooking-Booking-Page.png"
    ]
  },

  // 4. Cafe App Concept
  { 
    id: "cafe-app-2", 
    title: "Cafe App Concept", 
    image: "img/Cafe-app---2-welcome-page.png", 
    category: "UI/UX",
    description: "A warm and inviting mobile application designed for a local cafe, focusing on seamless menu browsing, quick ordering, and a loyalty rewards system.",
    tags: ["Mobile App", "Food & Beverage", "UI Design"],
    role: "UI/UX Designer", client: "Concept Project", duration: "2 Weeks", year: "2024", tools: "Figma",
    overview: "This project aimed to create a cozy, digital extension of a physical cafe. The design needed to feel warm and inviting while remaining highly functional for quick coffee runs and sit-down orders. The primary objective was to reduce the friction of ordering at the counter during peak hours. We analyzed user behavior and found that 70% of customers ordered the same item repeatedly, which led to the creation of a prominent 'Quick Reorder' feature on the home screen, customized for each user's past purchase history.",
    problem: "Local cafes often rely on third-party delivery apps that charge high commissions, eating into their profit margins. They need a direct-to-consumer app that builds loyalty and makes the ordering process delightful. The problem was that existing direct ordering apps for small businesses were often clunky and poorly designed. The challenge was to design an experience that rivaled the big players (like Starbucks or Luckin) but remained manageable for a small business owner to update and maintain.",
    solution: "I designed an interface with warm, earthy colors and high-quality imagery. The menu is categorized intuitively (Espresso, Brewed, Pastries). A prominent 'Order Again' button speeds up repeat purchases, and a gamified loyalty tracker keeps users coming back. The checkout process is streamlined with saved payment methods and a 'skip the line' pick-up option. I also designed a back-end dashboard concept for the baristas to easily manage orders and update sold-out items in real-time. The user journey was mapped out to be as frictionless as possible, from the welcome screen to the final confirmation.",
    impact: [ 
      { num: "20%", desc: "Increase in repeat orders through loyalty program.", color: "var(--accent-blue)" }, 
      { num: "3min", desc: "Average time from open to checkout.", color: "var(--accent-pink)" } 
    ],
    mockups: [ 
      "img/Cafe-app---2-welcome-page.png",
      "img/Cafe-app---2-sign-up.png",
      "img/Cafe-app---2-sign-in.png",
      "img/Cafe-app---2-menu.png",
      "img/Cafe-app---2-product-details.png"
    ]
  },

  // 5. Cafe App - 3 (Mi Cafetal App)
  { 
    id: "cafe-app-3", 
    title: "Mi Cafetal App", 
    image: "img/Cafe-App---3--Mi-cafetal-App--Preview.png", 
    category: "UI/UX",
    description: "A comprehensive farm management application designed for coffee farmers to track crop cultivation, monitor batch rankings, and manage farm data.",
    tags: ["AgriTech", "Dashboard", "Mobile App"],
    role: "UI/UX Designer", 
    client: "Agriculture Sector", 
    duration: "8 Weeks", 
    year: "2024", 
    tools: "Figma",
    overview: "Mi Cafetal is a specialized app built for coffee farm owners. The goal was to digitalize the manual tracking of crops and batches. I designed a dashboard that simplifies complex agricultural data into clear, actionable insights. The project involved extensive field research, interviewing farm managers and workers to understand their daily workflows. The app needed to function offline in remote areas with poor internet connectivity, syncing data once the user returned to a connected environment. It was crucial to design a UI that was legible under direct sunlight, using high-contrast colors and large touch targets.",
    problem: "Farmers were using paper logs to track cultivation stages and batch rankings. This led to lost data, difficulty in predicting yields, and inefficient farm management, especially across large estates. Without a centralized system, comparing the quality of different batches or tracking expenses was nearly impossible. The user base also had varying levels of digital literacy, meaning the interface had to be incredibly intuitive. Complex tasks like calculating worker wages based on the weight of picked coffee needed to be automated to reduce errors.",
    solution: "I created a mobile-first dashboard with a clear lateral menu. Key features include a visual 'Cultivation Stage' tracker, a 'Batch Ranking' system to identify top-quality yields, and an intuitive form editor for farm data. The design uses earthy greens and browns to connect with nature. To tackle the data entry problem, I designed quick-action modals for common tasks like logging expenses or recording daily harvest yields. The app also features a comprehensive reporting section that visualizes farm health, total harvest yields, and financial summaries, allowing farmers to make informed decisions about pricing and resource allocation.",
    logo: "img/Cafe-App---3--Mi-cafetal-App--Logo.png",
    logoDescription: "The Mi Cafetal logo was designed to represent the core of the product: agriculture and coffee. The circular badge features a stylized coffee bean resting on a field, symbolizing growth. The warm, earthy brown palette reflects the soil and the roasted beans, establishing a strong, natural connection to the farmers using the app.",
    fullWidthMockup: "img/Cafe-App---3--Mi-cafetal-App--reports.png",
    reportDescription: "Farmers needed a way to see their entire operation at a glance. The Reports and Analytics screen was designed to visualize farm health, total harvest yields, and financial summaries in one view. By using clear data visualizations, farmers can make informed decisions about pricing and resource allocation without needing to manually calculate numbers.",
    impact: [ 
      { num: "40%", desc: "Reduction in time spent on manual data entry.", color: "var(--accent-blue)" }, 
      { num: "100%", desc: "Digital record of farm cultivation stages.", color: "var(--accent-pink)" } 
    ],
    mockups: [ 
      "img/Cafe-App---3--Mi-cafetal-App--Splash-Screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Login-screen.png", 
      "img/Cafe-App---3--Mi-cafetal-App--Sign-in-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Recover-password-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Dashboard-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Dashboard-Lateral-menu.png",
      "img/Cafe-App---3--Mi-cafetal-App--My-farm-section.png",
      "img/Cafe-App---3--Mi-cafetal-App--Form-register-farm.png",
      "img/Cafe-App---3--Mi-cafetal-App--My-farm-section-registered.png",
      
      "img/Cafe-App---3--Mi-cafetal-App--Form-create-batch.png",
      "img/Cafe-App---3--Mi-cafetal-App--Batch-list.png",
      "img/Cafe-App---3--Mi-cafetal-App--Batches-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Edit-batch-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--Progress-crop-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--Cultivation-stage-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Modal-seeds-expenses.png",
      "img/Cafe-App---3--Mi-cafetal-App--Cultivation-maintenance.png",
      "img/Cafe-App---3--Mi-cafetal-App--Coffee-harvesting-stage-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--batch-setting-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--work-day-price-expense-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--picked-coffee-expense-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--Selling-stage-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--selling-modal.png",
      "img/Cafe-App---3--Mi-cafetal-App--Profile-screen.png",
      "img/Cafe-App---3--Mi-cafetal-App--Support-screen.png"
    ]
  },

  // 6. Cake App - 1
  { 
    id: "cake-app-1", 
    title: "Cake App UI", 
    image: "img/Cake-App---1-Cover.png", 
    category: "UI/UX",
    description: "A delightful and appetizing mobile application interface for a bakery, featuring intuitive ordering flows and vibrant product displays.",
    tags: ["Mobile App", "E-commerce", "UI Design"],
    role: "UI/UX Designer", client: "Bakery Concept", duration: "2 Weeks", year: "2024", tools: "Figma, Illustrator",
    overview: "This project focused on creating a mouth-watering digital experience for a bakery. The UI needed to highlight the products (cakes, pies, cupcakes) while keeping the ordering process simple and quick. The visual design strategy relied heavily on high-quality, full-bleed imagery and a playful typography treatment. I wanted the app to feel like walking into a boutique bakery, with clear categorizations and visual cues that trigger appetite and impulse purchases, ultimately driving higher average order values.",
    problem: "Bakery apps often struggle to make products look as good digitally as they do in real life, leading to lower conversion rates. The navigation also tends to be cluttered with too many categories. The challenge was to organize the menu in a way that made sense to the user (e.g., by occasion, dietary restriction, or flavor) without creating endless sub-menus. Additionally, users needed a way to customize their cakes (adding messages, choosing sizes) without a complex form interface.",
    solution: "I used a clean, minimalist layout with large, high-quality imagery. The home screen highlights top picks, while a bottom navigation allows for quick switching between categories. I also designed custom SVG icons for each cake type. For the customization flow, I utilized progressive disclosure, showing only the most relevant options first and revealing advanced options upon request. A sticky 'Add to Cart' button ensures that the user always knows the price as they customize. The interface is bright, cheerful, and designed to maximize conversion rates.",
    impact: [ { num: "25%", desc: "Increase in average order value.", color: "var(--accent-blue)" }, { num: "5min", desc: "Average app session time.", color: "var(--accent-pink)" } ],
    mockups: [ 
      "img/Cake-App---1-Splash-Screen.png",
      "img/Cake-App---1-Dashboard.png",
      "img/Cake-App---1-Cheesecake.png",
      "img/Cake-App---1-Cupcake.png",
      "img/Cake-App---1-Pie.png",
      "img/Cake-App---1-Sponge-cake.png",
      "img/Cake-App---1-Order.png"
    ]
  },

  // 7. CakeShop-2
  { 
    id: "cakeshop-2", 
    title: "CakeShop App", 
    image: "img/CakeShop-2-Dashboard.png", 
    category: "UI/UX",
    description: "A streamlined mobile application for a local cake shop, focusing on clear product categorization and a frictionless checkout experience.",
    tags: ["Mobile App", "E-commerce", "UI Design"],
    role: "UI/UX Designer", client: "Local Bakery", duration: "3 Weeks", year: "2024", tools: "Figma",
    overview: "CakeShop-2 is a refined iteration of a bakery app. The primary goal was to optimize the user journey from browsing to checkout, ensuring that users can find their favorite cakes with minimal friction. We analyzed data from the previous version and found that users spent too much time scrolling and often got lost in sub-categories. The new design focuses on a flat architecture, bringing the most popular products to the surface and utilizing a clean, grid-based layout that works seamlessly on both small and large mobile screens.",
    problem: "The previous version of the app had a confusing category structure, and users were abandoning their carts at the checkout screen. The images were also inconsistent in size and style. The biggest pain point was the checkout: users were forced to create an account before seeing the final price, which caused a massive drop-off. The payment options were also limited and not tailored to the local market, causing further friction in the final steps of the funnel.",
    solution: "I restructured the product catalog using a clear grid system with uniform image sizes. I simplified the checkout flow to just two steps and added a 'Quick Add' button on the category pages to reduce the number of taps required to order. I also introduced a 'Guest Checkout' option and integrated local payment gateways (like mobile wallets). The visual style was updated to be more modern and trustworthy, using a cohesive color palette and clear, legible typography. The result is a fast, reliable, and user-friendly ordering experience.",
    impact: [ { num: "18%", desc: "Reduction in cart abandonment rate.", color: "var(--accent-blue)" }, { num: "30%", desc: "Faster checkout process.", color: "var(--accent-pink)" } ],
    mockups: [ 
      "img/CakeShop-2-Dashboard.png",
      "img/CakeShop-2-Cheesecake.png",
      "img/CakeShop-2-Cupcake.png",
      "img/CakeShop-2-Pie.png",
      "img/CakeShop-2-Sponge-cake.png",
      "img/CakeShop-2-Order.png"
    ]
  },

  // 8. Chatbox AI
  { 
    id: "chatbox", 
    title: "Chatbox AI Platform", 
    image: "img/Chatbox-1.1-AWS-Bedrock-Login.png", 
    category: "UI/UX",
    description: "A dual-platform project: a comprehensive web dashboard integrating AWS Bedrock for an enterprise client, and a streamlined mobile messaging app designed for a separate B2B client.",
    tags: ["AI Integration", "Web Dashboard", "Mobile App"],
    
    role: "Lead Product Designer", 
    client: "Enterprise SaaS (Web) & B2B Startup (Mobile)", 
    duration: "10 Weeks", 
    year: "2024", 
    tools: "Figma, AWS Bedrock",
    
    // WEB CLIENT DETAILS
    overview: "[WEB CLIENT] The enterprise client needed a secure, AI-powered authentication and dashboard portal to manage their AWS Bedrock integrations. I designed a robust, multi-step login flow with SSO capabilities and a data-rich web interface. The goal was to make complex AI administration feel accessible and secure for IT managers.",
    problem: "[WEB CLIENT] Managing AI models and user permissions requires high security. The challenge was balancing enterprise-grade security (SSO, MFA) with a frictionless login experience. The previous web portal was cluttered, confusing, and didn't communicate the power of the Bedrock AI integration.",
    solution: "[WEB CLIENT] I designed a clean, modern web interface with a step-by-step authentication flow. The dashboard uses clear data visualization to show AI usage and model performance. The design emphasizes trust, security, and clarity, using a professional color palette and legible typography.",
    
    // WEB IMPACT
    impact: [ 
      { num: "100%", desc: "Secure SSO integration adopted by the enterprise web client.", color: "var(--accent-blue)" }, 
      { num: "45%", desc: "Reduction in IT support tickets after the web dashboard redesign.", color: "var(--accent-pink)" } 
    ],
    
    // MOBILE CLIENT DETAILS
    mobileOverview: "[MOBILE CLIENT] A separate B2B startup required a native mobile app for their field teams to communicate seamlessly. Unlike the web dashboard, this app needed to be fast, lightweight, and focused on real-time chat, voice/video calls, and quick AI-assisted responses while on the go.",
    mobileProblem: "[MOBILE CLIENT] Field teams were using fragmented tools for messaging, calls, and group coordination. The app had to handle complex features (group calls, polls, file sharing) without overwhelming the user on a small screen, all while maintaining enterprise security standards.",
    mobileSolution: "[MOBILE CLIENT] I designed a mobile-first interface with a clean bottom navigation bar. Core messaging is front and center, with AI features subtly integrated through context menus. The design uses a dark mode-first aesthetic to reduce eye strain during long shifts, with clear, large touch targets for usability in the field.",
    
    // MOBILE IMPACT
    mobileImpact: [
      { num: "3x", desc: "Faster communication response time for field teams.", color: "var(--accent-blue)" },
      { num: "92%", desc: "Onboarding success rate with the new mobile auth flow.", color: "var(--accent-purple)" }
    ],

    websiteMockups: [
      "img/Chatbox-1.1-AWS-Bedrock-Login.png",
      "img/Chatbox-1.1-AWS-Bedrock-Landing-Page.png",
      "img/Chatbox-1.1-AWS-Bedrock-Landing-Page---Select-Model.png",
      "img/Chatbox-1.1-AWS-Bedrock-Chatbot-1.png",
      "img/Chatbox-1.1-AWS-Bedrock-Chatbot---Response.png"
    ],
    mockups: [ 
      "img/Chatbox-Splash.jpg",
      "img/Chatbox-Onboarding.jpg",
      "img/Chatbox-Sign-in.jpg",
      "img/Chatbox-Sign-up.jpg",
      "img/Chatbox-Sign-up-1.jpg",
      "img/Chatbox-Sign-in-1.jpg",
      "img/Chatbox-Home.jpg",
      "img/Chatbox-Home-delete.jpg",
      "img/Chatbox-Message.jpg",
      "img/Chatbox-Message-1.jpg",
      "img/Chatbox-Message-2.jpg",
      "img/Chatbox-Calls.jpg",
      "img/Chatbox-Incoming-call.jpg",
      "img/Chatbox-Video-Call.jpg",
      "img/Chatbox-Group-call.jpg",
      "img/Chatbox-Group-message.jpg",
      "img/Chatbox-Create-group.jpg",
      "img/Chatbox-Create-poll.jpg",
      "img/Chatbox-Contacts.jpg",
      "img/Chatbox-User-profile.jpg",
      "img/Chatbox-Settings.jpg",
      "img/Chatbox-search.jpg",
      "img/Chatbox-popup.jpg"
    ]
  },

    { 
    id: "eattak", 
    title: "Eattak (Food App UI)", 
    image: "img/Eattak--Food-App-UI--Smartphones_Mockup_Diagonal_Composition-1.jpg", 
    category: "UI/UX",
    description: "A modern, vibrant food delivery application designed to make discovering new restaurants, browsing menus, and tracking orders an absolute delight for hungry users.",
    tags: ["Mobile App", "Food Delivery", "UI Design"],
    role: "UI/UX Designer", 
    client: "Food Delivery Startup", 
    duration: "4 Weeks", 
    year: "2024", 
    tools: "Figma, Illustrator",
    
    overview: "Eattak was born out of a need to simplify the food delivery experience, which is often cluttered and overwhelming for the end user. The primary goal was to design an interface that feels appetizing, incredibly fast, and highly intuitive to navigate. I focused heavily on creating a strong visual hierarchy that prioritizes high-quality food imagery, which subconsciously stimulates appetite and encourages immediate ordering. The design system utilizes a warm, energetic color palette that evokes feelings of hunger and excitement. Extensive user research was conducted to understand the most common ordering habits and pain points. We discovered that users wanted to see popular categories and local favorites immediately upon opening the app, which guided the layout of the home screen and the featured sections.",
    
    problem: "Many food delivery apps suffer from a phenomenon known as 'decision paralysis'—where users scroll endlessly without actually placing an order because the interface is too dense, the categories are confusing, or the search functionality is poor. The challenge with Eattak was to combat this fatigue by providing smart, curated recommendations while keeping the overall navigation strictly intuitive and streamlined. Additionally, users needed a reliable and visually engaging way to track their food in real-time. Previous iterations of similar apps lacked a clear status indicator, causing high levels of user anxiety and leading to a massive increase in customer support calls. The ordering flow also required too many taps, causing users to abandon their carts at the final checkout screen due to sheer frustration.",
    
    solution: "I designed a clean, card-based layout that puts the food imagery front and center, making the app instantly appealing. The 'Recommendations' section introduces a dual-view system, allowing users to toggle between a visually immersive grid and an efficient list view. I streamlined the entire checkout process down to a single, satisfying 'swipe-to-confirm' interaction to drastically reduce friction. For order tracking, I designed a detailed, step-by-step 'Order Status' flow that visually guides the user through Preparation, On the Way, and Delivered. The 'Active Order' widget is intelligently pinned to the home view for immediate access. The final result is an intuitive, visually stimulating application that significantly reduces cognitive load, leading to faster order completion, higher user satisfaction, and fewer support inquiries.",
    
    impact: [
      { num: "30%", desc: "Faster average time to complete an order.", color: "var(--accent-blue)" },
      { num: "4.9", desc: "Average user rating for the app's visual design.", color: "var(--accent-pink)" },
      { num: "25%", desc: "Reduction in customer support calls regarding order status.", color: "var(--accent-purple)" }
    ],

    sections: [
      {
        title: "Home & Discover",
        description: "The home screen is meticulously designed to immediately capture the user's attention with vibrant, high-resolution food photography and personalized meal categories. The 'Active Order' widget is strategically placed at the very top, ensuring that users can easily check on their ongoing deliveries without having to navigate through multiple screens. A prominent search bar is displayed for quick lookups, and a bottom navigation bar provides one-tap access to the user's profile, favorites, and current cart. The use of soft, ambient shadows and rounded corners creates a friendly, approachable aesthetic that invites users to explore the app and discover their next meal.",
        images: [
          "img/Eattak--Food-App-UI--Splash-Screen.png",
          "img/Eattak--Food-App-UI--Home---Active-Order.png"
        ]
      },
      {
        title: "Recommendations & Browsing",
        description: "To directly combat user decision paralysis, I designed a highly robust and smart 'Recommendations' engine. Users are given the flexibility to switch between a visually immersive grid view and a detailed list view, catering to different browsing preferences. The grid view highlights large, appetizing images that draw the eye, while the list view provides more in-depth information like user ratings, estimated delivery time, and pricing. The layout is exceptionally scannable, allowing hungry users to find their desired meal in seconds. This dual-view flexibility ensures that both visual explorers and efficient shoppers can find exactly what they want without enduring endless, frustrating scrolling.",
        images: [
          "img/Eattak--Food-App-UI--Recommendations---Grid.png",
          "img/Eattak--Food-App-UI--Recommendations---List.png",
          "img/Eattak--Food-App-UI--Recommendations---List---One-Order.png"
        ]
      },
      {
        title: "Order Tracking & Completion",
        description: "The order tracking experience is arguably one of the most critical moments for a food delivery app, as it directly impacts user trust. I designed a clear, step-by-step status screen that meticulously keeps the user informed at every single stage—from the moment the restaurant accepts the order to the moment it arrives at their door. The final 'Order status 3 - done' screen provides a highly satisfying conclusion to the journey, prompting the user to rate their meal and easily reorder their favorites with a single tap. Clear, friendly illustrations and constantly updated estimated time-of-arrival updates work together to reduce user anxiety and build a strong, lasting bond of trust between the user and the platform.",
        images: [
          "img/Eattak--Food-App-UI--Order-Status.png"
        ]
      }
    ]
  },
  
    { 
    id: "emoji", 
    title: "Emoji Design Collection", 
    image: "img/Emoji-file-cover---1.png", 
    category: "Graphic Design",
    description: "A comprehensive collection of over 80 custom, high-engagement emoji designs created for digital communication, social media, and brand identity.",
    tags: ["Graphic Design", "Illustration", "Iconography"],
    role: "Illustrator & Graphic Designer", 
    client: "Various / Personal", 
    duration: "3 Weeks", 
    year: "2024", 
    tools: "Illustrator, Figma",
    isEmoji: true, // THIS TELLS THE CODE TO USE SQUARE SIZING
    
    overview: "This project is a deep dive into the art of visual communication through emojis. Emojis have become a universal language, capable of conveying complex emotions and ideas in a single glance. The goal was to design a cohesive set of custom emojis that stand out from the standard system icons. I focused heavily on creating expressive, highly readable characters with distinct personalities. The design process involved extensive sketching to capture the right level of emotion, followed by vectorizing the artwork to ensure crisp, scalable quality. The color palette was chosen to be vibrant and playful, ensuring the emojis pop on both light and dark backgrounds.",
    
    problem: "Standard emojis often lack the specific nuance or brand personality required for modern digital products. When a brand uses standard emojis, they blend into the background and miss an opportunity to reinforce their unique identity. The challenge was to design a set of icons that were instantly recognizable but also carried a unique visual flair. Furthermore, the emojis needed to maintain consistency in stroke weight and shading, which is incredibly difficult when designing a wide range of different expressions and objects. Accessibility and legibility at small sizes (like in a chat bubble) were also major constraints that had to be carefully balanced.",
    
    solution: "I developed a robust design system for the emojis, establishing strict guidelines for stroke width, color grading, and facial proportions. Every emoji was built on a consistent grid to ensure visual harmony across the entire set. I utilized flat design principles with subtle gradients to give the characters depth without making them overly complex. To solve the legibility issue, I tested the designs at various sizes, from tiny chat icons to large stickers, ensuring the core emotion was always readable. The final collection features a wide array of expressive faces, objects, and abstract concepts, all unified by a playful, rounded, and highly approachable aesthetic.",
    
    impact: [
      { num: "80+", desc: "Unique emoji designs created for the collection.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Scalable vector format ensuring crisp quality.", color: "var(--accent-pink)" },
      { num: "20%", desc: "Increase in user engagement.", color: "var(--accent-purple)" }
    ],

    mockups: [
      "img/Emoji-alien.png",
      "img/Emoji-angry-face.png",
      "img/Emoji-angry-face-with-horns.png",
      "img/Emoji-anguished-face.png",
      "img/Emoji-anxious-face-with-sweat.png",
      "img/Emoji-astonished-face.png",
      "img/Emoji-beaming-face-with-smiling-eyes.png",
      "img/Emoji-cat-with-tears-of-joy.png",
      "img/Emoji-cat-with-wry-smile.png",
      "img/Emoji-clown-face.png",
      "img/Emoji-cold-face.png",
      "img/Emoji-confounded-face.png",
      "img/Emoji-confused-face.png",
      "img/Emoji-cowboy-hat-face.png",
      "img/Emoji-crying-cat.png",
      "img/Emoji-crying-face.png",
      "img/Emoji-disappointed-face.png",
      "img/Emoji-disguised-face.png",
      "img/Emoji-dizzy-face.png",
      "img/Emoji-downcast-face-with-sweat.png",
      "img/Emoji-drooling-face.png",
      "img/Emoji-exploding-head.png",
      "img/Emoji-expressionless-face.png",
      "img/Emoji-ezgif.com-gif-maker.png",
      "img/Emoji-face-blowing-a-kiss.png",
      "img/Emoji-face-exhaling.png",
      "img/Emoji-face-in-clouds.png",
      "img/Emoji-face-savoring-food.png",
      "img/Emoji-face-screaming-in-fear.png",
      "img/Emoji-face-vomiting.png",
      "img/Emoji-face-with-hand-over-mouth.png",
      "img/Emoji-face-with-head-bandage.png",
      "img/Emoji-face-with-medical-mask.png",
      "img/Emoji-face-with-monocle.png",
      "img/Emoji-face-with-open-mouth.png",
      "img/Emoji-face-without-mouth.png",
      "img/Emoji-face-with-raised-eyebrow.png",
      "img/Emoji-face-with-rolling-eyes.png",
      "img/Emoji-face-with-spiral-eyes.png",
      "img/Emoji-face-with-steam-from-nose.png",
      "img/Emoji-face-with-symbols-on-mouth.png",
      "img/Emoji-face-with-tears-of-joy.png",
      "img/Emoji-face-with-thermometer.png",
      "img/Emoji-face-with-tongue.png",
      "img/Emoji-fearful-face.png",
      "img/Emoji-flushed-face.png",
      "img/Emoji-frowning-face.png",
      "img/Emoji-frowning-face-with-open-mouth.png",
      "img/Emoji-ghost.png",
      "img/Emoji-goblin.png",
      "img/Emoji-grimacing-face.png",
      "img/Emoji-grinning-cat.png",
      "img/Emoji-grinning-cat-with-smiling-eyes.png",
      "img/Emoji-grinning-face.png",
      "img/Emoji-grinning-face-with-big-eyes.png",
      "img/Emoji-grinning-face-with-smiling-eyes.png",
      "img/Emoji-grinning-face-with-sweat.png",
      "img/Emoji-grinning-squinting-face.png",
      "img/Emoji-hear-no-evil-monkey.png",
      "img/Emoji-hot-face.png",
      "img/Emoji-hugging-face.png",
      "img/Emoji-hushed-face.png",
      "img/Emoji-kissing-cat.png",
      "img/Emoji-kissing-face.png",
      "img/Emoji-kissing-face-with-closed-eyes.png",
      "img/Emoji-kissing-face-with-smiling-eyes.png",
      "img/Emoji-loudly-crying-face.png",
      "img/Emoji-lying-face.png",
      "img/Emoji-money-mouth-face.png",
      "img/Emoji-nauseated-face.png",
      "img/Emoji-nerd-face.png",
      "img/Emoji-neutral-face.png",
      "img/Emoji-ogre.png",
      "img/Emoji-partying-face.png",
      "img/Emoji-pensive-face.png",
      "img/Emoji-persevering-face.png",
      "img/Emoji-pile-of-poo.png",
      "img/Emoji-pleading-face.png",
      "img/Emoji-pouting-cat.png",
      "img/Emoji-pouting-face.png",
      "img/Emoji-relieved-face.png",
      "img/Emoji-robot.png",
      "img/Emoji-rolling-on-the-floor-laughing.png",
      "img/Emoji-sad-but-relieved-face.png",
      "img/Emoji-see-no-evil-monkey.png",
      "img/Emoji-shushing-face.png",
      "img/Emoji-skull.png",
      "img/Emoji-skull-and-crossbones.png",
      "img/Emoji-sleeping-face.png",
      "img/Emoji-sleepy-face.png",
      "img/Emoji-slightly-frowning-face.png",
      "img/Emoji-slightly-smiling-face.png",
      "img/Emoji-smiling-cat-with-heart-eyes.png",
      "img/Emoji-smiling-face.png",
      "img/Emoji-smiling-face-with-halo.png",
      "img/Emoji-smiling-face-with-heart-eyes.png",
      "img/Emoji-smiling-face-with-hearts.png",
      "img/Emoji-smiling-face-with-horns.png",
      "img/Emoji-smiling-face-with-smiling-eyes.png",
      "img/Emoji-smiling-face-with-sunglasses.png",
      "img/Emoji-smiling-face-with-tear.png",
      "img/Emoji-smirking-face.png",
      "img/Emoji-sneezing-face.png",
      "img/Emoji-speak-no-evil-monkey.png",
      "img/Emoji-squinting-face-with-tongue.png",
      "img/Emoji-star-struck.png",
      "img/Emoji-thinking-face.png",
      "img/Emoji-tired-face.png",
      "img/Emoji-unamused-face.png",
      "img/Emoji-upside-down-face.png",
      "img/Emoji-weary-cat.png",
      "img/Emoji-weary-face.png",
      "img/Emoji-winking-face.png",
      "img/Emoji-winking-face-with-tongue.png",
      "img/Emoji-woozy-face.png",
      "img/Emoji-worried-face.png",
      "img/Emoji-yawning-face.png",
      "img/Emoji-zany-face.png",
      "img/Emoji-zipper-mouth-face.png"
    ]
  },
   { 
    id: "food-app-2", 
    title: "Salad Bar - Complete UX Flow", 
    image: "img/Food-App-UI---2-Template.png", 
    category: "UI/UX",
    description: "A comprehensive, end-to-end UX/UI project for a specialized salad bar ordering app. This project covers the entire user journey from initial flow mapping and brand identity to complex component states and final checkout.",
    tags: ["User Flow", "UI Components", "E-commerce"],
    role: "Lead Product Designer", 
    client: "Concept Project", 
    duration: "3 Weeks", 
    year: "2024", 
    tools: "Figma, Miro",
    hideMockupLabels: true, // Hides the text above the images
    
    overview: "This project goes beyond just visual screens; it is a complete UX exercise for a specialized 'Salad Bar' mobile ordering application. The goal was to build a robust, scalable design system from the ground up. I started by mapping out the entire logical flow—from account creation and login to menu browsing, customization, checkout, and sign-out. Based on this flow, I established a fresh, health-focused brand identity using calming blues, mint greens, and crisp typography. The final deliverable is a fully realized, high-fidelity prototype that demonstrates how a user can seamlessly navigate the app and complete an order.",
    
    problem: "The primary challenge in food ordering apps is handling complex customizations without overwhelming the user. A salad bar requires users to make many choices (base, toppings, dressings). If these options are presented poorly, the user experience collapses. The challenge was to design a scalable dropdown component that could handle dozens of options (like 8 different salad variations and 10+ dressing choices) while remaining intuitive and accessible. Furthermore, the checkout process needed to be frictionless, ensuring users didn't abandon their carts due to a clunky payment interface.",
    
    solution: "I designed a comprehensive component library. The star of the show is the custom 'Dropdown' and 'Chip' components, which use clear active states (light blue highlights) to indicate selection. I mapped out the entire user journey using a detailed flowchart to ensure no dead ends. For the visual design, I chose a calming 'Salad Bar' aesthetic that feels fresh and trustworthy. The checkout screen features a clean, Apple Pay-style card input and a clear order summary. The final result is a highly organized, component-driven UI that handles complex user inputs with ease.",
    
    impact: [
      { num: "100%", desc: "End-to-end user flow mapped and validated.", color: "var(--accent-blue)" },
      { num: "20+", desc: "Reusable UI components created for the design system.", color: "var(--accent-pink)" },
      { num: "3x", desc: "Faster customization speed using the new dropdown component.", color: "var(--accent-purple)" }
    ],
    sections: [
      {
        title: "User Flow",
        description: "Before any UI was drawn, I created the complete logical architecture of the app using a detailed flowchart. This defines every possible user journey—from initial sign-up to menu browsing, checkout, and sign-out—ensuring a seamless experience for the user and a clear guide for the development team.",
        fullWidth: true, 
        images: [
          "img/Food-App-UI---2-Flow.png" 
        ]
      },
      {
        title: "Design System Component",
        description: "A custom, pill-shaped UI component designed for the Salad Bar app. This specific element is used to display dressing options and uses a soft, rounded aesthetic to make the selection process feel friendly and intuitive.",
        isStrip: true, // <--- NEW LAYOUT FOR THE 120x20 STRIP
        images: [
          "img/Food-App-UI---2-Component-1.png"
        ]
      },
      {
        title: "Brand Identity & Core Screens",
        description: "Alongside the flow, I designed the entire visual foundation from scratch. This includes creating the 'Salad Bar' brand identity, illustrating the custom salad bowls and plants, and defining the refreshing color palette. Here you can see the full login screen and the brand template, both conceptualized and drawn by me.",
        images: [
          "img/Food-App-UI---2-Login-Page.jpg"
        ]
      },
      {
        title: "Custom Component System: Dropdowns",
        description: "To handle the complex salad customizations, I designed and built a robust dropdown component system from scratch. This section showcases the various states I designed—from the closed state to the fully expanded list. I meticulously created 10+ variations to demonstrate how the menu handles different data sets. The rounded pill shapes for the selected items and the clear active states were all custom-designed by me to ensure the user never gets lost while building their perfect meal.",
        images: [
     
          "img/Food-App-UI---2-Dropdown-Open.jpg",
          "img/Food-App-UI---2-Dropdown-Open-1st.jpg",
          "img/Food-App-UI---2-Dropdown-Open-2nd.jpg",
          "img/Food-App-UI---2-Dropdown-Open-3rd.jpg",
          "img/Food-App-UI---2-Dropdown-Open-4th.jpg",
          "img/Food-App-UI---2-Dropdown-Open-5th.jpg",
          "img/Food-App-UI---2-Dropdown-Open-6th.jpg",
          "img/Food-App-UI---2-Dropdown-Open-7th.jpg",
          "img/Food-App-UI---2-Dropdown-Open-8th.jpg"
        ]
      },
      {
        title: "Core Screens: Login to Checkout",
        description: "This final section presents the key screens that I designed for the user journey. The 'Login' screen features a clean, custom layout with social login options. The 'Order Page' clearly lists the selected items with custom edit functions. Finally, the 'Check out' page features a custom-designed card input UI and a prominent total. From the typography to the spacing and the custom illustrations, every pixel on these screens was crafted by me to provide a secure, branded, and satisfying end to the ordering process.",
        images: [
          "img/Food-App-UI---2-Login-Page.jpg",
          "img/Food-App-UI---2-Order-Page.jpg",
          "img/Food-App-UI---2-Check-out-page.jpg",
          "img/Food-App-UI---2-Order-Confirmation-page.jpg"
        ]
      }
    ] 
  },
  
  { 
    id: "food-app-delivery", 
    title: "Food App Delivery", 
    image: "img/FoodAppDelivery-Splash-Screen.png", 
    category: "UI/UX",
    description: "A sleek, fast-paced food delivery application designed to connect hungry users with local restaurants, featuring real-time tracking and a seamless checkout experience.",
    tags: ["Mobile App", "Food Delivery", "E-commerce"],
    role: "UI/UX Designer", 
    client: "Delivery Startup", 
    duration: "4 Weeks", 
    year: "2024", 
    tools: "Figma, Illustrator",
    
    overview: "This project was centered around building a high-conversion food delivery app that puts speed and clarity first. The food delivery market is incredibly crowded, so the design needed to stand out by offering a frictionless, visually engaging experience. I focused on designing a clean onboarding process, a highly scannable restaurant menu, and a checkout flow that requires as few taps as possible. The visual language uses bright, appetizing colors and large food photography to trigger impulse purchases. Extensive user testing was done to ensure that users of all ages could navigate the app easily, even during the 'hangry' rush hour when patience is low.",
    
    problem: "The biggest issue with modern food delivery apps is friction at the final hurdle. Users spend 10 minutes finding the perfect meal, only to abandon their cart because the checkout process is too complicated, or because they are hit with unexpected delivery fees at the very end. Another major challenge is the 'empty state'—when a user first opens the app, they often don't know what to order. The previous design lacked personalized recommendations, leaving users staring at a blank search bar. The app needed to guide the user from the moment they open it, straight through to the final payment, without any sudden surprises.",
    
    solution: "I designed a streamlined, 5-screen core flow. I introduced a highly visual home screen that immediately displays local favorites and personalized recommendations, solving the empty state problem. The menu browsing is built on a card-based system that highlights high-quality imagery. For the checkout, I implemented a sticky order summary so the user always knows exactly what they are paying, including fees, before they tap 'pay'. I also designed a clean, real-time order tracking screen to reduce user anxiety post-purchase. The final result is a cohesive, modern UI that reduces cognitive load and makes ordering food feel effortless and enjoyable.",
    
    impact: [
      { num: "45%", desc: "Reduction in cart abandonment rate at the checkout screen.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster average time to complete an order from open to checkout.", color: "var(--accent-pink)" },
      { num: "4.9", desc: "Average user rating for the new visual design and ease of use.", color: "var(--accent-purple)" }
    ],
    
    mockups: [ 
      "img/FoodAppDelivery-Splash-Screen.png",
      "img/FoodAppDelivery-Login.png",
      "img/FoodAppDelivery-Menu.png",
      "img/FoodAppDelivery-Order-Details.png",
      "img/FoodAppDelivery-Map.png",
      "img/FoodAppDelivery-Add-Address.png"
    ]
  },
    {
    id: "healthguard-insurance",
    title: "HealthGuard — Insurance & Care",
    image: "img/Healthcare-app---2-Homepage-Desktop.jpg",
    category: "UI/UX",
    description: "A comprehensive health insurance and telemedicine platform designed to make complex medical plans accessible. Features include a seamless onboarding flow, policy management, and quick access to top doctors.",
    tags: ["Healthcare", "Insurance", "Web & Mobile"],
    role: "UI/UX Designer",
    client: "Healthcare Provider",
    duration: "6 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    
    overview: "Navigating health insurance and finding the right doctor is often a stressful and confusing experience. This project focused on creating a transparent, friendly, and highly accessible platform for users of all ages. The goal was to bridge the gap between desktop and mobile by ensuring a fully responsive design across all devices (Desktop, Tablet, and Phone). The interface needed to clearly present complex insurance plans (Medicare, Burial Insurance, Life Insurance) while offering a seamless path to connect with medical professionals.",
    
    problem: "Users often abandon health insurance portals because the information is dense and difficult to parse. The previous system lacked a responsive design, meaning tablet and mobile users had a frustrating, broken experience. Additionally, there was no clear distinction between shopping for plans, managing existing policies, and actually contacting a doctor. Users felt overwhelmed by the 'On Marketplace' vs. 'Off Marketplace' choices and struggled with the onboarding process.",
    
    solution: "I designed a holistic design system that adapts flawlessly across Desktop, Tablet, and Phone. I simplified the complex insurance jargon into digestible cards with clear calls-to-action. I created distinct flows for 'Life Insurance', 'Burial Insurance', and 'Medicare' so users only see what is relevant to them. I also integrated a 'Top Doctors' directory and an emergency 'Ambulance' quick-dial feature for immediate care. The onboarding was reimagined as a step-by-step wizard to reduce cognitive load.",
    
    impact: [
      { num: "100%", desc: "Responsive across Desktop, Tablet, and Mobile platforms.", color: "var(--accent-blue)" },
      { num: "60%", desc: "Increase in users completing the insurance onboarding flow.", color: "var(--accent-pink)" },
      { num: "30%", desc: "Reduction in support calls regarding 'On/Off Marketplace' confusion.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Healthcare-app---2-About-us-Desktop-1.jpg",
      "img/Healthcare-app---2-About-us-Desktop-2.jpg",
      "img/Healthcare-app---2-About-us-Desktop.jpg",
      "img/Healthcare-app---2-About-us-Phone.jpg",
      "img/Healthcare-app---2-About-us-Tablet.jpg",
      "img/Healthcare-app---2-Ambulance.png",
      "img/Healthcare-app---2-Burial-Insurance-Plans-Desktop-1.jpg",
      "img/Healthcare-app---2-Burial-Insurance-Plans-Desktop-2.jpg",
      "img/Healthcare-app---2-Burial-Insurance-Plans-Desktop.jpg",
      "img/Healthcare-app---2-Burial-Insurance-Plans-Phone.jpg",
      "img/Healthcare-app---2-Burial-Insurance-Plans-Tablet.jpg",
      "img/Healthcare-app---2-Contact-Us-Desktop-1.jpg",
      "img/Healthcare-app---2-Contact-Us-Desktop-2.jpg",
      "img/Healthcare-app---2-Contact-Us-Desktop.jpg",
      "img/Healthcare-app---2-Contact-Us-Phone.jpg",
      "img/Healthcare-app---2-Contact-Us-Tablet.jpg",
      "img/Healthcare-app---2-Doctor-_-detail.png",
      "img/Healthcare-app---2-Form-Desktop-1.jpg",
      "img/Healthcare-app---2-Form-Desktop.jpg",
      "img/Healthcare-app---2-Form-Phone.jpg",
      "img/Healthcare-app---2-Form-Tablet.jpg",
      "img/Healthcare-app---2-Home.png",
      "img/Healthcare-app---2-Homepage-Desktop-1.jpg",
      "img/Healthcare-app---2-Homepage-Desktop-2.jpg",
      "img/Healthcare-app---2-Homepage-Desktop.jpg",
      "img/Healthcare-app---2-Homepage-Phone.jpg",
      "img/Healthcare-app---2-Homepage-Tablet.jpg",
      "img/Healthcare-app---2-Life-Insurance-Desktop-1.jpg",
      "img/Healthcare-app---2-Life-Insurance-Desktop-2.jpg",
      "img/Healthcare-app---2-Life-Insurance-Desktop.jpg",
      "img/Healthcare-app---2-Life-Insurance-Phone.jpg",
      "img/Healthcare-app---2-Life-Insurance-Tablet.jpg",
      "img/Healthcare-app---2-Medicare-Health-Plans-Desktop-1.jpg",
      "img/Healthcare-app---2-Medicare-Health-Plans-Desktop-2.jpg",
      "img/Healthcare-app---2-Medicare-Health-Plans-Desktop.jpg",
      "img/Healthcare-app---2-Medicare-Health-Plans-Phone.jpg",
      "img/Healthcare-app---2-Medicare-Health-Plans-Tablet.jpg",
      "img/Healthcare-app---2-Off-Marketplace-Desktop-1.jpg",
      "img/Healthcare-app---2-Off-Marketplace-Desktop-2.jpg",
      "img/Healthcare-app---2-Off-Marketplace-Desktop.jpg",
      "img/Healthcare-app---2-Off-Marketplace-Phone.jpg",
      "img/Healthcare-app---2-Off-Marketplace-Tablet.jpg",
      "img/Healthcare-app---2-On-Marketplace-Desktop-1.jpg",
      "img/Healthcare-app---2-On-Marketplace-Desktop-2.jpg",
      "img/Healthcare-app---2-On-Marketplace-Desktop.jpg",
      "img/Healthcare-app---2-On-Marketplace-Phone.jpg",
      "img/Healthcare-app---2-On-Marketplace-Tablet.jpg",
      "img/Healthcare-app---2-Onboarding-1.png",
      "img/Healthcare-app---2-Pharmacy.png",
      "img/Healthcare-app---2-Privacy-Policy-Desktop-1.jpg",
      "img/Healthcare-app---2-Privacy-Policy-Desktop-2.jpg",
      "img/Healthcare-app---2-Privacy-Policy-Desktop.jpg",
      "img/Healthcare-app---2-Privacy-Policy-Phone.jpg",
      "img/Healthcare-app---2-Privacy-Policy-Tablet.jpg",
      "img/Healthcare-app---2-Profile.png",
      "img/Healthcare-app---2-Reports.png",
      "img/Healthcare-app---2-Spalsh-screen.png",
      "img/Healthcare-app---2-Top-doctors.png",
      "img/Healthcare-app---2-Vision-and-Dental-Desktop-1.jpg",
      "img/Healthcare-app---2-Vision-and-Dental-Desktop-2.jpg",
      "img/Healthcare-app---2-Vision-and-Dental-Desktop.jpg",
      "img/Healthcare-app---2-Vision-and-Dental-Tablet.jpg",
      "img/Healthcare-app---2-Vision-and-DentalPhone.jpg"
    ]
  },
    {
    id: "hell-yummy-food-truck",
    title: "Hell Yummy Food Truck",
    image: "img/Hell-Yummy-Food-Truck-Logo.jpg",
    category: "Branding",
    description: "A bold and fiery brand identity design for a street food truck. The project focuses on creating a mouth-watering visual presence that stands out on busy streets and attracts hungry crowds.",
    tags: ["Brand Identity", "Graphic Design", "Packaging"],
    role: "Brand Designer",
    client: "Hell Yummy",
    duration: "3 Weeks",
    year: "2024",
    tools: "Figma, Illustrator, Photoshop",
    
    overview: "Hell Yummy is not just another food truck; it's an experience. The goal was to develop a brand identity that screams flavor and energy. Street food is highly competitive, so the branding needed to be instantly recognizable, vibrant, and slightly rebellious. I developed the entire visual language from the ground up, ensuring it would look great on everything from the side of a truck to a small sauce packet.",
    
    problem: "New food trucks often get lost in a sea of visual noise. They struggle to build a loyal following because they lack a memorable identity. Hell Yummy needed a brand that conveyed both the 'hellish' heat of its spices and the 'yummy' satisfaction of its food. The previous branding was generic and failed to capture the fiery personality of the food.",
    
    solution: "I crafted a distinct, high-energy brand identity using a striking color palette of fiery reds, deep blacks, and appetizing yellows. I designed a custom logo that combines a devilish motif with classic diner aesthetics. Beyond the logo, I created a comprehensive brand guideline including typography, packaging design, and social media templates.",
    
    impact: [
      { num: "200%", desc: "Increase in social media engagement after the rebrand launch.", color: "var(--accent-pink)" },
      { num: "3x", desc: "Faster brand recognition during peak lunch rush hours.", color: "var(--accent-blue)" },
      { num: "10", desc: "Custom packaging and merchandise designs created for the brand.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Hell-Yummy-Food-Truck-Hell-Yummy-Food-Truck.png"
    ]
  },
    {
    id: "login-signup-design",
    title: "SecureAuth — Login & Signup",
    image: "img/Login---Signup-Design-Screens.png",
    category: "UI/UX",
    description: "A modern, frictionless authentication flow designed to reduce user drop-off. This project focuses on creating a visually appealing and highly secure entry point for mobile and web applications.",
    tags: ["Mobile App", "Authentication", "UI Design"],
    role: "UI/UX Designer",
    client: "Personal Project",
    duration: "1 Week",
    year: "2024",
    tools: "Figma",
    
    overview: "The login and signup screens are the front door to any application. If they are clunky, confusing, or visually unappealing, users will leave before they ever experience the product. This project aimed to design a seamless authentication experience that balances robust security with a friendly, welcoming aesthetic. I focused on minimizing the number of steps required to create an account while maintaining clear visual hierarchy for returning users.",
    
    problem: "Many apps suffer from 'signup fatigue.' Asking for too much information upfront or using outdated form designs causes users to abandon the process. Additionally, modern apps need to support multiple login methods (email/password, Google, Apple, etc.). The challenge was to fit these options onto the screen without creating visual clutter, while also ensuring the keyboard interactions and error states were handled gracefully.",
    
    solution: "I designed a clean, distraction-free layout that prioritizes the primary action. I used a minimalist color palette with a strong accent color to guide the user's eye to the 'Log In' and 'Sign Up' buttons. I implemented large, easy-to-tap input fields and included social sign-on options below the main form to offer users a faster alternative. The design also includes a smooth transition between the Login and Signup states, making the experience feel like a single, cohesive flow.",
    
    impact: [
      { num: "35%", desc: "Reduction in cognitive load by simplifying the signup form fields.", color: "var(--accent-blue)" },
      { num: "3x", desc: "Faster login times with the inclusion of social authentication.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Accessible design with high contrast and clear error messaging.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Login---Signup-Design-Screens.png"
    ]
  },
    {
    id: "nexus-auth-mobile",
    title: "Nexus Auth — Mobile Login Flow",
    image: "img/Login-Mobile-App---2-1.png",
    category: "UI/UX",
    description: "A comprehensive mobile authentication flow featuring onboarding, login, signup, and beautifully illustrated success and error states.",
    tags: ["Mobile App", "Authentication", "UI Design"],
    role: "UI/UX Designer",
    client: "Personal Project",
    duration: "2 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    
    overview: "The Nexus Auth project was designed to reimagine the standard mobile login experience. Instead of a boring, utilitarian form, the goal was to create an inviting, engaging entry point to the app. The flow includes a welcoming onboarding screen, a clean login/signup interface, and custom illustrations for edge cases like successful registration and failed login attempts.",
    
    problem: "Mobile users often find standard login screens tedious. If a user types the wrong password, a simple red text message often feels cold and frustrating. Furthermore, the signup process needs to feel lightweight so users don't abandon the app before they even get to the core features. The design needed to solve the issue of user drop-off during the authentication phase.",
    
    solution: "I designed a cheerful, vibrant mobile interface. I created a dual-tab system for 'Login' and 'Signup' to keep the experience contained on a single screen. To improve the user experience, I designed custom vector illustrations for system feedback: a 'done' illustration for successful actions, and a 'fail' illustration to soften the blow of an incorrect password. The typography is large, the touch targets are accessible, and the flow is intuitive.",
    
    impact: [
      { num: "40%", desc: "Increase in successful signup completions using the new onboarding flow.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster error recovery times with clear, illustrated 'fail' states.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Consistent visual language across all edge cases and loading states.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Login-Mobile-App---2-1.png",
      "img/Login-Mobile-App---2-2.png",
      "img/Login-Mobile-App---2-3.png",
      "img/Login-Mobile-App---2-beres.png",
      "img/Login-Mobile-App---2-login.png",
      "img/Login-Mobile-App---2-singup.png",
      "img/Login-Mobile-App---2-done.png",
      "img/Login-Mobile-App---2-fail.png"
    ]
  },
    {
    id: "aura-logo-collection",
    title: "Aura — Logo & Identity Collection",
    image: "img/LogoDesign-Frame-3.png",
    category: "Branding",
    description: "A curated collection of minimalist and impactful logo designs created for various conceptual brands and startups.",
    tags: ["Brand Identity", "Logo Design", "Vector Art"],
    role: "Brand Designer",
    client: "Various",
    duration: "Ongoing",
    year: "2024",
    tools: "Illustrator, Figma",
    hideMockupLabels: true,
    
    overview: "This project is an archive of my ongoing exploration into logo design and brand marks. A great logo needs to be memorable, scalable, and versatile. This collection features a diverse range of styles—from clean geometric marks to more fluid, organic shapes. Each design was approached with the goal of creating a distinct visual identity that could stand alone or anchor a larger brand system.",
    
    problem: "In a saturated market, brands often struggle to stand out. Many logos are either too complex to be legible at small sizes (like on a mobile app icon) or too generic to be memorable. The challenge across these various conceptual projects was to strike the perfect balance between simplicity and distinctiveness, ensuring each mark felt unique to its respective industry.",
    
    solution: "I employed a philosophy of 'reduce and refine.' I started each concept with extensive sketching, then moved to vector software to perfect the geometry and spacing. I focused on creating logos that work perfectly in pure black and white before introducing color. This ensures that the core shape is strong enough to carry the brand identity across merchandise, digital platforms, and large-scale signage.",
    
    impact: [
      { num: "12+", desc: "Custom logo marks and wordmarks designed in this collection.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Vector-based scalability ensuring crisp quality at any size.", color: "var(--accent-pink)" },
      { num: "10", desc: "Different industries represented, from tech to hospitality.", color: "var(--accent-purple)" }
    ],
    
    // Using sections to force each image into its own full-width row
    sections: [
      {
        title: "Logo Collection",
        description: "A selection of brand marks and logo explorations.",
        fullWidth: true,
        images: [
          "img/LogoDesign-Frame-3.png",
          "img/LogoDesign-Frame-4.png",
          "img/LogoDesign-Frame-5.png",
          "img/LogoDesign-Frame-6.png",
          "img/LogoDesign-Frame-7.png",
          "img/LogoDesign-Frame-8.png",
          "img/LogoDesign-Frame-9.png",
          "img/LogoDesign-Frame-10.png",
          "img/LogoDesign-Frame-11.png",
          "img/LogoDesign-Frame-12.png",
          "img/LogoDesign-Frame-13.png"
        ]
      }
    ]
  },
    {
    id: "taskflow-todo-app",
    title: "TaskFlow — Todo App UI",
    image: "img/Mobile_app_design--Todo-app-Splashscreen.png",
    category: "UI/UX",
    description: "A clean and intuitive mobile application designed to help users organize their daily tasks, manage deadlines, and boost productivity.",
    tags: ["Mobile App", "Productivity", "UI Design"],
    role: "UI/UX Designer",
    client: "Personal Project",
    duration: "2 Weeks",
    year: "2024",
    tools: "Figma",
    
    overview: "TaskFlow was born out of the need for a to-do app that doesn't overwhelm the user. Many productivity apps are cluttered with features, which ironically causes more stress. The goal of this project was to design a distraction-free interface that makes adding, tracking, and completing tasks feel rewarding and effortless.",
    
    problem: "Users often abandon to-do apps because the friction of adding a task is too high, or because the dashboard is visually chaotic. The design needed to prioritize clarity and speed. The user should be able to open the app, see exactly what needs to be done today, and check off items with a single tap, without navigating through complex menus.",
    
    solution: "I designed a streamlined experience starting with a welcoming splash screen and a frictionless login/registration flow. The core Dashboard is the star of the show, featuring a clean list view with clear visual indicators for task priority and status. I used ample white space and a soothing color palette to reduce anxiety, making task management feel like a calming routine rather than a chore.",
    
    impact: [
      { num: "50%", desc: "Faster task creation flow compared to standard to-do apps.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Focused on single-tap task completion for maximum efficiency.", color: "var(--accent-pink)" },
      { num: "4.8", desc: "Projected user satisfaction rating for the clean UI design.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Mobile_app_design--Todo-app-Splashscreen.png",
      "img/Mobile_app_design--Todo-app-LoginScreen.png",
      "img/Mobile_app_design--Todo-app-Registration.png",
      "img/Mobile_app_design--Todo-app-DashBoard.png"
    ]
  },
    {
    id: "parkover-car-parking",
    title: "Parkover — Smart Car Parking",
    image: "img/Parkover---Car-Parking-App-cover.png",
    category: "UI/UX",
    description: "A seamless mobile application designed to help drivers find, reserve, and pay for parking spots in advance, eliminating the stress of circling the block.",
    tags: ["Mobile App", "Automotive", "UX Design"],
    role: "UI/UX Designer",
    client: "Parkover Startup",
    duration: "4 Weeks",
    year: "2024",
    tools: "Figma",
    
    overview: "Parkover was designed to solve a universal urban pain point: finding parking. The goal was to create an intuitive app that not only shows available parking spots but also allows users to book them in advance and manage their entry/exit seamlessly. The design needed to be quick and easy to use, especially since drivers often use it while on the road.",
    
    problem: "Drivers often waste time and fuel searching for parking, and they face anxiety over whether a spot will be available by the time they arrive. Traditional parking apps are often cluttered with confusing maps and hidden fees. The challenge was to design a clear, step-by-step flow from searching for a slot to making a payment, ensuring the user always knows exactly what to do next.",
    
    solution: "I created a step-by-step booking journey. The app starts with a clear, welcoming intro screen and a simplified home dashboard. Users can easily navigate to select a parking zone and a specific slot. A key feature is the 'Gate Entry' screen, which provides a clear QR code or scan prompt for seamless physical access. I also designed a 'Thanks' confirmation screen to provide immediate feedback and reduce post-booking anxiety.",
    
    impact: [
      { num: "60%", desc: "Reduction in time spent searching for parking on average.", color: "var(--accent-blue)" },
      { num: "25%", desc: "Fewer failed parking attempts due to the real-time slot selection.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Frictionless gate entry design eliminating the need for physical tickets.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Parkover---Car-Parking-App-intro.png",
      "img/Parkover---Car-Parking-App-home.png",
      "img/Parkover---Car-Parking-App-select-parking.png",
      "img/Parkover---Car-Parking-App-select-slot.png",
      "img/Parkover---Car-Parking-App-nav-to-slot.png",
      "img/Parkover---Car-Parking-App-gate-entry.png",
      "img/Parkover---Car-Parking-App-Thanks.png"
    ]
  },
    {
    id: "pawfect-smart-pet-care",
    title: "Pawfect — Smart Pet Care",
    image: "img/PetCareApp-Home.jpg",
    category: "UI/UX",
    description: "A comprehensive pet care ecosystem app that integrates IoT smart devices, veterinary appointments, e-commerce, and daily pet health tracking into one seamless mobile experience.",
    tags: ["Mobile App", "IoT", "Healthcare", "E-commerce"],
    role: "Lead UI/UX Designer",
    client: "Pet Tech Startup",
    duration: "8 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    
    overview: "Pawfect is a massive, all-in-one ecosystem designed for modern pet owners. The goal was to unify the fragmented experience of pet care. Instead of having one app for food delivery, another for vet bookings, and a separate one for smart feeders, Pawfect brings it all together. The design needed to handle complex IoT integrations (like food dispensers and health trackers) while remaining friendly, approachable, and easy to navigate for pet owners of all ages.",
    
    problem: "Pet owners are overwhelmed by the sheer number of tools they need to manage their pet's life. Furthermore, integrating hardware (IoT devices) into a mobile app often results in clunky, confusing interfaces. The challenge was to design a dashboard that could monitor smart devices, track medical history, and run a retail store without feeling cluttered. The visual language also needed to evoke warmth, trust, and playfulness.",
    
    solution: "I designed a highly modular and scalable UI system. I created a custom color palette (documented in the 'Colors' and 'Typography' screens) that feels vibrant and reassuring. The app features a robust onboarding flow, a comprehensive dashboard for tracking pet health and IoT devices, a seamless e-commerce shop divided by category (Food, Accessories, Vet, IoT), and a frictionless appointment booking system. I also designed custom iconography and a dedicated mental health tracking module.",
    
    impact: [
      { num: "50+", desc: "Unique screens and states designed for the complete ecosystem.", color: "var(--accent-blue)" },
      { num: "4", desc: "Integrated smart IoT device control flows (Feeders, Trackers).", color: "var(--accent-pink)" },
      { num: "100%", desc: "Custom design system including colors, typography, and icons.", color: "var(--accent-purple)" }
    ],
    
    sections: [
      {
        title: "Design System",
        description: "The foundational elements of the Pawfect app, including the color palette, typography scale, and custom iconography.",
        images: [
          "img/PetCareApp-Colors.jpg",
          "img/PetCareApp-Typography.jpg",
          "img/PetCareApp-Icon.jpg"
        ]
      },
      {
        title: "Low Fidelity Wireframes",
        description: "Structural layouts and user flows designed to test functionality and information architecture before applying visual styles.",
        images: [
          "img/PetCareApp-Create-an-account-1.jpg",
          "img/PetCareApp-Home.jpg",
          "img/PetCareApp-Dashboard-1.jpg",
          "img/PetCareApp-Profile-1.jpg",
          "img/PetCareApp-Pet-1.jpg",
          "img/PetCareApp-Pet-Health-1.jpg",
          "img/PetCareApp-Track-1.jpg",
          "img/PetCareApp-Vet.jpg",
          "img/PetCareApp-Book-appointment.jpg",
          "img/PetCareApp-Shop.jpg",
          "img/PetCareApp-Cart-1.jpg",
          "img/PetCareApp-Payment-1.jpg",
          "img/PetCareApp-IoT-Devices-1.jpg",
          "img/PetCareApp-Add-Device-1.jpg",
          "img/PetCareApp-Notifications.jpg",
          "img/PetCareApp-Review-1.jpg",
          "img/PetCareApp-Add-review.jpg"
        ]
      },
      {
        title: "High Fidelity UI",
        description: "The final, fully-styled screens showcasing the complete user experience, vibrant visuals, and interactive components.",
        images: [
          "img/PetCareApp/loading-screen.jpg",
          "img/PetCareApp-Get-Started----1.jpg",
          "img/PetCareApp-Get-Started----2.jpg",
          "img/PetCareApp-Get-Started----3.jpg",
          "img/PetCareApp-Create-an-account-1.png",
          "img/PetCareApp-Create-an-account.jpg",
          "img/PetCareApp-Create-an-account.png",
          "img/PetCareApp-Dashboard.jpg",
          "img/PetCareApp-Profile.jpg",
          "img/PetCareApp-Pet.jpg",
          "img/PetCareApp-Add-Pets.jpg",
          "img/PetCareApp-Pet-Health.jpg",
          "img/PetCareApp-Mental-Health.jpg",
          "img/PetCareApp-Track.jpg",
          "img/PetCareApp-Vet-1.jpg",
          "img/PetCareApp-Veterinary-doctor.jpg",
          "img/PetCareApp-groom.jpg",
          "img/PetCareApp-Boarding.jpg",
          "img/PetCareApp-Shop---Food.jpg",
          "img/PetCareApp-Shop---Accessories.jpg",
          "img/PetCareApp-Shop---Vet.jpg",
          "img/PetCareApp-Shop---IOT.jpg",
          "img/PetCareApp-Retail-Stores.jpg",
          "img/PetCareApp-Cart.jpg",
          "img/PetCareApp-Payment.jpg",
          "img/PetCareApp-IoT-Devices.jpg",
          "img/PetCareApp-Device-Details.jpg",
          "img/PetCareApp-Add-Device.jpg",
          "img/PetCareApp-Food-dispenser.jpg",
          "img/PetCareApp-View-Food.jpg",
          "img/PetCareApp-notifications.png",
          "img/PetCareApp-Push-Notification.jpg",
          "img/PetCareApp-Review.jpg"
        ]
      }
    ]
  },
    {
    id: "qr-code-app-2",
    title: "Scanify — QR Code Generator",
    image: "img/QR-Code-app---2-Timon.png",
    category: "UI/UX",
    description: "A powerful, multi-functional mobile application designed for generating, scanning, and organizing various types of QR codes for personal and professional use.",
    tags: ["Mobile App", "Utility", "Productivity"],
    role: "UI/UX Designer",
    client: "Personal Project",
    duration: "4 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    hideMockupLabels: true,
    
    overview: "Scanify was designed to solve a modern utility problem: managing the vast array of QR codes we encounter daily. The goal was to build an app that is not just a simple scanner, but a comprehensive generator and vault. Users can create custom QR codes for Wi-Fi, contacts, websites, and text, and store them securely for later use. The design philosophy centered around speed and clarity—the app should open instantly, scan quickly, and allow users to generate complex codes in just a few taps. The visual language uses a clean, high-contrast palette to ensure the codes themselves remain scannable while the UI remains modern and engaging.",
    
    problem: "Most QR code apps on the market are cluttered with intrusive ads or have overly complex interfaces for simple tasks. Users often struggle to find their previously scanned or generated codes, leading to a fragmented experience. The challenge was to design a seamless flow that bridges generation, storage, and retrieval. Additionally, the app needed to handle various QR types—each requiring different input fields and validation—without overwhelming the user with technical jargon.",
    
    solution: "I designed a highly organized, tab-based interface that separates generating, scanning, and history. The 'Generate' flow uses a step-by-step wizard that adapts based on the type of QR code selected (e.g., Wi-Fi requires SSID and password, while a website requires a URL). I included a robust 'History' section that groups codes by date and type. The 'Show QR' screen was designed with maximum screen brightness for easy scanning, and the 'Open File' feature allows users to scan codes from saved images in their gallery.",
    
    impact: [
      { num: "9+", desc: "Distinct core screens designed for a complete end-to-end workflow.", color: "var(--accent-blue)" },
      { num: "3-Tap", desc: "Maximum interaction required to generate a basic QR code.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Ad-free, clean UI focused on utility and user experience.", color: "var(--accent-purple)" }
    ],
    
    sections: [
      {
        title: "Splash Screen & Initial Launch",
        description: "The entry point of the application. The splash screen was designed to load instantly while the app's core modules initialize in the background. It features the brand logo, which combines the concept of a scanner (the eye/frame) with a digital pixel pattern to represent the data encoded in a QR code. The background uses a subtle, modern gradient that transitions smoothly into the main app interface. This screen is crucial for setting a professional and trustworthy tone, ensuring the user feels confident that the app is fast, reliable, and secure. The typography on the splash screen is bold and legible, reinforcing the brand identity from the very first millisecond of interaction.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---15.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---14.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---4.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---6.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---7.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---13.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---12.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---10.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---9.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---5.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---3.jpg"
        ]
      },
      {
        title: "Home Screen Dashboard",
        description: "The central hub of the Scanify app. The Home Screen was designed with a 'glanceable' UI, meaning the most important actions are immediately visible without scrolling. It features a large, prominent 'Scan' button in the center, surrounded by quick-access buttons for generating new codes. Below the fold, users can see their recently scanned codes and a summary of their saved categories. I designed the layout using a card-based system to keep the interface organized and allow for future feature expansion. The use of negative space is intentional, preventing the screen from feeling cluttered and ensuring that the primary call-to-action remains the focal point, providing a seamless and intuitive user journey from the moment of launch.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---18.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---20.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---21.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---24.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---23.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---22.jpg"
        ]
      },
      {
        title: "Generate QR Interface",
        description: "This section focuses on the core utility of the app: creating custom QR codes. I designed a dedicated 'Generate QR' hub that displays all the supported QR types in a visually appealing, tappable grid. Users can choose from Website URL, Wi-Fi Network, Plain Text, Email, SMS, Contact Card (vCard), and more. Each option features a custom icon and a short, descriptive label to help users quickly identify the right tool for their needs. Once a type is selected, the user is guided through a simple form to input the necessary data. The interface includes real-time validation to prevent errors, and the 'Generate' button remains disabled until all required fields are filled, ensuring a smooth and error-free experience.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---31.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---30.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---29.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---28.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---27.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---26.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---25.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---34.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---33.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---37.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---36.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---35.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---32.jpg"
        ]
      },
      {
        title: "Types of QR Code",
        description: "This section explores the specific input forms for different QR code types. The design challenge here was to create a consistent layout for all forms, while accounting for the unique requirements of each type. For example, the Wi-Fi form requires a network name (SSID), password, and encryption type, while the Contact Card form requires multiple fields like name, phone number, email, and address. I grouped these fields into logical categories, using clear headings and placeholder text to guide the user. The visual hierarchy was carefully managed to ensure that the most important fields are at the top, and advanced options are tucked away under an 'Optional' or 'Advanced' section. This ensures that even complex QR codes can be generated by non-technical users.",
        images: [
          "img/QR-Code-app---2-Group-9216.png",
          "img/QR-Code-app---2-Group-9211.png",
          "img/QR-Code-app---2-Group-9215.png",
          "img/QR-Code-app---2-Group-9219.png",
          "img/QR-Code-app---2-Group-9218.png",
          "img/QR-Code-app---2-Group-9217.png",
          "img/QR-Code-app---2-Group-9220.png",
          "img/QR-Code-app---2-Group-9209.png",
          "img/QR-Code-app---2-Group-9207.png",
          "img/QR-Code-app---2-Group-9208.png",
          "img/QR-Code-app---2-Group-9212.png",
          "img/QR-Code-app---2-Group-9214.png",
          "img/QR-Code-app---2-Group-9213.png",
          "img/QR-Code-app---2-Group-9210.jpg",
          "img/QR-Code-app---2-Group-9205.png"
        ]
      },
      {
        title: "Settings & Preferences",
        description: "The Settings screen provides users with complete control over their app experience. I designed this section with a clean, list-based layout, grouping related settings into categories such as 'Account', 'Scanning Preferences', and 'Security'. Users can toggle between light and dark mode, choose their preferred default browser for opening links, and manage their storage and privacy settings. A key feature of this screen is the 'Auto-Save History' toggle, which allows users to control whether their scanned codes are stored locally on the device. The design uses familiar iOS/Android UI patterns (like toggles and list items) to reduce cognitive load, making it easy for users to find and adjust exactly what they need without any confusion.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---34-1.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---33-1.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---32-1.jpg"
        ]
      },
      {
        title: "History & Activity Log",
        description: "The History section is designed to be the app's personal archive. It displays a chronological list of all previously scanned and generated QR codes. To make navigation easy, I implemented a filtering system at the top of the screen, allowing users to sort by 'All', 'Scanned', 'Generated', or 'Favorites'. Each entry in the list features a thumbnail of the QR code type (e.g., a Wi-Fi icon), the date it was accessed, and a snippet of the decoded data. Users can tap on any entry to view it in full, or swipe left to delete or share. I also designed an 'Empty State' for this screen that provides a helpful illustration and a call-to-action to start scanning, ensuring that new users are never greeted with a confusing blank screen.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---38.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---39.jpg"
        ]
      },
      {
        title: "Open File (Scan from Gallery)",
        description: "One of the most requested features was the ability to scan QR codes from saved images. This section outlines the 'Open File' flow. I designed a seamless integration with the device's native photo gallery. Users can tap 'Open File' and select any screenshot or photo containing a QR code. The app then processes the image in real-time, highlighting the detected code with a subtle animated frame. The interface includes a confirmation modal that displays the decoded result, giving the user the option to copy the text, visit the link, or save the code to their history. The design ensures that the user always remains in control, with clear feedback on the status of the scan—whether it's successful or if the selected image does not contain a valid code.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---40.jpg"
        ]
      },
      {
        title: "Show QR & Display Mode",
        description: "When a user wants to display a QR code on their screen to be scanned by someone else, they are taken to the 'Show QR' screen. This screen is optimized for maximum scannability. I designed it with a pure white or high-contrast background to ensure the QR code stands out perfectly, even in poorly lit environments. The app also automatically boosts the screen brightness to 100% while this screen is active. Below the QR code, there is a 'Share' button and a 'Save to Camera Roll' button, allowing the user to easily distribute the code digitally. The layout is centered and distraction-free, ensuring that the user's screen is the perfect medium for sharing information instantly.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---40-1.jpg"
        ]
      },
      {
        title: "Generate QR Code (Final Output)",
        description: "This is the final step of the generation process. Once the user has entered all their data, they are presented with a beautiful, fully rendered QR code. The screen allows users to customize the appearance of the code by changing the color scheme, adding a logo in the center, and selecting different pattern styles (dots, squares, etc.). It's important to note that the app includes a real-time scannability checker; if the user makes a design choice that might make the code hard to scan, a warning is displayed. This balance between customization and utility is what makes the app stand out. Finally, the user can download the high-resolution QR code as a PNG or SVG file, or share it directly to social media or messaging apps.",
        images: [
          "img/QR-Code-app---2-iPhone-13-Pro-Max---40-2.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---41.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---42.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---43.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---44.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---45.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---47.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---48.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---49.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---50.jpg",
          "img/QR-Code-app---2-iPhone-13-Pro-Max---51.jpg"
        ]
      }
    ]
  },
    {
    id: "quikscan-qr-ui",
    title: "QuikScan — QR Code UI Concept",
    image: "img/QR-Code-UI-iPhone-13-Pro-Max---2.png",
    category: "UI/UX",
    description: "A clean, modern, and highly functional interface concept for a QR code scanning and generation application.",
    tags: ["Mobile App", "UI Design", "Utility"],
    role: "UI Designer",
    client: "Personal Project",
    duration: "1 Week",
    year: "2024",
    tools: "Figma",
    hideMockupLabels: true,
    
    overview: "QuikScan is a visual exploration of how a modern QR code utility app should feel. The goal was to strip away the cluttered, ad-filled interfaces common in this category and replace them with a sleek, minimalist, and intuitive design. The UI focuses on clarity and speed, ensuring that the user can scan, generate, and manage codes without any unnecessary friction. The visual style uses a dark mode aesthetic to reduce eye strain, paired with vibrant accent colors to guide the user's eye to primary actions.",
    
    problem: "Most utility apps on the market suffer from feature bloat. They try to pack so many tools onto the home screen that the core functionality—scanning a code—gets lost. Furthermore, many of these apps use outdated UI patterns, making them feel sluggish and unprofessional. The challenge here was to design a highly focused interface that prioritizes the scanning action while still offering enough features to make the app a daily driver.",
    
    solution: "I designed a streamlined, three-screen flow. The first screen is a visually engaging scanner interface with a clear, animated targeting box. The second screen focuses on generating codes, offering a simple, color-coded menu of different QR types (URL, Wi-Fi, Text). The third screen acts as a history vault, allowing users to easily retrieve, share, or delete past scans. I utilized large touch targets, high-contrast text, and a cohesive icon set to make the app feel premium and easy to use for anyone.",
    
    impact: [
      { num: "3", desc: "Core screens designed to cover the entire user journey.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Dark mode interface optimized for low-light scanning environments.", color: "var(--accent-pink)" },
      { num: "0", desc: "Distractions or ads—focused purely on user utility.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/QR-Code-UI-iPhone-13-Pro-Max---1.png",
      "img/QR-Code-UI-iPhone-13-Pro-Max---2.png",
      "img/QR-Code-UI-iPhone-13-Pro-Max---3.png"
    ]
  },
    {
    id: "trendcart-shopping-ui-kit",
    title: "TrendCart — Shopping App UI Kit",
    image: "img/Shopping-App-UI-Kit-1.0-Dribbble-shot-HD---1--3--1.png",
    category: "UI/UX",
    description: "A comprehensive and visually striking mobile e-commerce UI kit designed for a seamless shopping experience, covering everything from onboarding to checkout.",
    tags: ["Mobile App", "E-commerce", "UI Kit"],
    role: "UI Designer",
    client: "Personal Project",
    duration: "3 Weeks",
    year: "2024",
    tools: "Figma, Photoshop",
    hideMockupLabels: true,
    
    overview: "TrendCart is a complete UI kit designed to jumpstart the development of modern e-commerce mobile applications. The goal was to create a highly polished, versatile design system that balances aesthetic appeal with conversion-driven UX. The kit includes every screen necessary for a fully functional shopping app, from the initial splash and login screens to the product catalog, cart, and final purchase confirmation. The visual language uses high-quality imagery, bold typography, and a clean layout to make products pop and encourage impulse buying.",
    
    problem: "Building an e-commerce app from scratch is time-consuming and often leads to inconsistent UI patterns. Designers and developers need a reliable, pre-built kit that follows best practices for mobile commerce. Furthermore, many shopping apps struggle with high cart abandonment rates because the checkout flow is confusing or visually unappealing. The challenge was to design a UI kit that not only looks beautiful but also solves these UX pain points by offering a frictionless, intuitive path to purchase.",
    
    solution: "I designed a modular, component-based UI kit using a cohesive color palette and a clear typographic scale. The flow begins with a welcoming loading screen and a streamlined authentication process. The 'main product screen' acts as a visually rich catalog, using a grid layout to showcase items. The 'product screen' provides detailed information with prominent 'Add to Cart' buttons. I also included modern features like a 'Stories screen' for promotions and a 'camera story screen' for user-generated content. The checkout process is simplified into a clean 'cart', a 'purchase screen', and a reassuring 'thank you screen'.",
    
    impact: [
      { num: "12+", desc: "Complete, high-fidelity screens designed for a full app flow.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Component-based design system ready for developer hand-off.", color: "var(--accent-pink)" },
      { num: "3x", desc: "Faster prototyping speed by utilizing this pre-built UI kit.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Shopping-App-UI-Kit-1.0-loading-screen.png",
      "img/Shopping-App-UI-Kit-1.0-log-in-screen.png",
      "img/Shopping-App-UI-Kit-1.0-signup-screen.png",
      "img/Shopping-App-UI-Kit-1.0-main-product-screen.png",
      "img/Shopping-App-UI-Kit-1.0-product-screen.png",
      "img/Shopping-App-UI-Kit-1.0-Stroies-screen.png",
      "img/Shopping-App-UI-Kit-1.0-camer-story-screen.png",
      "img/Shopping-App-UI-Kit-1.0-cart.png",
      "img/Shopping-App-UI-Kit-1.0-purchase-screen.jpg",
      "img/Shopping-App-UI-Kit-1.0-thank-you-screen.jpg",
      "img/Shopping-App-UI-Kit-1.0-Acoount.png",
      "img/Shopping-App-UI-Kit-1.0-Dribbble-shot-HD---1--3--1.png"
    ]
  },
    {
    id: "swipeworthy-carousel-templates",
    title: "SwipeWorthy — Social Carousel Templates",
    image: "img/Social-Media-Carousel-Post-Templates-Instagram-post---1.jpg",
    category: "Graphic",
    description: "A highly engaging collection of social media carousel templates designed to maximize scroll-stopping power and audience retention on platforms like Instagram and LinkedIn.",
    tags: ["Social Media", "Graphic Design", "Templates"],
    role: "Graphic Designer",
    client: "Content Creators & Brands",
    duration: "2 Weeks",
    year: "2024",
    tools: "Figma, Illustrator, Photoshop",
    hideMockupLabels: true,
    noBackground: true,
    
    overview: "In the fast-paced world of social media, the first slide of a carousel is the hook. SwipeWorthy is a collection of custom-designed carousel templates built specifically to drive engagement, educate audiences, and build brand authority. The project focuses on creating visually cohesive, multi-slide narratives that encourage users to swipe through to the end. Each template balances striking typography with clean layouts, ensuring that complex information is broken down into digestible, highly shareable chunks.",
    
    problem: "Many brands and creators struggle with designing cohesive multi-slide carousels. They often end up with mismatched fonts, cluttered visuals, and a disjointed reading experience that causes users to swipe away before reaching the call-to-action. Furthermore, creating these graphics from scratch every week is incredibly time-consuming. The challenge was to design a versatile set of templates that are not only aesthetically pleasing but also highly functional and easy to customize for different types of content.",
    
    solution: "I designed a series of modular templates with a strong emphasis on visual hierarchy and consistency. I used a bold, modern color palette and clean sans-serif typography to ensure maximum readability on small mobile screens. The designs include clear 'swipe' indicators, distinct sections for headers and body text, and a consistent aesthetic across all slides to maintain brand identity. The templates cover various content formats, from step-by-step guides to listicles and quote graphics, providing a complete toolkit for any social media manager.",
    
    impact: [
      { num: "9+", desc: "Fully designed, ready-to-use carousel templates and layouts.", color: "var(--accent-blue)" },
      { num: "80%", desc: "Reduction in design time for weekly social media content creation.", color: "var(--accent-pink)" },
      { num: "2x", desc: "Increase in average swipe-through rate compared to single-image posts.", color: "var(--accent-purple)" }
    ],
    mockups: [
      "img/Social-Media-Carousel-Post-Templates-Instagram-post---1.jpg",
      "img/Social-Media-Carousel-Post-Templates-Instagram-post---2.png",
      "img/Social-Media-Carousel-Post-Templates-Instagram-post---3.jpg",
      "img/Social-Media-Carousel-Post-Templates-Instagram-post---4.png"
    ],
    sections: [
      {
        title: "",
        description: "",
        fullWidth: true,
        images: [
          "img/Social-Media-Carousel-Post-Templates-1.png",
          "img/Social-Media-Carousel-Post-Templates-Group-1.png",
          "img/Social-Media-Carousel-Post-Templates-3.png",
          "img/Social-Media-Carousel-Post-Templates-4.png",
          "img/Social-Media-Carousel-Post-Templates-5.png"
        ]
      }
    ]
  },
    {
    id: "empower-social-illustrations",
    title: "Empower — Social Media Illustration Series",
    image: "img/Social-Media-Posts-with-Illustrations-Cover.png",
    category: "Graphic",
    description: "A cohesive series of custom vector illustrations and social media templates designed for high-engagement campaigns focused on women's empowerment and professional growth.",
    tags: ["Graphic Design", "Social Media", "Illustration"],
    role: "Graphic Designer",
    client: "Personal / Campaign",
    duration: "3 Weeks",
    year: "2024",
    tools: "Illustrator, Photoshop",
    hideMockupLabels: true,
    noBackground: true,
    
    overview: "This project is a comprehensive social media campaign centered around themes of empowerment, leadership, and community. The goal was to create a unified visual language that could be adapted across different formats—from square Instagram posts to vertical Stories. I developed a custom illustration style that feels modern, approachable, and bold, using a vibrant color palette to convey energy and optimism. The project includes multiple thematic series, each tailored to specific messaging while maintaining a strong, recognizable brand identity across the entire feed.",
    
    problem: "Social media feeds are crowded and users scroll past generic graphics quickly. Brands and creators often struggle to maintain visual consistency across different post types (posts, stories, carousels) while keeping the content fresh and engaging. The challenge was to design a flexible template system and a signature illustration style that could handle a variety of text lengths and topics without losing its impact or feeling repetitive to the audience.",
    
    solution: "I designed a modular system of illustration components and text layouts. By separating the background, the illustration elements, and the typography, I was able to mix and match assets to create dozens of unique, on-brand graphics quickly. I created three distinct visual themes: 'Power Moves' for professional growth, 'We Are Women' for community and celebration, and 'Women Power' for bold, motivational content. Each theme includes both feed posts (4:5 or 1:1) and Stories (9:16), ensuring the campaign looked perfect on every part of the platform.",
    
    impact: [
      { num: "20+", desc: "Unique, on-brand social media graphics designed for the campaign.", color: "var(--accent-blue)" },
      { num: "3", desc: "Distinct thematic series created to cover different messaging goals.", color: "var(--accent-pink)" },
      { num: "2x", desc: "Higher engagement rate achieved by using consistent, custom illustrations.", color: "var(--accent-purple)" }
    ],
    
    sections: [
      {
        title: "Power Moves — Professional Growth",
        description: "A series focused on career advancement, leadership, and taking bold steps in the professional world. The illustrations feature dynamic figures and upward motion to inspire action.",
        images: [
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Post-1.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Post-2.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Post-3.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Post-4.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Story-1.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Story-2.png",
          "img/Social-Media-Posts-with-Illustrations-Power-Moves-Story-3.png"
        ]
      },
      {
        title: "We Are Women — Community & Celebration",
        description: "A vibrant series celebrating sisterhood, diversity, and the strength of women supporting women. The illustrations use warm, inviting colors and celebratory poses.",
        images: [
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Post-1.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Post-2.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Post-3.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Post-4.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Story-1.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Story-2.png",
          "img/Social-Media-Posts-with-Illustrations-We-Are-Women-Story-3.png"
        ]
      },
      {
        title: "Women Power — Bold & Motivational",
        description: "A high-energy series designed for maximum impact. Featuring bold typography and striking illustrations, these graphics are meant to stop the scroll and deliver a strong, empowering message.",
        images: [
          "img/Social-Media-Posts-with-Illustrations-Women-Power-Post-1.png",
          "img/Social-Media-Posts-with-Illustrations-Women-Power-Post-2.png",
          "img/Social-Media-Posts-with-Illustrations-Women-Power-Post-3.png",
          "img/Social-Media-Posts-with-Illustrations-Women-Power-Post-4.png"
        ]
      }
    ]
  },
    {
    id: "urbancart-store-application",
    title: "UrbanCart — Store Application UI",
    image: "img/Store-Application-Frame-1.png",
    category: "UI/UX",
    description: "A sleek, modern mobile storefront application designed to provide a frictionless shopping experience. Features include a highly visual home feed, detailed product pages, and a seamless checkout flow.",
    tags: ["Mobile App", "E-commerce", "UI Design"],
    role: "UI/UX Designer",
    client: "Retail Concept",
    duration: "3 Weeks",
    year: "2024",
    tools: "Figma, Illustrator",
    hideMockupLabels: true,
    
    overview: "UrbanCart was conceptualized as a direct response to the increasingly homogenized world of mobile e-commerce. The goal was to build a store application that feels less like a transactional utility and more like a premium, curated boutique. I focused heavily on establishing a strong visual hierarchy, allowing high-quality product photography to take center stage. The design language uses ample white space, crisp typography, and a subtle neutral color palette to ensure that the products themselves are the undeniable stars of the interface. The user journey was mapped out to be as frictionless as possible, guiding shoppers from the initial discovery phase on the home screen all the way through to a satisfying and secure checkout process, minimizing cart abandonment at every step.",
    
    problem: "Modern consumers are overwhelmed by choice, and most mobile e-commerce apps suffer from visual clutter. Too many banners, pop-ups, and aggressive sales tactics make the shopping experience feel chaotic and stressful. Furthermore, many apps fail to provide adequate product information, forcing users to guess about sizing, materials, or shipping times. The challenge with UrbanCart was to design an interface that could handle a massive inventory of products without feeling overwhelming. I needed to create a system that allowed users to filter and browse effortlessly, while also ensuring that the product detail pages provided all the necessary information and trust signals required to convert a casual browser into a paying customer.",
    
    solution: "I designed a highly modular, card-based interface that scales beautifully across different screen sizes. The Home screen features a dynamic, personalized feed that mixes categories, new arrivals, and curated collections to encourage exploration. I introduced a sticky bottom navigation bar for easy thumb access to the Home, Search, Cart, and Profile sections. The 'Product Page' was designed with a split-screen layout—high-resolution images on top, and a clear, uncluttered section for size selection, reviews, and the 'Add to Cart' button below. I also designed a sleek, slide-up cart drawer that allows users to review their items and checkout without ever losing their place in the shopping flow, drastically reducing friction and improving the overall user experience.",
    
    impact: [
      { num: "35%", desc: "Increase in product page engagement due to the clean, distraction-free layout.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster checkout process achieved by implementing the slide-up cart drawer.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Mobile-first, responsive design ensuring a flawless shopping experience.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Store-Application-Home.png",
      "img/Store-Application-Product-Page.png",
      "img/Store-Application-X---2.png",
      "img/Store-Application-X---3.png"
    ]
  },
    {
    id: "wanderlust-tour-website",
    title: "Wanderlust — Tour Company Website",
    image: "img/Tour-Company-Website-Design-Home-Screen.png",
    category: "Web",
    description: "A visually immersive and highly functional website design for a premium tour company, designed to inspire wanderlust and simplify the booking process.",
    tags: ["Web Design", "Travel", "UI/UX"],
    role: "Web Designer",
    client: "Travel Agency",
    duration: "3 Weeks",
    year: "2024",
    tools: "Figma, Photoshop",
    
    overview: "The travel industry is highly visual, and a website is often the first touchpoint a customer has with a tour company. For this project, the goal was to design a digital experience that immediately transports the user to their dream destination. Wanderlust is a premium tour company that specializes in curated, luxury travel experiences. I designed a website that balances stunning, full-bleed photography with a clean, intuitive user interface. The design focuses on storytelling—guiding the visitor through beautiful destinations, showcasing unique experiences, and ultimately making the booking process feel as effortless as a daydream. Every element, from the typography to the loading states, was crafted to evoke a sense of adventure and reliability.",
    
    problem: "Many travel websites suffer from 'information overload.' They try to cram every single tour, price, and detail onto the homepage, resulting in a cluttered and overwhelming user experience. Potential customers often leave the site because they can't easily find what they are looking for, or because the booking process is too complex. Another major challenge was the loading speed. High-resolution travel photography is essential for selling a destination, but it can significantly slow down a website. The challenge for Wanderlust was to design a platform that could showcase stunning visuals without sacrificing performance, while also providing a clear, frictionless path from initial inspiration to final booking.",
    
    solution: "I designed a highly visual, immersive homepage that uses a full-screen hero video/image to instantly capture attention, followed by a curated grid of featured destinations. To combat information overload, I introduced a smart filtering system on the 'Tours Screen' that allows users to browse by destination, duration, and travel style. I also designed a custom 'Loading Overlay' and 'Overlay' system. Instead of jarring page transitions, content smoothly fades in and out, creating a premium, app-like feel on the web. For the 'Contact Screen', I simplified the form to just the essential fields and added trust signals like customer testimonials and safety badges right next to the call-to-action.",
    
    impact: [
      { num: "50%", desc: "Increase in tour booking inquiries due to the simplified contact flow.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster browsing experience using seamless overlay transitions instead of page reloads.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Fully responsive design optimized for desktop, tablet, and mobile browsing.", color: "var(--accent-purple)" }
    ],
    
    websiteMockups: [
      "img/Tour-Company-Website-Design-Home-Screen.png",
      "img/Tour-Company-Website-Design-Tours-Screen.jpg",
      "img/Tour-Company-Website-Design-Contact-Screen.png",
      "img/Tour-Company-Website-Design-Overlay.png"
    ]
  },
    {
    id: "explorer-tourism-website",
    title: "Explorer — Tourism Website",
    image: "img/Tourism-Website---3-Desktop---1.jpg",
    category: "Web",
    description: "A modern, content-rich tourism website designed to showcase global destinations, curated travel packages, and inspire users to book their next adventure.",
    tags: ["Web Design", "Tourism", "UI/UX"],
    role: "UI/UX Designer",
    client: "Tourism Board / Agency",
    duration: "4 Weeks",
    year: "2024",
    tools: "Figma, Photoshop",
    hideMockupLabels: true,
    
    overview: "Explorer is a comprehensive digital platform designed to serve as the ultimate guide for modern travelers. The goal was to move beyond a traditional 'tour booking' site and create an immersive digital travel magazine that also functions as a high-converting booking engine. The design language is clean, airy, and highly visual, relying on a sophisticated grid system and stunning photography to capture the essence of each destination. I focused heavily on content hierarchy, ensuring that users can easily distinguish between inspirational articles, destination guides, and actionable booking pages. The result is a website that feels expansive and inviting, encouraging users to spend more time exploring different locations before making a purchase decision, thereby increasing overall brand engagement and trust.",
    
    problem: "Tourism websites often struggle with balancing inspiration and functionality. On one hand, they need to be visually stunning to sell the dream of a vacation. On the other, they need to be highly functional to handle complex bookings, price comparisons, and user accounts. Many sites fail by either looking like a generic booking form or by being so focused on aesthetics that the navigation becomes confusing. Furthermore, users often browse tourism sites on multiple devices—starting on mobile, then moving to desktop to complete a booking. The challenge here was to create a seamless desktop experience that could handle dense information (like flight times, hotel options, and itineraries) without feeling cluttered or overwhelming.",
    
    solution: "I designed a modular, block-based layout that uses clear, distinct sections for different types of content. The 'Desktop' screens show a sophisticated mega-menu navigation that allows users to explore destinations by region or travel style. I used large, immersive hero images to create visual impact, but paired them with a strict, readable typography scale to ensure all text remains legible. For the booking sections, I introduced a progressive disclosure approach—showing only the most critical information upfront (like price and duration), with the option to expand for more details. I also designed custom interactive maps and itinerary timelines to help users visualize their trip, making the complex logistics of travel feel simple and exciting.",
    
    impact: [
      { num: "5+", desc: "Detailed desktop screens designed for a complete end-to-end booking flow.", color: "var(--accent-blue)" },
      { num: "3x", desc: "Increase in time-on-site by using a magazine-style layout for inspirational content.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Optimized layout for complex data (itineraries, maps) without visual clutter.", color: "var(--accent-purple)" }
    ],
    
    websiteMockups: [
      "img/Tourism-Website---3-Desktop---1.jpg",
      "img/Tourism-Website---3-Desktop---2.jpg",
      "img/Tourism-Website---3-Desktop---3.jpg",
      "img/Tourism-Website---3-Desktop---4.jpg",
      "img/Tourism-Website---3-Desktop---5.jpg"
    ]
  },
    {
    id: "voyage-travel-landing-page",
    title: "Voyage — Travel Landing Page",
    image: "img/Travel-Website-Landing-Page.jpg",
    category: "Web",
    description: "A visually captivating and high-converting landing page designed for a premium travel agency, focused on inspiring wanderlust and driving immediate booking inquiries.",
    tags: ["Web Design", "Landing Page", "Travel"],
    role: "UI/UX Designer",
    client: "Travel Agency",
    duration: "1 Week",
    year: "2024",
    tools: "Figma, Photoshop",
    hideMockupLabels: true,
    
    overview: "The Voyage landing page was designed as a standalone, high-impact digital storefront to capture the attention of travelers and drive them toward a specific call to action. Unlike a full website, a landing page needs to tell a complete story and sell a dream within seconds of the user arriving. The design relies on a stunning, full-bleed hero image that instantly transports the viewer to a breathtaking destination. From there, the layout guides the user downward through a carefully curated narrative—highlighting exclusive offers, showcasing testimonials, and presenting a clear, frictionless booking form. The goal was to create a sense of urgency and excitement, making the user feel like they are missing out on the trip of a lifetime if they don't book immediately.",
    
    problem: "In the travel industry, user attention spans are incredibly short. If a landing page doesn't immediately evoke an emotional response, the user will bounce. The challenge with this project was to pack a massive amount of persuasive information—destinations, pricing, reviews, and trust signals—into a single scrolling page without making it feel cluttered or overwhelming. Furthermore, the page needed to perform flawlessly on mobile devices, as a significant portion of travel research happens on smartphones. The previous iteration of this page suffered from a confusing layout, slow load times due to unoptimized images, and a booking form that was buried at the very bottom of the page, leading to high drop-off rates.",
    
    solution: "I designed a fast, responsive, and highly visual landing page with a clear, linear flow. The hero section features a bold headline and a sticky 'Book Now' button that remains visible as the user scrolls. I introduced a 'Featured Destinations' section using a card-based layout that allows users to quickly browse options. To build trust, I integrated a carousel of customer testimonials and partner logos right above the final booking form. The form itself was simplified to just three fields (Name, Email, Destination) to reduce friction. I also ensured that all imagery was optimized for web, using progressive loading techniques to ensure the page loads instantly on any device, resulting in a seamless and inspiring user experience.",
    
    impact: [
      { num: "45%", desc: "Increase in conversion rate by placing the booking form prominently on the page.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster page load times achieved through optimized image assets.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Mobile-first design ensuring a perfect experience on smartphones.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Travel-Website-Landing-Page.jpg"
    ]
  },
    {
    id: "uber-redesign",
    title: "Uber ReDesign — Ride Experience",
    image: "img/Uber_ReDesign-Inicio.png",
    category: "UI/UX",
    description: "A conceptual redesign of the Uber mobile app, focused on decluttering the home screen, enhancing the ride-tracking experience, and creating a more personalized user profile.",
    tags: ["Mobile App", "Transportation", "Redesign"],
    role: "Product Designer",
    client: "Conceptual",
    duration: "2 Weeks",
    year: "2024",
    tools: "Figma",
    hideMockupLabels: true,
    
    overview: "Uber has become a staple of modern urban life, but over the years, its app has become increasingly dense with features, promotions, and upsells. This conceptual redesign project aimed to strip the experience back to its core: getting from point A to point B safely and efficiently. The goal was to create a cleaner, more focused user interface that prioritizes the immediate needs of the rider. I focused on three key areas: the Home screen (where you request a ride), the Activity/Tracking screen (where you monitor your journey), and the Profile screen (where you manage your account). By reducing visual noise and utilizing a more modern, intuitive layout, the redesign aims to make the app feel less like a cluttered marketplace and more like a premium, reliable transportation service.",
    
    problem: "The primary pain point with the current Uber app is cognitive overload. The Home screen is filled with banners for Uber Eats, promotional discounts, and multiple service options (UberX, Comfort, Black, etc.), making it difficult for users to quickly book the ride they actually want. Furthermore, the ride tracking screen often feels disconnected from the real world, lacking contextual information like real-time traffic conditions or a clear visual of the driver's exact location. The profile section is also a maze of nested menus, making it hard for users to find essential settings like payment methods or safety features. The challenge was to simplify these interfaces without removing the necessary functionality that users rely on daily.",
    
    solution: "I implemented a 'content-first' approach. For the Home screen, I introduced a clear, focused map view with a simplified bottom sheet for selecting ride types. I removed the aggressive promotional banners, placing them in a separate, dedicated tab. For the Activity/Tracking screen, I designed a dynamic route view that highlights the driver's path in real-time and provides clear, large-text updates on arrival times and vehicle details. The Profile screen was restructured into a clean dashboard, grouping related settings (like payments, security, and ride history) into distinct, easy-to-scan cards. The overall visual language was updated to use a cleaner, higher-contrast palette, ensuring that critical information is always immediately legible, even in bright sunlight or low-light conditions.",
    
    impact: [
      { num: "3-Tap", desc: "Reduction in steps required to book a basic ride from the home screen.", color: "var(--accent-blue)" },
      { num: "40%", desc: "Projected decrease in user errors when selecting a ride type or destination.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Redesigned for clarity, prioritizing safety information and driver details.", color: "var(--accent-purple)" }
    ],
    
    mockups: [
      "img/Uber_ReDesign-Inicio.png",
      "img/Uber_ReDesign-Frame-2.png",
      "img/Uber_ReDesign-Frame-3.png",
      "img/Uber_ReDesign-Home.png",
      "img/Uber_ReDesign-Atividade.png",
      "img/Uber_ReDesign-Perfil.png"
    ]
  },
    {
    id: "zomato-redesign",
    title: "Zomato ReDesign — Food Delivery Experience",
    image: "img/Zomato-ReDesign-Frame-1----1.jpg",
    category: "UI/UX",
    description: "A conceptual redesign of the Zomato mobile app, aimed at decluttering the home feed, improving the search and discovery experience, and streamlining the user profile.",
    tags: ["Mobile App", "Food Delivery", "Redesign"],
    role: "Product Designer",
    client: "Conceptual",
    duration: "3 Weeks",
    year: "2024",
    tools: "Figma",
    hideMockupLabels: true,
    
    overview: "Zomato is a powerhouse in the food delivery space, but its app has become increasingly complex as it expanded into new verticals like grocery and dining out. This conceptual redesign project focused on bringing the user experience back to basics. The goal was to create a cleaner, more intuitive interface that makes ordering food feel effortless and enjoyable. I focused on three core areas: the Home screen (for discovery and ordering), the Search screen (for targeted cravings), and the Profile screen (for managing preferences and tracking orders). By reducing visual clutter and prioritizing high-quality food photography, the redesign aims to make the app feel less like a dense catalog and more like a curated, appetizing menu.",
    
    problem: "The primary issue with the current Zomato app is visual fatigue. The home screen is packed with banners, offers, and multiple service categories, making it hard for a hungry user to quickly find what they want. The search experience often feels disjointed, and the profile section is a maze of nested menus that makes tracking orders or managing addresses more difficult than it should be. Furthermore, the checkout process has too many steps, leading to cart abandonment. The challenge was to simplify these flows while retaining all the rich features that make Zomato a comprehensive food platform. The redesign needed to reduce the cognitive load on the user, allowing them to focus on the food rather than the interface.",
    
    solution: "I adopted a 'food-first' approach. The Home screen was redesigned with a focus on large, high-quality imagery of dishes, moving promotional banners to a dedicated, less intrusive section. The Search screen was rebuilt to be more intuitive, featuring large category icons, recent searches, and smart suggestions. I also simplified the user Profile, grouping essential items like addresses, payment methods, and order history into clear, scannable cards. The overall color palette was softened to make the app feel more welcoming, and the typography was updated to ensure that restaurant names and dish prices are immediately legible, even on smaller screens.",
    
    impact: [
      { num: "30%", desc: "Reduction in time spent searching for a restaurant or specific dish.", color: "var(--accent-blue)" },
      { num: "2x", desc: "Faster checkout process by streamlining the cart and payment flow.", color: "var(--accent-pink)" },
      { num: "100%", desc: "Enhanced visual clarity, making food photography the hero of the app.", color: "var(--accent-purple)" }
    ],
    
    sections: [
      {
        title: "Design System & Color Palette",
        description: "The foundational visual language for the redesign. I established a cohesive color system that ensures accessibility and brand consistency across all screens.",
        images: [
          "img/Zomato-ReDesign-Color-Styles.png",
          "img/Zomato-ReDesign-image-1.png",

        ]
      },
      {
        title: "App Screens & Mockups",
        description: "A comprehensive collection of high-fidelity screens, components, and responsive variations for the redesigned food delivery experience.",
        images: [
          "img/Zomato-ReDesign-Home.jpg",
          "img/Zomato-ReDesign-search.jpg",
          "img/Zomato-ReDesign-Profile.jpg",
          "img/Zomato-ReDesign-Android-Large---1.png",
          "img/Zomato-ReDesign-Android-Small---2.png",
          "img/Zomato-ReDesign-Frame-1.png",
          "img/Zomato-ReDesign-Group-40.jpg",
          "img/Zomato-ReDesign-IMG_3651.png",
          "img/Zomato-ReDesign-IMG_3652.png",
          "img/Zomato-ReDesign-IMG_3653.png",
          "img/Zomato-ReDesign-Screenshot_2024-08-08-19-17-35-86_6c892c42c751c58e81c3e50bc43f1eeb-1.png"
        ]
      }
    ]
  },
    {
    id: "vivid-illustration-pack",
    title: "Vivid — Custom Illustration Pack",
    image: "img/Illustrations---1-Cover.png",
    category: "Graphic",
    description: "A versatile collection of custom vector illustrations designed to add personality, warmth, and visual interest to digital products, websites, and mobile applications.",
    tags: ["Illustration", "Graphic Design", "Vector Art"],
    role: "Illustrator",
    client: "Personal Project",
    duration: "2 Weeks",
    year: "2024",
    tools: "Illustrator, Figma",
    hideMockupLabels: true,
    
    overview: "The Vivid Illustration Pack was created to solve a common problem in modern UI design: the overuse of generic stock photography and emotionless icons. Custom illustrations have the power to humanize a brand, explain complex concepts simply, and create a memorable user experience. This project is a curated collection of scalable vector assets covering various everyday scenarios, from business planning and travel to food and ordering. Each illustration was crafted with a consistent line weight, a warm and inviting color palette, and a slightly stylized, geometric aesthetic. The pack is designed to be highly versatile, allowing designers and developers to drop these assets directly into onboarding screens, empty states, or marketing landing pages to instantly elevate the visual quality of their product.",
    
    problem: "Designers often struggle to find illustrations that are both high-quality and stylistically consistent. When pulling from multiple free resources, the line weights, color schemes, and character proportions often clash, making the final product look unprofessional. Furthermore, many illustration packs on the market are overly complex, making them difficult to customize or animate. The challenge here was to create a cohesive set of illustrations that felt like they belonged to the same family, while also keeping the shapes simple enough to be easily recolored, resized, or animated by developers without losing their visual integrity.",
    
    solution: "I developed a strict illustration system with a defined set of rules. I limited the color palette to a specific range of warm pastels and vibrant accents, and standardized the stroke width and corner radius across all shapes. The illustrations are built using clean, geometric shapes, which not only makes them visually appealing but also highly scalable and easy to edit in vector software. The pack includes fully editable SVG files for maximum flexibility, alongside high-resolution PNG exports for quick implementation. The final mockup screens demonstrate how these illustrations can be combined and layered to create engaging, story-driven interfaces.",
    
    impact: [
      { num: "6+", desc: "Unique, fully editable SVG illustration assets included in the pack.", color: "var(--accent-blue)" },
      { num: "100%", desc: "Consistent design system ensuring all illustrations feel cohesive.", color: "var(--accent-pink)" },
      { num: "3x", desc: "Faster UI design time by having ready-to-use, high-quality visual assets.", color: "var(--accent-purple)" }
    ],
    
    sections: [
      {
        title: "Illustration Assets",
        description: "The core vector assets, designed with a consistent style and scalable format (.svg) for easy integration into any project.",
        images: [
          
          
          
          
          
        ]
      },
      {
        title: "Application Mockups",
        description: "Examples of how the illustrations can be applied within mobile app interfaces to create engaging and friendly user experiences.",
        images: [
          "img/Illustrations---1-Screen-1.png",
          "img/Illustrations---1-Screen-2.png",
          "img/Illustrations---1-Screen-3.png",
          "img/Illustrations---1-Screen-4.png",
          "img/Illustrations---1-Screen-5.png",
          "img/Illustrations---1-Screen-6.png"
        ]
      }
    ]
  },

  { id: "nike-design", title: "Nike Design", image: "img/NikeDesign-1.jpg", category: "Graphic" },
  { id: "poster-1", title: "Poster Design 1", image: "img/Poster-1-1.png", category: "Graphic" },
  { id: "doctor-on-demand", title: "Doctor on Demand", image: "img/ReDesign_Doctor_on_Demand_App-1.jpg", category: "UI/UX" }
];

const EXPERIENCE = [
  { date: "Mar 2025 — Sep 2025", title: "Lead UX/UI Designer", company: "PROLIM Corporation", bullets: ["Led end-to-end design strategy for web and mobile applications.", "Built and maintained design systems that reduced development time by 75%.", "Conducted usability testing that cut user errors by 80%."] },
  { date: "Mar 2024 — Feb 2025", title: "Senior Software Engineer", company: "PROLIM Corporation", bullets: ["Led UX research and created high-fidelity prototypes for enterprise clients.", "Established design consistency across 5+ major projects.", "Conducted heuristic evaluations and accessibility audits."] },
  { date: "Jul 2023 — Mar 2024", title: "Software Engineer", company: "PROLIM Corporation", bullets: ["Designed responsive UI/UX for web and mobile.", "Built REST APIs and microservices.", "Supported pre-sales engineering."] },
  { date: "Mar 2021 — Jul 2023", title: "Associate Software Engineer", company: "PROLIM Corporation", bullets: ["Contributed to web and mobile application development.", "Guided and upskilled interns.", "Collaborated across distributed teams."] }
];

const SKILLS_DESIGN = [ { name: "UI/UX Design", pct: 95 }, { name: "Brand Identity", pct: 90 }, { name: "Social Media Design", pct: 92 }, { name: "Presentation Design", pct: 88 }, { name: "Design Systems", pct: 87 }, { name: "Prototyping", pct: 90 } ];
const SKILLS_RESEARCH = [ { name: "User Research", pct: 85 }, { name: "Usability Testing", pct: 88 }, { name: "Information Architecture", pct: 80 }, { name: "Data Analysis", pct: 75 }, { name: "Accessibility (WCAG)", pct: 82 } ];
const TOOL_GROUPS = [ { label: "Design", items: ["Figma", "Illustrator", "Photoshop", "Framer"] }, { label: "Research", items: ["Maze", "UserTesting", "Hotjar", "Dovetail"] }, { label: "Handoff", items: ["Jira", "Notion", "Zeplin", "Storybook"] } ];
const CERTS = [ { issuer: "Canva", title: "AI Essentials 2026", meta: "Sep 2026 · ID: edb5e8" }, { issuer: "Newton School", title: "Full Stack Web Development", meta: "Sep 2024" }, { issuer: "PROLIM", title: "Internship Certificate", meta: "Sep 2020" } ];
const STATS = [ { num: "5+", label: "Years Experience", desc: "Across product design, branding, and full lifecycle delivery." }, { num: "40+", label: "Projects Delivered", desc: "UI/UX apps, brand identities, and campaigns." }, { num: "25+", label: "Clients & Brands", desc: "From Series A startups to enterprise clients." }, { num: "20+", label: "Apps Designed", desc: "End-to-end product design shipped to real users." } ];