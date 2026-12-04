export const STACK_WORKS = [
  {
    id: 'framer',
    name: 'Framer',
    role: 'web design & interactions',
    icon: './assets/framer.png',
    fallbackIcon: 'https://framerusercontent.com/images/QAtzzP7NvyjnEy2SMOGhzaj8u0.png',
    accentColor: '#0099ff',
    items: []
  },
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
    items: []
  },
  {
    id: 'html',
    name: 'HTML',
    role: 'web structure & semantics',
    icon: './assets/html.svg',
    accentColor: '#e34f26',
    items: []
  }
];
