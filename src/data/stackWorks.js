export const STACK_WORKS = [
  {
    id: 'figma',
    name: 'Figma',
    role: 'product design & prototyping',
    icon: './assets/figma.png',
    fallbackIcon: 'https://framerusercontent.com/images/nLogQeUaBhk64fJVUBj5LsliOg.png',
    accentColor: '#a259ff',
    items: [
      {
        id: 'student-portal-frames',
        type: 'folder',
        title: 'College Student Portal',
        subtitle: 'Mobile App UI Frames',
        description:
          'Complete dark-mode campus portal flow crafted in Figma, covering onboarding, SSO login, live class tracking, timetables, assignment submission, UPI fee checkout, and student profile.',
        tag: 'UI Frames',
        coverFrames: [
          './assets/stack/figma/student-portal/01_onboarding.png',
          './assets/stack/figma/student-portal/03_home_dashboard.png',
          './assets/stack/figma/student-portal/07_fee_payment.png'
        ],
        frames: [
          {
            src: './assets/stack/figma/student-portal/01_onboarding.png',
            title: '01 · Onboarding Splash',
            description:
              'Introduces the campus portal with high-contrast dark green lighting and a quick skip-or-continue pathway.'
          },
          {
            src: './assets/stack/figma/student-portal/02_create_account.png',
            title: '02 · Create Account & SSO',
            description:
              'Streamlines student registration using one-tap Google and Apple SSO alongside institutional email sign-up.'
          },
          {
            src: './assets/stack/figma/student-portal/03_home_dashboard.png',
            title: '03 · Home Dashboard',
            description:
              'Displays live ongoing class status, quick action shortcuts, an 86% attendance ring with 75% warnings, and fee due alerts.'
          },
          {
            src: './assets/stack/figma/student-portal/04_timetables.png',
            title: '04 · Daily Timetable',
            description:
              'Organizes daily lectures, lab practicals, room numbers, faculty names, and lunch breaks in an interactive day-by-day view.'
          },
          {
            src: './assets/stack/figma/student-portal/05_submit_assignment.png',
            title: '05 · Submit Assignment',
            description:
              'Enables students to review assignment instructions, attach PDF submissions, and add optional notes for instructors.'
          },
          {
            src: './assets/stack/figma/student-portal/06_assignment_success.png',
            title: '06 · Assignment Submitted',
            description:
              'Confirms successful assignment submission with a clear file summary modal and quick return navigation.'
          },
          {
            src: './assets/stack/figma/student-portal/07_fee_payment.png',
            title: '07 · Fee Payment Checkout',
            description:
              'Breaks down semester tuition, exam, and library charges with seamless UPI, card, and net-banking payment selection.'
          },
          {
            src: './assets/stack/figma/student-portal/08_payment_success.png',
            title: '08 · Payment Confirmation',
            description:
              'Provides instant transaction verification for paid semester fees with one-tap access to the payment receipt.'
          },
          {
            src: './assets/stack/figma/student-portal/09_profile.png',
            title: '09 · Student Profile',
            description:
              'Centralizes student register details, department records, contact info, notification toggles, and security settings.'
          }
        ]
      },
      {
        id: 'roha-music-frames',
        type: 'folder',
        title: 'Roha — Music Streaming App',
        subtitle: 'Mobile App UI Frames',
        description:
          'Modern dark-mode music streaming experience crafted in Figma featuring gradient onboarding, personalized discovery feed, mood-based exploration, unified search, listening analytics library, and listen-together settings.',
        tag: 'UI Frames',
        coverFrames: [
          './assets/stack/figma/roha/01_onboarding.jpg',
          './assets/stack/figma/roha/02_home_feed.jpg',
          './assets/stack/figma/roha/03_explore_moods.jpg'
        ],
        frames: [
          {
            src: './assets/stack/figma/roha/01_onboarding.jpg',
            title: '01 · Onboarding Welcome',
            description:
              'Vibrant gradient welcome screen introducing Roha and capturing the listener display name for collaborative Listen Together sessions.'
          },
          {
            src: './assets/stack/figma/roha/02_home_feed.jpg',
            title: '02 · Home Music Feed',
            description:
              'Showcases curated Top Picks, latest albums & singles, mood discovery cards, and a floating glassmorphic mini-player bar.'
          },
          {
            src: './assets/stack/figma/roha/03_explore_moods.jpg',
            title: '03 · Explore & Moods',
            description:
              'Color-coded mood and genre grid helping listeners quickly jump into Chill, Focus, Gaming, Workout, Party, or Romance mixes.'
          },
          {
            src: './assets/stack/figma/roha/04_search.png',
            title: '04 · Unified Search',
            description:
              'Clean search interface with segmented YouTube, Library, and Addons source tabs alongside quick-clear recent search history.'
          },
          {
            src: './assets/stack/figma/roha/05_library.jpg',
            title: '05 · Library & Listening Stats',
            description:
              'Displays personal listening time cards, offline downloads, local tracks, Spotify playlist import, liked songs, and favorite artists.'
          },
          {
            src: './assets/stack/figma/roha/06_settings.png',
            title: '06 · Settings & Listen Together',
            description:
              'Minimalist dark settings screen featuring instant search, @Predeesh account integration, and real-time Listen Together session sharing.'
          }
        ]
      },
      {
        id: 'instagen-frames',
        type: 'folder',
        title: 'InstaGen — Social Media App',
        subtitle: 'Mobile App UI Frames',
        description:
          'Next-generation Gen Z social platform UI designed in Figma featuring clean branding splash, streamlined authentication, direct messaging, expressive creator profiles, and deep privacy controls.',
        tag: 'UI Frames',
        coverFrames: [
          './assets/stack/figma/instagen/01_splash.png',
          './assets/stack/figma/instagen/04_profile.jpg',
          './assets/stack/figma/instagen/05_settings.jpg'
        ],
        frames: [
          {
            src: './assets/stack/figma/instagen/01_splash.png',
            title: '01 · Brand Splash Screen',
            description:
              'Minimalist launch screen spotlighting the bold iG monogram and From InstaGen signature identity.'
          },
          {
            src: './assets/stack/figma/instagen/02_login.png',
            title: '02 · Login & Account Access',
            description:
              'Clean pill-shaped email and password fields with inline recovery pill and instant account creation.'
          },
          {
            src: './assets/stack/figma/instagen/03_messages.jpg',
            title: '03 · Direct Messages Inbox',
            description:
              'Dark-mode messaging thread list featuring gradient contact avatars, unread indicators, search, and quick edit actions.'
          },
          {
            src: './assets/stack/figma/instagen/04_profile.jpg',
            title: '04 · Creator Profile Showcase',
            description:
              'High-impact profile card combining full-bleed creator portrait, follower metrics, designer bio, and media grid tabs.'
          },
          {
            src: './assets/stack/figma/instagen/05_settings.jpg',
            title: '05 · Settings & Customization',
            description:
              'Organized settings hierarchy covering Account Center, Close Friends, privacy tools, tablet layout, and UI theme controls.'
          }
        ]
      }
    ]
  },
  {
    id: 'canva',
    name: 'Canva',
    role: 'visual design & branding',
    icon: './assets/canva.svg',
    accentColor: '#00c4cc',
    items: [
      {
        id: 'atti-cafe-pdf',
        type: 'pdf',
        title: 'Atti Cafe — Promotional Voucher & Menu Flyer',
        tag: '2-Page PDF',
        pdfUrl: './assets/stack/canva/pdfs/atti_cafe.pdf',
        cover: './assets/stack/canva/pdfs/atti_cafe_page1.png',
        pages: [
          './assets/stack/canva/pdfs/atti_cafe_page1.png',
          './assets/stack/canva/pdfs/atti_cafe_page2.png'
        ],
        description:
          'Two-sided cafe promotional flyer and student coupon card designed for Atti Cafe with bold food visuals, combo offers, and an Instagram QR code.'
      },
      {
        id: 'conference-invitation-pdf',
        type: 'pdf',
        title: 'ICCICT 2K26 — International Conference Invitation',
        tag: '2-Page PDF',
        pdfUrl: './assets/stack/canva/pdfs/conference_invitation.pdf',
        cover: './assets/stack/canva/pdfs/conference_invitation_page1.png',
        pages: [
          './assets/stack/canva/pdfs/conference_invitation_page1.png',
          './assets/stack/canva/pdfs/conference_invitation_page2.png'
        ],
        description:
          'Two-page conference invitation for the 3rd International Conference (ICCICT 2K26) detailing the programme schedule, dignitaries, and keynote speakers.'
      },
      {
        id: 'canva-world-programming-day',
        type: 'design',
        src: './assets/stack/canva/01_world_programming_day.jpg',
        title: 'World Programming Day — Poster Making',
        tag: 'Event Poster',
        description:
          'Event announcement poster for the AI&ML Department celebrating World Programming Day with a cyberpunk sketch artwork and submission QR code.'
      },
      {
        id: 'canva-griha-pravesh',
        type: 'design',
        src: './assets/stack/canva/02_griha_pravesh_invitation.jpg',
        title: 'Griha Pravesh Ceremony Invitation',
        tag: 'Invitation',
        description:
          'Traditional floral housewarming invitation pairing warm gold calligraphy, hanging brass diyas, and a custom character illustration.'
      },
      {
        id: 'canva-astral-glow-logo',
        type: 'design',
        src: './assets/stack/canva/03_astral_glow_logo.jpg',
        title: 'Astral Glow — Brand Wordmark',
        tag: 'Brand Logo',
        description:
          'Minimalist split-contrast typographic logo for Astral Glow combining bold black-and-white editorial framing.'
      },
      {
        id: 'canva-aiml-mou',
        type: 'design',
        src: './assets/stack/canva/04_aiml_elysium_mou.jpg',
        title: 'AI&ML × Elysium Technologies MoU Post',
        tag: 'Social Post',
        description:
          'Official department post announcing the Memorandum of Understanding signed with Elysium Technologies for internship and placement training.'
      },
      {
        id: 'canva-ngp-admission-2025',
        type: 'design',
        src: './assets/stack/canva/05_ngp_admission_2025.jpg',
        title: 'Dr. N.G.P. College Admission 2025 Flyer',
        tag: 'Admission Flyer',
        description:
          'Geometric teal-and-gold admissions promotional flyer showcasing hexagonal campus photography, key dates, and enrollment contacts.'
      },
      {
        id: 'canva-histara-logo',
        type: 'design',
        src: './assets/stack/canva/06_histara_logo.png',
        title: 'Histara Tour & Travel — Logo Design',
        tag: 'Brand Logo',
        description:
          'Monochrome travel brand identity combining a minimalist backpacker illustration with clean boxed display typography.'
      },
      {
        id: 'canva-crezia-2025',
        type: 'design',
        src: './assets/stack/canva/07_crezia_2025_banner.jpg',
        title: 'CREZIA 2025 — State Level Hackathon Banner',
        tag: 'Event Banner',
        description:
          'Warm illustrated promotional banner for CREZIA 2025 State Level Hackathon highlighting cash prizes and innovation themes.'
      },
      {
        id: 'canva-crezia-2026-tracks',
        type: 'design',
        src: './assets/stack/canva/08_crezia_2026_hcl_guvi.jpg',
        title: 'CREZIA 2026 (HCL | GUVI) — Tracks Poster',
        tag: 'Hackathon Poster',
        description:
          'Structured aqua-and-violet hackathon guidelines flyer in association with HCL and GUVI listing focus tracks, rules, and registration QR.'
      },
      {
        id: 'canva-crezia-2026-cover',
        type: 'design',
        src: './assets/stack/canva/09_crezia_2026_cover.jpg',
        title: 'CREZIA 2026 — Official Cover Graphic',
        tag: 'Event Cover',
        description:
          'Deep teal title banner for the CREZIA 2026 State Level Hackathon organized by the Faculty of Computer Science with HCL | GUVI.'
      },
      {
        id: 'canva-kgs-achievement',
        type: 'design',
        src: './assets/stack/canva/10_kgs_ca_achievement.jpg',
        title: 'KGS School — CA Foundation Congratulatory Poster',
        tag: 'Achievement Poster',
        description:
          'Celebratory gold-themed school recognition poster honoring a student for clearing the CA Foundation Examination.'
      },
      {
        id: 'canva-wedding-invitation',
        type: 'design',
        src: './assets/stack/canva/11_wedding_invitation.jpg',
        title: 'Traditional Indian Wedding Invitation',
        tag: 'Wedding Card',
        description:
          'Ornate temple-arch wedding invitation card featuring floral side borders, classic gold typography, ceremony timings, and a venue QR section.'
      },
      {
        id: 'canva-sdc-congrats',
        type: 'design',
        src: './assets/stack/canva/12_sdc_congratulations.jpg',
        title: 'Student Development Council — Felicitation Post',
        tag: 'Social Post',
        description:
          'Textured dark fabric announcement graphic congratulating AI&ML students elected to the Student Development Council.'
      },
      {
        id: 'canva-iccict-2k27',
        type: 'design',
        src: './assets/stack/canva/13_iccict_2k27_brochure.jpg',
        title: 'ICCICT 2K27 — 4th International Conference Brochure',
        tag: 'Conference Brochure',
        description:
          'Information-dense academic conference brochure presenting patrons, committee members, 30+ research tracks, and registration fee tiers.'
      },
      {
        id: 'canva-visiting-faculty',
        type: 'design',
        src: './assets/stack/canva/14_visiting_faculty_lecture.jpg',
        title: 'Visiting Faculty Lecture — AI Code Development',
        tag: 'Event Recap',
        description:
          'Organic blob photo-collage recap poster documenting an expert session on AI Driven Code Development by a Bosch AI Architect.'
      },
      {
        id: 'canva-ideathon-2025',
        type: 'design',
        src: './assets/stack/canva/15_ideathon_2025_poster.jpg',
        title: 'IDEATHON 2025 — Intra Departmental Poster',
        tag: 'Event Poster',
        description:
          'High-energy dark concert-backdrop poster for Ideathon 2025 featuring bold brush lettering, a 3D robot mascot, and team event details.'
      },
      {
        id: 'canva-wall-frame-collage',
        type: 'design',
        src: './assets/stack/canva/16_wall_frame_collage.jpg',
        title: 'Aesthetic Wall Poster Frame Collage',
        tag: 'Poster Grid',
        description:
          'Curated gallery-wall mockup featuring custom graphic art prints, motivational typography, character posters, and a minimalist music wave frame.'
      },
      {
        id: 'canva-skyx-mou',
        type: 'design',
        src: './assets/stack/canva/17_skyx_aerospace_mou.jpg',
        title: 'AI&ML × SKYX Aerospace MoU Post',
        tag: 'Social Post',
        description:
          'Institutional announcement graphic highlighting the Memorandum of Understanding signed between the AI&ML Department and SKYX Aerospace Pvt Ltd.'
      },
      {
        id: 'canva-welcome-freshers',
        type: 'design',
        src: './assets/stack/canva/18_welcome_freshers_2025.jpg',
        title: 'Welcome Freshers 2025 — AI&ML Banner',
        tag: 'Event Banner',
        description:
          'Vibrant yellow halftone welcome banner for first-year AI&ML freshers featuring a 3D robot mascot and bold display typography.'
      },
      {
        id: 'canva-iccict-workshop',
        type: 'design',
        src: './assets/stack/canva/19_iccict_preconference_workshop.jpg',
        title: 'ICCICT 2K26 — Pre-Conference Workshop Flyer',
        tag: 'Workshop Flyer',
        description:
          'International pre-conference workshop poster in collaboration with Curtin University Malaysia highlighting cybersecurity and AI sessions.'
      },
      {
        id: 'canva-prompt-battle-arena',
        type: 'design',
        src: './assets/stack/canva/20_prompt_battle_arena.jpg',
        title: 'Prompt Battle Arena — UI/UX AI Contest',
        tag: 'Event Poster',
        description:
          'Futuristic dark neon event poster for World Programmer’s Day inviting students to build responsive AI-assisted UI/UX websites across four themes.'
      },
      {
        id: 'canva-poopunitha-invitation',
        type: 'design',
        src: './assets/stack/canva/21_poopunitha_invitation.jpg',
        title: 'Floral Ceremony Invitation Card',
        tag: 'Invitation',
        description:
          'Soft blush-toned bilingual Tamil-and-English celebration card framed with watercolor poppy florals, serif typography, and a venue QR placeholder.'
      },
      {
        id: 'canva-genai-llms-workshop',
        type: 'design',
        src: './assets/stack/canva/22_genai_llms_workshop.jpg',
        title: 'Generative AI & LLMs Workshop Recap',
        tag: 'Event Recap',
        description:
          'Deep indigo curved-wave poster documenting a hands-on Generative AI and LLM workshop led by a Mindgraph Technologies Data & AI Engineer.'
      }
    ]
  },
  {
    id: 'html',
    name: 'HTML',
    role: 'web structure & semantics',
    icon: './assets/html.svg',
    accentColor: '#e34f26',
    items: [
      {
        id: 'html-astralglow-login',
        type: 'design',
        src: './assets/astralglow_2.png',
        title: 'AstralGlow.in — Login & About Landing',
        tag: 'Live Website',
        liveUrl: 'https://predeesh16.github.io/AstralGlow.in/index.html',
        description:
          'Cosmic dark-themed landing and authentication portal featuring email login, account creation, About Us overview, and social contact links.'
      },
      {
        id: 'html-astralglow-collections',
        type: 'design',
        src: './assets/astralglow_1.png',
        title: 'AstralGlow.in — Quote Collections & Search',
        tag: 'Live Website',
        liveUrl: 'https://predeesh16.github.io/AstralGlow.in/index.html',
        description:
          'Interactive category hub with cosmic search allowing users to browse 24 curated quote topics including Mindfulness, Stoic, Love, and Motivation.'
      },
      {
        id: 'html-astralglow-faith',
        type: 'design',
        src: './assets/astralglow_3.png',
        title: 'AstralGlow.in — Faith Quotes Feed',
        tag: 'Live Website',
        liveUrl: 'https://predeesh16.github.io/AstralGlow.in/index.html',
        description:
          'Responsive multi-column inspirational quote grid built with semantic HTML and CSS featuring one-click copy buttons over a starry backdrop.'
      }
    ]
  },
  {
    id: 'framer',
    name: 'Framer',
    role: 'web design & interactions',
    icon: './assets/framer.png',
    fallbackIcon: 'https://framerusercontent.com/images/QAtzzP7NvyjnEy2SMOGhzaj8u0.png',
    accentColor: '#0099ff',
    items: []
  }
];
