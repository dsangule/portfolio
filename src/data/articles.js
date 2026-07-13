export const articles = [
  {
    id: 1,
    slug: "building-pixnity",
    title: "Building PixNity: PyQt6, OpenCV, and Real-Time Image Filters",
    excerpt:
      "How a desktop image-processing app can turn computer-vision operations into an approachable interface.",
    content: `
      <h2>Why this project matters</h2>
      <p>PixNity combines algorithmic image processing with a real GUI. The user does not need to understand kernels, thresholding, or color spaces before trying the tool.</p>

      <h2>Core implementation ideas</h2>
      <p>The implementation centers on the filter pipeline, how PyQt6 controls update image state, and where OpenCV and NumPy do the heavy lifting.</p>

      <h2>What it demonstrates</h2>
      <ul>
        <li>Before and after screenshots for key filters.</li>
        <li>Examples of custom kernels and edge-detection output.</li>
        <li>Interactive performance considerations for applying filters in a desktop UI.</li>
      </ul>
    `,
    date: "2026-05-07",
    readTime: "4 min read",
  },
  {
    id: 2,
    slug: "respiratory-signal-detection",
    title: "Respiratory Signal Detection with HPSS and Gradient Boosting",
    excerpt:
      "A research-oriented breakdown of HPSS, feature extraction, balancing, Bayesian optimization, XGBoost, and LightGBM.",
    content: `
      <h2>The research story</h2>
      <p>The respiratory signal detection work is best understood as a pipeline: spectral decomposition, feature extraction, class balancing, model training, and evaluation.</p>

      <h2>Pipeline</h2>
      <ol>
        <li>Apply HPSS to separate signal components.</li>
        <li>Extract 237 features from processed signals.</li>
        <li>Use Borderline SMOTE to handle class imbalance.</li>
        <li>Tune XGBoost and LightGBM with Bayesian optimization.</li>
        <li>Report the 92.35% result with dataset and evaluation context.</li>
      </ol>

      <h2>Technical depth</h2>
      <p>The project connects audio preprocessing, harmonic-percussive source separation, high-dimensional feature engineering, and tuned boosting models into one applied ML workflow.</p>
    `,
    date: "2026-05-07",
    readTime: "5 min read",
  },
  {
    id: 3,
    slug: "unity-multiplayer-robowars",
    title: "What I Learned Building RoboWars with Unity and Photon",
    excerpt:
      "A breakdown of multiplayer FPS scope, Photon networking, playable builds, and publishing a student game project.",
    content: `
      <h2>Project scope</h2>
      <p>RoboWars shows a playable multiplayer loop rather than only a static prototype. Unity and Photon PUN create real implementation complexity across movement, rooms, synchronization, and build publishing.</p>

      <h2>What it demonstrates</h2>
      <ul>
        <li>Core player loop and match flow.</li>
        <li>Photon room joining and multiplayer state.</li>
        <li>Unity scene structure and FPS controls.</li>
        <li>Itch.io publishing and gameplay screenshots.</li>
      </ul>
    `,
    date: "2026-05-07",
    readTime: "3 min read",
  },
  {
    id: 4,
    slug: "emergency-response-hackathon",
    title: "Designing an Emergency Response Prototype for a Hackathon",
    excerpt:
      "How First Responders Alliance uses maps, geolocation, Firebase, and a Next.js interface to explore emergency coordination.",
    content: `
      <h2>The problem frame</h2>
      <p>First Responders Alliance starts with a clear time-boxed problem: how to make emergency context and nearby response resources easier to act on.</p>

      <h2>Implementation signals</h2>
      <p>The project brings together Next.js, Firebase, Geoapify, OpenStreetMap, geolocation, and Vercel to assemble a usable emergency coordination workflow quickly.</p>

      <h2>What it demonstrates</h2>
      <ul>
        <li>One short user journey from request to response.</li>
        <li>Map and location screenshots.</li>
        <li>Clear disclosure that it is a prototype, not a production emergency service.</li>
      </ul>
    `,
    date: "2026-05-07",
    readTime: "4 min read",
  },
  {
    id: 5,
    slug: "godot-game-jam-notes",
    title: "Godot Game Jams: Scope, Dialogue, Combat, and Shipping",
    excerpt:
      "A practical reflection format for Veil of the Ancients, Detective Moo, and other shipped game-jam work.",
    content: `
      <h2>Why game jams matter</h2>
      <p>Game jams show deadline management, scope control, and the ability to ship something playable. They also reveal how quickly a developer can move from concept to systems to a finished build.</p>

      <h2>What the work demonstrates</h2>
      <ul>
        <li>What was the smallest playable loop?</li>
        <li>Which systems were custom built?</li>
        <li>What was cut to protect the deadline?</li>
        <li>What would change in a second version?</li>
      </ul>
    `,
    date: "2026-05-07",
    readTime: "3 min read",
  },
];
