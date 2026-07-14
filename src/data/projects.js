export const profileLinks = [
  {
    label: "GitHub",
    href: "https://github.com/dsangule",
  },
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/in/dsangule",
  },
  {
    label: "itch.io",
    href: "https://dsangule.itch.io",
  },
];

export const heroTerminalLines = [
  "open projects",
  "load pixnity respiratory viduo robowars",
  { text: "source, demos, and notes ready", output: true },
];

export const aboutTerminalLines = [
  "read signal",
  "extract features",
  "train model",
  "wrap in usable interface",
  { text: "ship inspectable software", output: true },
];

export const skillTerminalLines = [
  "python opencv flask nextjs",
  "xgboost lightgbm hpss wavelets",
  "firebase meilisearch cloudinary",
  { text: "stack grouped by shipped projects", output: true },
];

export const contactTerminalLines = [
  "open linkedin --contact",
  "open github --projects",
  { text: "public links ready", output: true },
];

export const experiences = [
  {
    title: "Software Development Intern",
    org: "Xcentro",
    meta: "Jan 2026 – May 2026",
    detail:
      "Built a PO-invoice matching system with human-in-the-loop review using deterministic Python extraction and selective Gemini LLM calls, reducing LLM API spend by roughly 60%. Designed Go microservice orchestration with containerized Python OCR workers, Redis queues, distributed locks, retries, and dead-letter handling for production reliability. Implemented description-based SKU matching for many-to-many invoice reconciliation and shipped an interactive React/Tailwind review dashboard with Amazon S3 document ingestion.",
  },
  {
    title: "AI / ML Intern",
    org: "MPOnline Limited",
    meta: "Jun 2025 – Jul 2025",
    detail:
      "Developed an AI-based tourism guide using Python and ReactJS, including AI-driven digital assistance flows. Implemented text-to-speech with generative voice modulation for dynamic, realistic responses.",
  },
  {
    title: "Full Stack Web Development Intern",
    org: "AlignTogether Solutions",
    meta: "Jun 2023 – Aug 2023",
    detail:
      "Built a referral system using AdonisJS and MySQL, including optimized backend query performance. Delivered responsive Next.js pages with Chakra UI and Ant Design, and improved eCommerce authentication UX through reusable login components.",
  },
];

export const education = [
  {
    title: "Bachelor of Technology in Electronics and Communication Engineering",
    org: "Jawaharlal Nehru University",
    meta: "2022 – 2026",
    detail:
      "Completed alongside internships and academic work; focused on applied systems, ML, and interactive engineering.",
  },
  {
    title: "Research — Respiratory Signal Detection",
    org: "Presented at ISoE-2025",
    meta: "Presented in 2025",
    detail:
      "HPSS-based audio classification using 237 engineered features, XGBoost/LightGBM, SMOTE balancing, and Bayesian optimization. Reached 92.35% accuracy.",
  },
];

export const certifications = [
  {
    title:
      "Python: Coding Guidelines, Tools, Tests and Packages (PEP8, Black, Static Typing with MyPy, Unit Testing, CI/CD with GitHub Actions)",
    year: "2024",
    link: "https://www.udemy.com/certificate/UC-ee4b318c-af8d-4b28-aebd-92b28b2d2683/",
  },
  {
    title: "Taking Python to Production",
    year: "2025",
    link: "https://www.udemy.com/certificate/UC-d98b5cdc-a63e-40c8-b730-3ecf56cde40b/",
  },
  {
    title: "Data Science Course: Complete Data Science Bootcamp",
    year: "2025",
    link: "https://www.udemy.com/certificate/UC-df039998-eefc-4f50-865a-de166fb1c9f2/",
  },
  {
    title: "Mastering Data Structures and Algorithms using C and C++",
    year: "2024",
    link: "https://www.udemy.com/certificate/UC-717cd9ea-9ef3-413f-8c68-377fa09a6d9e/",
  },
  {
    title: "Next.js and React: The Complete Guide",
    year: "2023",
    link: "https://www.udemy.com/certificate/UC-1480b247-666c-4199-ba71-c60c3ead0463/",
  },
  {
    title: "Front-End Web Developer Bootcamp",
    year: "2023",
    link: "https://www.udemy.com/certificate/UC-7bb3798f-38d6-4d70-ac4a-91fee9a0fd6a/",
  },
  {
    title: "Beginning C++ Programming",
    year: "2022",
    link: "https://www.udemy.com/certificate/UC-81dad571-cac1-4627-a824-93c8bc6b763f/",
  },
];

export const projectCategories = ["Featured", "All", "Applied ML", "Computer Vision", "Research", "Product", "Systems", "Games", "Tools"];

export const projects = [
  {
    slug: "pixnity",
    title: "PixNity",
    category: "Computer Vision",
    lab: "vision",
    shortCode: "PX",
    accent: "#7dd3fc",
    featured: true,
    year: "2025",
    status: "Built",
    role: "Desktop application engineer",
    summary:
      "A desktop image-processing workbench built with PyQt6 and OpenCV for loading, navigating, filtering, edge-detecting, converting, and saving images.",
    description:
      "PixNity turns computer-vision operations into a usable desktop editing loop. The app handles image loading, viewport navigation, blur, sharpening, edge detection, black-and-white conversion, and processed-image export through a PyQt6 interface backed by OpenCV transformations.",
    image: "/projects/pixnity.png",
    stack: ["Python", "PyQt6", "OpenCV", "NumPy"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/PixNity",
        type: "github",
      },
    ],
    highlights: [
      "Built the end-to-end editor flow from file input to processed output export.",
      "Mapped OpenCV filters and edge operations into direct UI actions instead of one-off scripts.",
      "Structured the app so future editor features like undo/redo, brush tools, OCR, and denoising can be layered in.",
    ],
    terminalLines: [
      "pixnity.open_image(file)",
      "apply_filter('blur | sharpen | bw')",
      "edges = cv2.Canny(active_layer)",
      { text: "processed image exported", output: true },
    ],
    terminalLoopLines: [
      "preview sharpened pixels live",
      "edge map stays inspectable",
      "filters move through one canvas",
      "export keeps the edited frame",
    ],
  },
  {
    slug: "void-bot",
    title: "Void Bot",
    category: "Applied ML",
    lab: "rag",
    shortCode: "VB",
    accent: "#a3e635",
    featured: false,
    year: "2025",
    status: "Research-to-product prototype",
    role: "AI automation engineer",
    summary:
      "Multimodal RAG Telegram assistant combining modular ingestion, vector search, and image generation workflows.",
    description:
      "Built with an event-driven Telegram bot stack using n8n workflows, Telegram Bot API, Google Drive, Gemini, and Pinecone. The architecture separates ingestion, vector storage, retrieval, and chat/image-generation stages so that retrieval grounding and response composition can evolve independently.",
    image: "",
    stack: ["Python", "n8n", "Telegram Bot API", "Gemini", "Pinecone", "Vector Search", "Google Drive"],
    links: [],
    highlights: [
      "Implemented multimodal RAG flow with chunking and retrieval using Gemini embeddings and Pinecone vector search.",
      "Built modular workflow boundaries between data ingestion, retrieval, chat synthesis, and media generation.",
      "Designed a domain-aware context pipeline so responses are grounded and topic-specific.",
    ],
    terminalLines: [
      "ingest.documents('/workspace')",
      "embed = gemini.get_embeddings(chunks)",
      "ctx = pinecone.similarity_search(query)",
      "reply = rag.compose(ctx, user_prompt)",
      { text: "telegram query resolved", output: true },
    ],
    terminalLoopLines: [
      "telegram events enter the workflow",
      "embeddings index semantic chunks",
      "pinecone returns ranked context",
      "response is grounded and concise",
    ],
  },
  {
    slug: "respiratory-signal-detection",
    title: "Respiratory Signal Detection",
    category: "Applied ML",
    lab: "signal",
    shortCode: "RS",
    accent: "#d8f3dc",
    featured: true,
    year: "2025",
    status: "Presented abstract",
    role: "ML research engineer",
    summary:
      "A respiratory-audio classification system using HPSS decomposition, 237 engineered features, SMOTE balancing, and Bayesian-optimized gradient boosting.",
    description:
      "This research project applies signal processing and machine learning to respiratory audio classification. The pipeline normalizes audio, separates original, harmonic, and percussive representations with HPSS, extracts statistical, spectral, temporal, cepstral, chroma, and wavelet features, then trains tuned gradient-boosting classifiers with class-balancing support.",
    image: "",
    stack: ["Python", "HPSS", "XGBoost", "LightGBM", "SMOTE", "Wavelets"],
    links: [],
    highlights: [
      "Designed the signal flow around original, harmonic, and percussive branches before feature extraction.",
      "Compared compact 27-feature, 76-feature, and expanded 237-feature dataset variants.",
      "Included MFCC, GTCC, deltas, chroma, spectral statistics, temporal energy, and discrete/continuous wavelet descriptors.",
      "Used SMOTE-style balancing and Bayesian hyperparameter tuning around XGBoost and LightGBM.",
    ],
    terminalLines: [
      "resp.load_audio(batch)",
      "split = original + harmonic + percussive",
      "extract 237 signal features",
      "tune boosters with bayes_search",
      { text: "respiratory classes scored", output: true },
    ],
    terminalLoopLines: [
      "harmonic branch isolates tone",
      "percussive branch keeps bursts",
      "wavelet stats widen the signal view",
      "boosted classifiers compare cleanly",
    ],
  },
  {
    slug: "first-responders-alliance",
    title: "First Responders Alliance",
    category: "Product",
    lab: "map",
    shortCode: "FR",
    accent: "#fbbf24",
    featured: false,
    year: "2024",
    status: "Hackathon prototype",
    role: "Full-stack web developer",
    summary:
      "A hackathon prototype for emergency coordination that surfaces nearby hospitals and healthcare context through location-aware workflows.",
    description:
      "First Responders Alliance translates an urgent real-world workflow into a focused web app. It combines geolocation, map-based context, Firebase-backed state, and a Next.js interface so emergency information can be captured and nearby response options can be understood quickly.",
    image: "/projects/void-hack-genesis.png",
    stack: ["Next.js", "React", "Firebase", "Geoapify", "OpenStreetMap", "Vercel"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/void-hack-genesis",
        type: "github",
      },
      {
        label: "Live demo",
        href: "https://void-hack-genesis.vercel.app",
        type: "web",
      },
    ],
    highlights: [
      "Built a working product flow inside a time-boxed hackathon.",
      "Used Geoapify and OpenStreetMap to make location context visible inside the interface.",
      "Connected frontend state and Firebase data around an emergency-response use case.",
    ],
    terminalLines: [
      "incident = capture_location()",
      "map.nearby('response resources')",
      "firebase.sync(emergency_state)",
      { text: "nearest help context visible", output: true },
    ],
    terminalLoopLines: [
      "location turns into response context",
      "map pins keep urgency visible",
      "firebase holds live incident state",
      "nearby resources stay scannable",
    ],
  },
  {
    slug: "robowars",
    title: "RoboWars",
    category: "Games",
    lab: "arena",
    shortCode: "RW",
    accent: "#fb7185",
    featured: false,
    year: "2024",
    status: "Playable",
    role: "Unity multiplayer developer",
    summary:
      "A Unity multiplayer FPS prototype with Photon networking, arena movement, jump/sprint mechanics, weapons, and a playable itch.io build.",
    description:
      "RoboWars demonstrates real-time multiplayer game development through a playable first-person arena loop. The project brings together Photon networking, player movement, jump and sprint mechanics, weapon setup, arena objects, and a public build, with a clear tuning backlog for movement feel, sprint limits, grenade behavior, speed, and collisions.",
    image: "/projects/robo-wars.png",
    stack: ["Unity", "C#", "Photon PUN", "Game Design"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/RoboWars",
        type: "github",
      },
      {
        label: "Play",
        href: "https://dsangule.itch.io/robowars",
        type: "itch",
      },
    ],
    highlights: [
      "Built a networked FPS loop with Unity and Photon PUN.",
      "Implemented arena movement, jumping, sprinting, object interaction, and weapon setup.",
      "Published a playable build on itch.io.",
      "Tracked gameplay tuning needs around sprint limits, grenade behavior, speed, collision feel, and blast layering.",
    ],
    terminalLines: [
      "room = photon.join_or_create()",
      "spawn robot_player(arena)",
      "sync movement + weapon state",
      { text: "multiplayer match playable", output: true },
    ],
    terminalLoopLines: [
      "arena motion stays networked",
      "weapon state follows each player",
      "sprint tuning changes match feel",
      "itch build proves the loop",
    ],
  },
  {
    slug: "viduo",
    title: "ViDuo",
    category: "Product",
    lab: "media",
    shortCode: "VD",
    accent: "#c084fc",
    featured: true,
    year: "2025",
    status: "In progress",
    role: "Product and full-stack developer",
    summary:
      "A video-sharing product with upload, playback, metadata search, recommendations, responsive Next.js screens, and a Flask recommendation API plan.",
    description:
      "ViDuo explores the product shape of a video platform: upload, discovery, playback, search, and recommendations. The architecture pairs a Next.js/Tailwind frontend with Cloudinary video storage, Meilisearch metadata indexing, and a Python/Flask recommendation service path so the product and model layers stay separate.",
    image: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Flask", "Cloudinary", "Meilisearch"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/ViDuo",
        type: "github",
      },
      {
        label: "Live demo",
        href: "https://viduo.vercel.app",
        type: "web",
      },
    ],
    highlights: [
      "Designed the surface around home, upload, recommendation, navigation, and video-card flows.",
      "Planned media delivery through Cloudinary and metadata retrieval through Meilisearch.",
      "Separated the Next.js product layer from Flask-served recommendation logic.",
    ],
    terminalLines: [
      "video.upload(to: cloudinary)",
      "metadata.index(with: meilisearch)",
      "recommendations.request(user_vector)",
      { text: "watch feed assembled", output: true },
    ],
    terminalLoopLines: [
      "uploads become playable media",
      "metadata drives discovery",
      "search keeps the catalog fast",
      "recommendations shape the feed",
    ],
  },
  {
    slug: "noteker",
    title: "Noteker",
    category: "Product",
    lab: "notes",
    shortCode: "NK",
    accent: "#38bdf8",
    featured: false,
    year: "2025",
    status: "Cross-platform app",
    role: "Product prototype builder",
    summary:
      "A note-taking product prototype around local-first writing, Markdown and LaTeX support, optional Drive sync, search, and habit-style engagement.",
    description:
      "Noteker explores what a personal knowledge app needs beyond a plain text editor: local-first storage, optional Google Drive backup, Markdown rendering, LaTeX math support, search, responsive layouts, and lightweight engagement mechanics.",
    image: "",
    stack: ["Google Drive API", "Markdown", "LaTeX", "Local-first Notes", "Search"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/noteker",
        type: "github",
      },
    ],
    highlights: [
      "Focused on the core note loop: write, format, search, and recover notes.",
      "Explored Markdown and LaTeX support for technical writing.",
      "Kept sync optional so the product can still work as a local-first tool.",
    ],
    terminalLines: [
      "note.create(markdown: true)",
      "render math blocks with latex",
      "drive.sync(optional: true)",
      { text: "local notebook searchable", output: true },
    ],
    terminalLoopLines: [
      "markdown keeps notes portable",
      "latex handles technical writing",
      "sync stays optional by design",
      "search brings old ideas back",
    ],
  },
  {
    slug: "jnu-sayz",
    title: "JNU Sayz",
    category: "Product",
    lab: "community",
    shortCode: "JS",
    accent: "#34d399",
    featured: false,
    year: "2024",
    status: "Community web app",
    role: "Web developer",
    summary:
      "A campus community portal concept for JNU posts, notices, events, clubs, societies, and student-facing information.",
    description:
      "JNU Sayz frames a web product around a real campus community. The project brings together posts, notices, events, club discovery, society pages, authentication, moderation, analytics, and a Next.js/React/Tailwind/MySQL stack.",
    image: "",
    stack: ["Next.js", "React", "Tailwind CSS", "MySQL", "JavaScript"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/web-feb",
        type: "github",
      },
      {
        label: "Live demo",
        href: "https://soe-web-feb.vercel.app",
        type: "web",
      },
    ],
    highlights: [
      "Modeled a real student-community information problem instead of a generic demo app.",
      "Grouped campus content into posts, notices, events, clubs, and society pages.",
      "Shows full-stack product thinking around content, identity, moderation, and discovery.",
    ],
    terminalLines: [
      "publish campus_notice()",
      "group events + clubs + societies",
      "moderate community posts",
      { text: "student portal route ready", output: true },
    ],
    terminalLoopLines: [
      "notices meet student routines",
      "clubs get one discoverable place",
      "events stay tied to campus life",
      "moderation protects the community",
    ],
  },
  {
    slug: "lte-signal-demodulation",
    title: "LTE Signal Acquisition and Demodulation",
    category: "Research",
    lab: "radio",
    shortCode: "LT",
    accent: "#60a5fa",
    featured: true,
    year: "2025",
    status: "Course project",
    role: "Signal-processing contributor",
    summary:
      "A MATLAB LTE simulation that builds downlink resource grids, maps QPSK data and synchronization signals, runs OFDM over a fading channel, and applies MMSE equalization.",
    description:
      "This MATLAB simulation moves through a full LTE transmit-channel-receive path. It configures an eNodeB, creates a downlink resource grid, maps random QPSK symbols, Cell-specific Reference Signals, PSS, and SSS, then OFDM-modulates the frame. The receiver side models an EVA fading channel with AWGN, estimates channel and noise, performs OFDM demodulation, and applies MMSE equalization before comparing received and equalized grids.",
    image: "",
    stack: ["MATLAB", "Wireless Communication", "LTE", "Signal Processing"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/Group-2-Team-WCMC-LTE",
        type: "github",
      },
    ],
    highlights: [
      "Configured LTE frame parameters including 50 downlink resource blocks, normal cyclic prefix, and FDD mode.",
      "Mapped QPSK data alongside Cell RS, PSS, and SSS into the downlink resource grid.",
      "Modeled fading plus AWGN, then used channel/noise estimation and MMSE equalization to reduce grid error.",
    ],
    terminalLines: [
      "enb.configure(50_RB, FDD)",
      "resource_grid.map(qpsk, pss, sss)",
      "waveform = ofdm_modulate(frame)",
      "equalize with channel estimates",
      { text: "lte grid comparison plotted", output: true },
    ],
    terminalLoopLines: [
      "resource blocks become a frame",
      "sync signals anchor reception",
      "fading channel tests recovery",
      "mmse cleans the received grid",
    ],
  },
  {
    slug: "eye-controlled-mouse",
    title: "Eye Controlled Mouse",
    category: "Computer Vision",
    lab: "access",
    shortCode: "EM",
    accent: "#f472b6",
    featured: true,
    year: "2024",
    status: "Prototype",
    role: "Computer-vision developer",
    summary:
      "A Python accessibility prototype that turns camera-derived eye movement signals into desktop cursor control.",
    description:
      "Eye Controlled Mouse connects computer vision to accessibility-oriented desktop interaction. It explores how camera-derived gaze signals can be interpreted as cursor movement, pairing with the hand gesture project as part of a broader vision-control thread.",
    image: "",
    stack: ["Python", "Computer Vision", "Interaction Design"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/eye-controlled-mouse",
        type: "github",
      },
    ],
    highlights: [
      "Explores hands-free input as a practical computer-vision use case.",
      "Maps visual signals into operating-system style cursor behavior.",
      "Pairs with gesture control work to show multiple approaches to camera-driven interaction.",
    ],
    terminalLines: [
      "gaze_frame = camera.capture()",
      "landmarks = locate_eye_region(gaze_frame)",
      "cursor.delta = estimate_gaze_shift()",
      { text: "eye motion controls pointer", output: true },
    ],
    terminalLoopLines: [
      "gaze shifts become cursor motion",
      "eye landmarks guide the pointer",
      "hands-free input stays the goal",
      "camera signal becomes control",
    ],
  },
  {
    slug: "hand-gesture-mouse",
    title: "Hand Gesture Mouse",
    category: "Computer Vision",
    lab: "gesture",
    shortCode: "GM",
    accent: "#facc15",
    featured: true,
    year: "2024",
    status: "Prototype",
    role: "Computer-vision developer",
    summary:
      "A Python prototype that maps hand gestures from camera input into desktop mouse-control actions.",
    description:
      "Hand Gesture Mouse explores camera-driven desktop control through gesture recognition. Together with Eye Controlled Mouse and PixNity, it shows a pattern of turning vision signals into interactive tools rather than leaving them as isolated demos.",
    image: "",
    stack: ["Python", "Computer Vision", "Gestures", "Input Systems"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/hand-gesture-mouse",
        type: "github",
      },
    ],
    highlights: [
      "Turns live camera input into gesture events for desktop interaction.",
      "Shows computer vision applied to input design, not just image analysis.",
      "Complements the eye-control prototype with another accessibility-adjacent interaction mode.",
    ],
    terminalLines: [
      "gesture_frame = webcam.next()",
      "hand_box = track_index_tip()",
      "mouse.event = classify_gesture(hand_box)",
      { text: "hand signal becomes input", output: true },
    ],
    terminalLoopLines: [
      "index tip drives pointer intent",
      "gesture boxes show the signal",
      "motion becomes an input event",
      "vision controls the desktop",
    ],
  },
  {
    slug: "pandabot",
    title: "PandaBot",
    category: "Tools",
    lab: "bot",
    shortCode: "PB",
    accent: "#a7f3d0",
    featured: false,
    year: "2024",
    status: "Bot prototype",
    role: "Python developer",
    summary:
      "A small Python bot project used to practice lightweight automation, public hosting, and quick deployment through Replit.",
    description:
      "PandaBot shows lightweight Python automation and fast deployment experimentation through Replit. It adds a smaller utility project alongside larger web, ML, systems, and game work.",
    image: "",
    stack: ["Python", "Replit", "Automation"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/PandaBot",
        type: "github",
      },
      {
        label: "Replit",
        href: "https://replit.com/@dsangule/PandaBot",
        type: "web",
      },
    ],
    highlights: [
      "Kept the project small enough to ship and inspect quickly.",
      "Used Python for a lightweight automation-style workflow.",
      "Published the work with both source and a hosted Replit entry point.",
    ],
    terminalLines: [
      "bot.boot(replit_env)",
      "listen for lightweight commands",
      "respond with python handler",
      { text: "automation loop online", output: true },
    ],
    terminalLoopLines: [
      "small commands stay easy to test",
      "python keeps the bot lightweight",
      "replit makes the demo reachable",
      "automation stays inspectable",
    ],
  },
  {
    slug: "cybug",
    title: "CyBug",
    category: "Systems",
    lab: "debug",
    shortCode: "CB",
    accent: "#fb923c",
    featured: false,
    year: "2024",
    status: "Systems exercise",
    role: "C/C++ systems learner",
    summary:
      "A lower-level C++ project focused on build setup, debugging practice, generated binaries, and moving outside web-framework abstractions.",
    description:
      "CyBug adds a lower-level systems thread to the portfolio through C/C++ build and debugging practice. It shows comfort moving outside web frameworks and game engines into setup scripts, generated binaries, Make/Premake flow, and build-system details.",
    image: "",
    stack: ["C++", "Premake", "Make", "Debugging"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/CyBug",
        type: "github",
      },
    ],
    highlights: [
      "Practiced project setup below the normal web-app toolchain.",
      "Worked with setup scripts, generated binaries, and build-system output.",
      "Adds systems depth alongside product, ML, and game projects.",
    ],
    terminalLines: [
      "premake generate build files",
      "make debug target",
      "inspect binary output",
      { text: "systems exercise compiled", output: true },
    ],
    terminalLoopLines: [
      "build files expose the toolchain",
      "debug targets keep errors visible",
      "binaries make setup concrete",
      "systems practice leaves web comfort",
    ],
  },
  {
    slug: "devnity",
    title: "DevNity",
    category: "Systems",
    lab: "systems",
    shortCode: "DN",
    accent: "#22d3ee",
    featured: false,
    year: "2025",
    status: "Systems prototype",
    role: "Systems developer",
    summary:
      "A C++/OpenGL systems prototype exploring rendering loops, ECS architecture, input, and scene management.",
    description:
      "DevNity adds a systems-focused exploration to the portfolio. It covers OpenGL rendering, entity-component architecture, input handling, scene management, and resource flow design in a lightweight C++ sandbox.",
    image: "",
    stack: ["C", "C++", "OpenGL", "ECS", "Real-time graphics"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/DevNity",
        type: "github",
      },
    ],
    highlights: [
      "Explores core systems work: rendering loops, ECS, input, and scene management.",
      "Built as an exploratory sandbox for C++ and OpenGL learning.",
      "Focuses on practical systems thinking without claiming a full production game engine.",
    ],
    terminalLines: [
      "systems.init(opengl_context)",
      "ecs.register(transform, sprite)",
      "scene.update(input, physics)",
      { text: "systems frame rendered", output: true },
    ],
    terminalLoopLines: [
      "opengl context owns the frame",
      "ecs keeps systems composable",
      "scene updates drive the loop",
      "system components stay inspectable",
    ],
  },
  {
    slug: "helicoptarrr",
    title: "Helicoptarrr",
    category: "Games",
    lab: "arcade",
    shortCode: "HC",
    accent: "#f97316",
    featured: false,
    year: "2024",
    status: "Playable",
    role: "Game developer",
    summary:
      "A browser-playable arcade game with terrain navigation, quick restarts, score pressure, and a simple public itch.io delivery loop.",
    description:
      "Helicoptarrr is a compact shipped arcade game with a browser-playable loop. It adds public game delivery experience through terrain navigation, score chasing, restart-driven iteration, and a low-friction itch.io release.",
    image: "",
    stack: ["Game Development", "Browser Play", "Arcade Design"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/Helicoptarrr",
        type: "github",
      },
      {
        label: "Play",
        href: "https://dsangule.itch.io/helicoptarrr",
        type: "itch",
      },
    ],
    highlights: [
      "Published a browser-playable game on itch.io.",
      "Kept the gameplay loop compact: navigate, survive, restart, improve.",
      "Adds shipped-game breadth beyond multiplayer and game-jam projects.",
    ],
    terminalLines: [
      "rotor.spin(start_run)",
      "terrain.scroll(speed_curve)",
      "score.tick(while_alive)",
      { text: "arcade loop restarted fast", output: true },
    ],
    terminalLoopLines: [
      "terrain pressure sets the rhythm",
      "quick restarts keep runs flowing",
      "score climbs while control holds",
      "browser play keeps friction low",
    ],
  },
  {
    slug: "brackeys-2025-game-jam",
    title: "Brackeys 2025 Game Jam",
    category: "Games",
    lab: "jam",
    shortCode: "B25",
    accent: "#a78bfa",
    featured: false,
    year: "2025",
    status: "Game jam repo",
    role: "Godot developer",
    summary:
      "A Godot/GDScript game-jam repository showing fast scope decisions, scene scripting, and continued game-development practice into 2025.",
    description:
      "This Godot/GDScript game-jam repository shows continued practice with rapid scope decisions, scene structure, gameplay scripting, and deadline-driven iteration into 2025.",
    image: "",
    stack: ["Godot", "GDScript", "Game Jam"],
    links: [
      {
        label: "Source",
        href: "https://github.com/dsangule/brackeys-25-game-jam",
        type: "github",
      },
    ],
    highlights: [
      "Practiced Godot scene structure and GDScript under jam constraints.",
      "Extended the game-jam timeline into 2025.",
      "Keeps game-development momentum visible beyond one-off playable builds.",
    ],
    terminalLines: [
      "godot.scene.build(jam_scope)",
      "script player loop in gdscript",
      "trim features before deadline",
      { text: "jam build packaged", output: true },
    ],
    terminalLoopLines: [
      "scope stays honest under time",
      "gdscript carries the prototype",
      "scene structure keeps pace",
      "deadline shapes the feature set",
    ],
  },
  {
    slug: "veil-of-the-ancients",
    title: "Veil of the Ancients",
    category: "Games",
    lab: "ritual",
    shortCode: "VA",
    accent: "#84cc16",
    featured: false,
    year: "2024",
    status: "Game jam",
    role: "Game developer",
    summary:
      "A top-down atmospheric adventure about gathering spirit resources, performing rituals, and protecting a mystical forest as a supernatural storm arrives.",
    description:
      "Veil of the Ancients centers on a guardian exploring a mystical forest, collecting artifacts and ritual resources, interacting with spirits, and preparing for a storm phase that changes the environment. The design frames conflict around rituals, artifacts, spiritual shields, enemy weaknesses, and environmental interaction instead of a standard hack-and-slash loop.",
    image: "/projects/veil-of-the-ancients.png",
    stack: ["Godot", "GDScript", "Game Jam", "2D Gameplay"],
    links: [
      {
        label: "Jam page",
        href: "https://itch.io/jam/brackeys-12/rate/2974149",
        type: "itch",
      },
    ],
    highlights: [
      "Designed around a calm exploration phase that escalates into a hostile storm phase.",
      "Ritual systems use resources like spirit essence, moonstone shards, herbs, relics, and firefly embers.",
      "Conflict direction emphasizes artifacts, protective rituals, enemy weaknesses, and environmental hazards.",
    ],
    terminalLines: [
      "forest.phase = calm_to_storm",
      "collect spirit_essence + relics",
      "cast ritual at sacred site",
      { text: "veil protection sequence armed", output: true },
    ],
    terminalLoopLines: [
      "calm exploration builds tension",
      "ritual resources matter in play",
      "storm phase changes the forest",
      "artifacts replace normal combat",
    ],
  },
  {
    slug: "plant-disease-classification",
    title: "Plant Disease Classification",
    category: "Applied ML",
    lab: "models",
    shortCode: "PD",
    accent: "#86efac",
    featured: false,
    year: "2024",
    status: "Built",
    role: "ML researcher",
    summary:
      "Transfer learning study fine-tuning ResNet, EfficientNetV2, ViT, and GoogleNet for plant disease detection from labeled image datasets.",
    description:
      "Fine-tuned four pretrained vision architectures — ResNet, EfficientNetV2, Vision Transformer (ViT), and GoogleNet — with modified classification heads for plant disease detection. Each model was adapted through transfer learning on plant disease image datasets, with comparative evaluation across CNN and transformer-based architectures.",
    image: "",
    stack: ["Python", "PyTorch", "ResNet", "EfficientNetV2", "ViT", "GoogleNet"],
    links: [],
    highlights: [
      "Compared four pretrained vision architectures for the same classification task.",
      "Applied transfer learning with modified classification heads to adapt models to plant disease categories.",
      "Evaluated architectural trade-offs across CNN and transformer-based models.",
    ],
    terminalLines: [
      "models = ['resnet', 'efficientnetv2', 'vit', 'googlenet']",
      "replace classification_head(num_classes)",
      "finetune on plant_disease_dataset",
      { text: "architectures compared and evaluated", output: true },
    ],
    terminalLoopLines: [
      "pretrained weights cut training cost",
      "ViT scales attention across patches",
      "ResNet convolutions stay reliable",
      "transfer learning adapts quickly",
    ],
  },
  {
    slug: "detective-moo",
    title: "Detective Moo",
    category: "Games",
    lab: "mystery",
    shortCode: "DM",
    accent: "#f59e0b",
    featured: false,
    year: "2024",
    status: "Playable",
    role: "Game developer",
    summary:
      "A farmyard mystery-comedy game where Detective Moo investigates the Great Hay Heist through clues, day progression, passwords, traps, and animal suspects.",
    description:
      "Detective Moo combines narrative interaction with playful systems design. The game follows a staged hay-theft mystery with animal suspects, anonymous notes, password-gated barn investigation, traps, day progression, scene transitions, collisions, dialogue flags, and a final scarecrow/crow conspiracy.",
    image: "/projects/detective-moo.png",
    stack: ["Game Design", "2D Exploration", "Dialogue Systems", "Narrative Interaction"],
    links: [
      {
        label: "Play",
        href: "https://abstractxan.itch.io/detective-moo-ep1",
        type: "itch",
      },
    ],
    highlights: [
      "Built around dialogue flags, anonymous notes, traps, suspect interrogation, and password-gated discovery.",
      "Completed core production tasks including sprites, movement, collision, interactions, scene transitions, and audio.",
      "Adds personality to the games section with a clear mystery-comedy premise.",
    ],
    terminalLines: [
      "case.open('great hay heist')",
      "interrogate suspects by day",
      "unlock barn with clue password",
      { text: "farm mystery route solved", output: true },
    ],
    terminalLoopLines: [
      "dialogue flags move the case",
      "anonymous notes shift suspicion",
      "password clues gate discovery",
      "farm comedy hides the mystery",
    ],
  },
];

export const featuredProjects = projects.filter((project) =>
  project.featured,
);

const homeProjectSlugs = [
  "pixnity",
  "respiratory-signal-detection",
  "viduo",
  "robowars",
];

export const homeProjects = homeProjectSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean);

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}
