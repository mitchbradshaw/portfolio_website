import placeholderA from '../assets/placeholder_a.jpg'
import placeholderB from '../assets/placeholder_b.png'

// Content mirrors the notes in /docs.
// `mediaDir` is the matching folder in /media (raw captures and originals, gitignored).
// Web-sized copies of the media actually shown on the site live in
// src/assets/projects/<project-id>/ so they are committed and deployed.
//
// `thumbnail` is the card image (and the page image while a project has no gallery).
// `gallery` is a list of sections: { title?, description?, columns?, items }, where each
// item comes from image(path, caption) or video(path, caption, options) below.

const projectAssets = import.meta.glob('../assets/projects/**/*.{webp,png,jpg,jpeg,gif,mp4,webm}', {
  eager: true,
  import: 'default',
})

// asset('legata/02-library.webp') -> bundled URL. Throws on a typo so a missing file shows up straight away.
const asset = (path) => {
  const url = projectAssets[`../assets/projects/${path}`]
  if (!url) throw new Error(`Missing project asset: src/assets/projects/${path}`)
  return url
}

const image = (path, caption) => ({ type: 'image', src: asset(path), caption })

// loop: plays muted on repeat like a GIF, without controls.
const video = (path, caption, { poster, loop = false } = {}) => ({
  type: 'video',
  src: asset(path),
  poster: poster ? asset(poster) : undefined,
  loop,
  caption,
})

export const projects = [
  {
    id: 'metr4810-tunnel-boring-robot',
    mediaDir: 'media/metr4810-tunnel-boring-robot',
    title: 'Team robotics project 2026',
    description: 'Autonomous tunnel-boring robot for METR4810. Scored 100%, won the course trophy.',
    thumbnail: placeholderA,
    gallery: [],
    techStack: ['METR4810', 'Microcontroller', 'Firmware'],
    fullDescription: [
      'For course METR4810 we were instructed to build an autonomous tunnel-boring robot',
      'We scored 100%, won the course trophy',
      'Designed the micro-controller and integrated systems and firmware algorithms',
    ],
    link: null,
  },
  {
    id: 'mycowave',
    mediaDir: 'media/mycowave',
    title: 'Mycowave',
    description: 'Summer research project, January 2026.',
    thumbnail: placeholderB,
    gallery: [],
    techStack: ['Research'],
    fullDescription: [
      'Initially signed up for summer research in January of 2026',
    ],
    link: null,
  },
  {
    id: 'moc-dashboard',
    mediaDir: 'media/moc-dashboard',
    title: 'MOC Dashboard',
    description: 'Dashboard for MOC at CSIRO, integrating many IoT devices.',
    thumbnail: placeholderB,
    gallery: [],
    techStack: ['CSIRO', 'IoT'],
    fullDescription: [
      'Worked at CSIRO',
      'Created a dashboard for MOC',
      'Integrated many IoT devices',
    ],
    link: null,
  },
  {
    id: 'metr2810-zipline-robot',
    mediaDir: 'media/metr2810-zipline-robot',
    title: 'Robotics team project, 2023',
    description: 'Zip-line traversal robot.',
    thumbnail: placeholderA,
    gallery: [],
    techStack: ['METR2810'],
    fullDescription: [
      'Tasked with designing a zip-line traversal robot',
      'Had to navigate to a puck, pick it up, winch up to zipline, and traverse across a valley',
    ],
    link: null,
  },
  {
    id: 'mathspace',
    mediaDir: 'media/mathspace',
    title: 'Made over 2000 videos',
    description: 'Mathspace content creation.',
    thumbnail: asset('mathspace/01-manim-unit-circle-to-sine-cosine.webp'),
    gallery: [
      {
        title: 'Manim animations',
        items: [
          video('mathspace/01-manim-unit-circle-to-sine-cosine.mp4',
            'Walking round the unit circle traces out the sine and cosine graphs.',
            { poster: 'mathspace/01-manim-unit-circle-to-sine-cosine.webp' }),
          video('mathspace/02-manim-picard-successive-approximation.mp4',
            'Picard iteration: each successive approximation gets closer to the solution of the ODE.',
            { poster: 'mathspace/02-manim-picard-successive-approximation.webp' }),
          video('mathspace/03-manim-pythagoras-area-proof.mp4',
            'Pythagoras\' theorem shown with areas: a² + b² = c².',
            { poster: 'mathspace/03-manim-pythagoras-area-proof.webp' }),
        ],
      },
      {
        title: 'Exploratory lessons',
        items: [
          image('mathspace/04-interactive-unit-circle-lesson.webp',
            'Interactive unit-circle lesson, step by step, with quick-check questions along the way.'),
          image('mathspace/05-interactive-unit-circle-explorer.webp',
            'Explorer mode: move the point round the circle and watch cos θ and sin θ change.'),
          image('mathspace/06-interactive-pythagoras-lesson.webp',
            'Interactive Pythagoras lesson: drag the corners and watch the side lengths change.'),
        ],
      },
    ],
    techStack: ['Manim', 'OpenGL'],
    fullDescription: [
      'Made over 2000 videos',
      'Also tried making mathematics exploratory websites',
      'Also tried making exploratory mathematics with manim/opengl',
    ],
    link: null,
  },
  {
    id: 'course-websites',
    mediaDir: 'media/course-websites',
    title: 'Interactive react websites for understanding',
    description: 'MECH3200, METR4202, physics.',
    thumbnail: asset('course-websites/mech3200/02-absorber-tuning-sim.webp'),
    gallery: [
      {
        title: 'MECH3200 Vibrations Lab',
        description: 'Advanced Dynamics & Vibrations: simulations, randomised exam problems and quizzes built from the course reader and past papers.',
        items: [
          image('course-websites/mech3200/01-topic-map.webp',
            'Topic map: discrete systems, continuous systems, and measurement and applications, each topic with a mastery ring.'),
          image('course-websites/mech3200/02-absorber-tuning-sim.webp',
            'Absorber tuning challenge: choose the absorber mass and spring so the machine stands still and both new resonances clear the band.'),
          image('course-websites/mech3200/03-beam-mode-shapes-sim.webp',
            'Beam mode shapes for every support condition, animated with the nodes marked.'),
          image('course-websites/mech3200/04-exam-problem-checked.webp',
            'Randomised exam-style problem: each step is checked, with a hint ladder ending in a worked solution.'),
          image('course-websites/mech3200/05-quiz-mcq-explained.webp',
            'Multiple-choice questions in the course\'s style, with an explanation for every option.'),
        ],
      },
      {
        title: 'METR4202 Robotics Lab',
        description: 'Robotics & Automation: move a slider and watch a belief, filter, planner or arm respond, then solve the exam templates by hand.',
        items: [
          image('course-websites/metr4202/01-home.webp',
            'Home: the templates that recur every year, then one tile per topic.'),
          image('course-websites/metr4202/02-3d-arm-viewer.webp',
            '3D arm viewer: screw axes and frames for past exam robots, driven by the joint sliders.'),
          image('course-websites/metr4202/03-astar-grid-search.webp',
            'Grid search lab: step through BFS, DFS, Dijkstra, A* and greedy search on the same map.'),
          image('course-websites/metr4202/04-particle-filter.webp',
            'Particle filter: Monte Carlo localisation in a room of look-alike pillars.'),
          image('course-websites/metr4202/05-kalman-filter-sim.webp',
            '1-D Kalman filter: predict, measure and update, with the gain shown as a trust dial.'),
        ],
      },
      {
        title: 'From Apples to Black Holes',
        description: 'Simulations that link the maths of motion and gravity to what it actually does, from a falling apple to the edge of a black hole.',
        items: [
          image('course-websites/physics/01-home.webp',
            'Beginner, medium and advanced tracks, each lesson built the same way.'),
          image('course-websites/physics/02-newtons-cannon-lesson.webp',
            'Each lesson starts with a question, then the idea, then the formula three ways.'),
          image('course-websites/physics/03-newtons-cannon-sim.webp',
            'Newton\'s cannon: fire fast enough and the cannonball falls all the way round the planet.'),
          image('course-websites/physics/04-black-hole-light-sim.webp',
            'Light bending round a black hole, with predict-first "What if…?" questions.'),
          image('course-websites/physics/05-gravity-assist-sim.webp',
            'Gravity assist: fly past Jupiter and see where the spacecraft\'s extra speed comes from.'),
        ],
      },
    ],
    techStack: ['React'],
    fullDescription: [
      'MECH3200',
      'METR4202',
      'Physics',
    ],
    link: null,
  },
  {
    id: 'cfd-mech6480',
    mediaDir: 'media/cfd-mech6480',
    title: 'Elective course work - computational fluid dynamics',
    description: 'Simulated fluid flow, temperature, shock waves.',
    thumbnail: asset('cfd-mech6480/01-natural-convection-velocity-Ra1e7.webp'),
    gallery: [
      {
        items: [
          image('cfd-mech6480/01-natural-convection-velocity-Ra1e7.webp',
            'Buoyancy-driven flow in a square cavity at Rayleigh number 10⁷: velocity at steady state.'),
          image('cfd-mech6480/02-natural-convection-temperature-Ra1e7.webp',
            'The same cavity: temperature at steady state.'),
          image('cfd-mech6480/03-taylor-green-vortex-numerical-vs-analytical.webp',
            'Taylor–Green vortex: numerical velocity field (top) against the analytical solution (bottom) at t = 200 s.'),
          video('cfd-mech6480/04-2d-heat-conduction-transient.mp4',
            'Transient 2D heat conduction on a plate.',
            { poster: 'cfd-mech6480/04-2d-heat-conduction-transient-poster.webp', loop: true }),
          image('cfd-mech6480/05-grid-generation-smoothed-200-sweeps.webp',
            'Grid generation: a structured grid after 200 smoothing sweeps.'),
        ],
      },
    ],
    techStack: ['MECH6480', 'CFD'],
    fullDescription: [
      'Simulated fluid flow, temperature, shock waves',
    ],
    link: null,
  },
  {
    id: 'legata',
    mediaDir: 'media/legata',
    title: 'Legata',
    description: 'An app to read and interpret classic scientific literature.',
    thumbnail: asset('legata/feature-graphic.webp'),
    gallery: [
      {
        columns: { base: 2, md: 3 },
        items: [
          image('legata/01-welcome-reading-levels.webp',
            'Pick a starting level: Overview, Detailed, Technical or the Original text.'),
          image('legata/02-library.webp',
            'The library: today\'s reading, then shelves by topic.'),
          image('legata/03-reader-overview.webp',
            'Michelson and Morley (1887), retold at the Overview level.'),
          image('legata/04-reader-technical-level.webp',
            'The same paper at the Technical level. Readers can switch levels at any point.'),
          image('legata/05-experiment.webp',
            'Each paper has a small interactive experiment: predict first, then turn the stone.'),
          image('legata/06-contents.webp',
            'Contents, including the paper\'s figures and experiment.'),
        ],
      },
    ],
    techStack: ['App'],
    fullDescription: [
      'Made an app to read and interpret classic scientific literature',
    ],
    link: null,
  },
  {
    id: 'motorbike',
    mediaDir: 'media/motorbike',
    title: 'Motorbike work',
    description: 'Suzuki GS500F: cafe racer conversion and mechanical work.',
    thumbnail: placeholderB,
    gallery: [],
    techStack: ['Mechanical'],
    fullDescription: [
      'In the summer of 2024 I got a motorcycle license',
      'I bought a Suzuki GS500F',
      'During my time owning it I have performed various mechanical alterations, both out of curiosity and/or necessity',
      'Conversion to cafe racer',
      'Carby clean and replacement',
      'Valve adjustment',
      'Servicing',
      'Lowered the suspension',
      'Raced around track with motodojo',
    ],
    link: null,
  },
]
