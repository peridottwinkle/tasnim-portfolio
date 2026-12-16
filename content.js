/*
  CONTENT FOR TASNIM'S PORTFOLIO
  ------------------------------
  Edit the words and image paths in this file. The design lives in index.html.
  Tips:
  - Keep the quote marks around every piece of text.
  - Images live in the img/ folder. To swap one, put the new file there and change its path here.
  - "link" on a project is the case-study page it opens (#pick-my-plate, #pinterest, #paper-boats).
*/
window.SITE = {
  name: "Tasnim Loqman",
  email: "tasniml04.art@gmail.com",
  linkedin: "https://www.linkedin.com/in/tasnim-loqman-50ab43289/",
  tiktok: "https://www.tiktok.com/@tasniml_04",
  resume: "Tasnim-Loqman-Resume.pdf",

  home: {
    intro: "A New York–based designer whose background in technology, cultural perspective, and mixed-media approach allow me to create thoughtful, strategic work that connects people, ideas, and digital experiences. My work includes graphic design, UI/UX, marketing, product management, and digital art.",
    available: ""
  },

  ux: {
    title: "UI/UX",
    blurb: "Research-led product design, from interviews to tested prototypes.",
    projects: [
      { title: "Pick My Plate", role: "Mobile app for deciding what to eat, alone or in a group", img: "img/work/pick-my-plate.jpg", tags: ["Case study", "UX research", "UI design", "Usability testing"], link: "#pick-my-plate", featured: true },
      { title: "Pinterest Screenshot Search", role: "Finding the Pin behind a screenshot, and reorganizing saved Pins", img: "img/work/pinterest.jpg", tags: ["Case study", "Usability testing", "UI design", "UX research"], link: "#pinterest", featured: true },
      { title: "Context Scaffolding in AI-Assisted UX Design", role: "Research study: do design packages help beginner designers get on-brand AI prototypes?", img: "img/work/context-scaffolding.jpg", tags: ["Research", "AI UX"], link: "#genui", featured: true },
      { title: "Another", role: "Product UX for GotMine: a creator page, partner collaboration, a price notifier and live bidding", img: "img/work/another.jpg", tags: ["UI design", "Product"], link: "#gotmine-ux", featured: true },
      { title: "Depop Redesign", role: "Making room for cultural clothing in listing and discovery", img: "img/work/depop.jpg", tags: ["Case study", "UI design"], link: "#depop" },
      { title: "Seawolf Marketplace", role: "68 interviews to a validated campus marketplace", img: "img/work/seawolf.jpg", tags: ["Research", "Product strategy"], link: "#seawolf" }
    ]
  },

  design: {
    title: "Graphic Design & Marketing",
    blurb: "Events, brand, print, social and campaigns.",
    // "events" is the band at the top of the page. Each item links to its project page.
    events: {
      title: "Events",
      intro: "From the poster to the room: I design the campaigns for cultural nights, panels and dinners, and help plan and run them.",
      items: [
        { title: "Bengalis Unite", link: "#bengalis-unite", role: "Fashion shows, a mock wedding and cultural celebrations at Stony Brook: promoted as PR Officer, then planned and run as Vice President", imgs: ["img/bu/09.jpg", "img/bu/11.jpg", "img/bu/14.jpg"], tags: ["Fashion Show", "Pohela Boishakh", "Khelar Bela", "Mock Wedding"] },
        { title: "GotMine by Another", link: "#another", role: "A panel on the future of social commerce, an industry expert dinner, a Coffee Club and the Another holiday party in New York", imgs: ["img/another/dinner-invite.jpg", "img/another/16.jpg", "img/another/holiday-invite.jpg"], tags: ["Panel", "Dinner", "Coffee Club", "Holiday party"] }
      ]
    },
    filters: ["All", "Events", "Brand", "Print", "Social", "Campaigns"],
    projects: [
      { title: "GotMine by Another", role: "Events, email, social and print for the GotMine launch", img: "img/work/another.jpg", tags: ["Events", "Campaigns", "Social"], link: "#another", cta: "See the project", onHome: true },
      { title: "Bengalis Unite", role: "PR Officer, then Vice President: event promotion, planning and merch", img: "img/work/bengalis-unite.jpg", tags: ["Events", "Social", "Brand"], link: "#bengalis-unite", cta: "See the project", onHome: true },
      { title: "Stony Brook USG", role: "Event, campus and social graphics", img: "img/work/usg.jpg", tags: ["Events", "Print", "Social"], link: "#usg", cta: "See the project", onHome: true },
      { title: "Online Optimism", role: "Agency and client social, plus a data-driven web resource", img: "img/work/online-optimism.jpg", tags: ["Campaigns", "Social"], link: "#online-optimism", cta: "See the project", onHome: true },
      { title: "Stony Brook Career Center", role: "Reports, promo cards and event flyers", img: "img/work/career-center.jpg", tags: ["Print", "Brand", "Events"], link: "#career-center", cta: "See the project" },
      { title: "Cold Flower", role: "Menu design for an Afghan ice cream brand", img: "img/work/cold-flower.jpg", tags: ["Print", "Brand"], link: "#cold-flower", cta: "See the project" }
    ]
  },

  play: {
    // "title" is the name of this section in the menu and on the page.
    title: "Gallery",
    blurb: "Illustration, painting, printmaking and photography: the work I make for myself, by hand and on screen. Click any piece to see it up close.",
    artLink: ["See more of my art on Instagram", "https://www.instagram.com/createdbytas_/"],
    groups: [
      { name: "Digital illustrations", note: "Drawn in Procreate and Illustrator", imgs: ["art/il-b2eab4a0", "art/il-16808991", "art/il-d1a789e2", "art/il-83559301", "art/il-e46f9a84", "art/il-bcb82dc0", "art/il-46762955", "art/il-4879d4e0", "art/il-e4debc2b", "art/il-f27f8588", "art/il-4f2bd18b"], size: "lg" },
      { name: "Paper Boats", note: "An interactive story website I wrote, illustrated and coded", imgs: ["../paper-boats/1", "../paper-boats/2", "../paper-boats/3", "../paper-boats/4", "../paper-boats/5", "../paper-boats/6", "../paper-boats/7", "../paper-boats/8"], link: "#paper-boats" },
      { name: "Drawing & painting", note: "Paint, pencil and ink on paper", imgs: ["art/pa-228ae0db", "art/pa-d7aa555d", "art/pa-95325ce5", "art/pa-17cb2846", "art/pa-af93bc9c", "art/pa-966b9d7b", "art/pa-f51df044", "art/pa-3184a487"], size: "lg", reverse: true },
      { name: "Printmaking", note: "Linocut and relief prints", imgs: ["art/pr-8f2b7070", "art/pr-cbaf18b8", "art/pr-fd760135", "art/pr-c91d0b47", "art/pr-984cfbd3", "art/pr-8dc58ed6", "art/pr-cf1b5a88", "art/pr-2c1e1a01"] },
      { name: "Photography", note: "People, places and small details", imgs: ["ph/68f2896b", "ph/a55001eb", "ph/fb82bd21", "ph/0bcc8def", "ph/fe4b2035", "ph/19ba5231", "ph/9362f208", "ph/2dd08b41", "ph/1bb7478c", "ph/caef7213", "ph/8d22e043", "ph/77a53927", "ph/2e0a0edc", "ph/17130132", "ph/60af6683", "ph/7e70c96d", "ph/c8002bd0"], reverse: true },
      { name: "Personal design projects", note: "Posters, packaging and portraits", imgs: ["art/pe-16a07bde", "art/pe-f794e639", "art/pe-e0fb4129", "art/pe-998cbcb9", "art/pe-53d97cec", "art/pe-3de4e38d", "art/pe-d1572f07", "art/pe-51a37623", "art/pe-18a5fade", "art/pe-21131c64"] }
    ]
  },

  about: {
    bio: [
      "Hi! I’m Tasnim, a New York–based designer with a background in technology and a passion for creating thoughtful, visually engaging experiences. My work brings together creativity, culture, and functionality, allowing me to approach design with both an artistic eye and a problem-solving mindset.",
      "My background in tech has shaped the way I think about design. It taught me to consider how people interact with digital experiences, organize information clearly, and create work that is not only visually appealing but also intuitive and purposeful. Whether I’m working on branding, graphic design, UI/UX, or mixed-media projects, I aim to create designs that feel personal, meaningful, and easy to connect with.",
      "When I’m not designing, I’m usually taking photos, dancing, crafting, exploring gardens and national parks, experimenting with makeup, attending concerts, or trying a new recipe in the kitchen."
    ],
    education: [
      ["Pace University", "M.S. Human Centered Design"],
      ["Stony Brook University", "B.S. Information Systems, minor in Digital Arts"]
    ],
    skills: [
      ["UX", ["User research", "Usability testing", "Wireframing", "Prototyping", "User flows", "Journey mapping", "Information architecture", "Design systems"]],
      ["Design", ["Figma", "Illustrator", "Photoshop", "InDesign", "Procreate", "Canva", "Blender"]],
      ["Motion and video", ["After Effects", "Premiere Pro", "CapCut"]],
      ["Web", ["HTML", "CSS", "JavaScript", "p5.js", "WordPress", "Squarespace", "Readymag"]],
      ["Code and data", ["Python", "Java", "SQL"]],
      ["AI", ["Claude"]],
      ["Workflow", ["Notion", "Asana", "Linear"]]
    ]
  },

  /* ---------- CASE STUDIES ---------- */
  cases: {

    "genui": {
      title: "Context Scaffolding in AI-Assisted UX Design",
      theme: "gen",
      lede: "A research study on whether giving an AI tool a ready-made design package helps beginner designers produce prototypes that actually fit the product.",
      tagline: "GENUI 2026 · PACE UNIVERSITY",
      cover: "img/work/context-scaffolding.jpg",
      glance: [["Role", "Study design, running sessions, analysis, and the paper and presentation"], ["Team", "Seven researchers, with Cube Software and NYC Design Factory"], ["Timeline", "Fall 2026, IS628 Generative AI and UX Design"], ["Methods", "Within-subjects study, think-aloud sessions, comparative analysis, affinity mapping"]],
      outcome: "All 8 participants judged the package-informed prototype closer to the real product and felt more confident in it. Newer designers often missed AI drift that experienced designers caught right away.",
      sections: [
        { h: "Meet Maya", p: ["Maya is a junior designer asked to add a filter feature to her company’s app. She gives an AI tool a screenshot and a prompt, and minutes later has a polished prototype that looks just like the real product to her. She sends it to her boss, who spots the problem in seconds."], big: "“Wrong icons, wrong tabs, wrong color. This doesn’t look like our application.”", note: "Maya isn’t real, but her story is: in our study, newer designers often rated off-brand AI designs as nearly identical to the product." },
        { h: "The problem", p: ["On a real product, a new feature has to reuse the existing colors, type, icons and components. Professionals keep AI on track by bringing that context themselves: they know the style, write context files and check the output. Beginners don’t have that knowledge or habit yet, and almost every published study of AI design tools has looked only at professionals."], list: ["Does giving beginner designers a design package improve their AI-generated UI designs?", "Does it improve their confidence in those designs?"] },
        { h: "The design package", p: ["The package gave Claude the product’s real rules, values and coded parts, so it could reuse them instead of guessing the style from a screenshot. It was preloaded in Round 2; participants never opened or edited the files."], rows: [["Rules", "README and design files on how to use the template, components, tokens and icons"], ["Tokens", "Exact values for color and typography instead of guesses"], ["Components", "Real coded parts to reuse, not redraw"], ["Template", "The existing Workflows page for Claude to start from"]] },
        {"h": "Inside the package", "p": ["The package was ten files Claude could read before generating anything: a README with the rules, design tokens for color, type and spacing, coded components and a page template."], "figure": ["img/gen/package.jpg", "Excerpts from the package: README, tokens and the page template", "tall"]},
        { h: "Study design", p: ["Eight graduate students, most studying human-centered design, each did two rounds of the same task in one 30-minute session: improve the visibility of applied filters on the product’s Workflows page. The prompt, screenshot and model were identical in both rounds. The only change was the design package in Round 2."], img: "img/gen/procedure.jpg", nums: [["8", "participants, from early-stage to industry designers"], ["2", "rounds each: screenshot only, then with the package"], ["16", "saved prototype screenshots compared side by side"]], note: "A pilot showed results reflected prompting skill, not the package, so we fixed the prompt with no follow-ups and switched to a color screenshot so participants could judge color. The study was prepared through the course’s human-subjects (IRB) workshop, with verbal consent, coded participant IDs and a dedicated study account." }
      ],
      after: [
        {"h": "Making sense of the sessions", "wide": true, "p": ["We pulled observations from the think-aloud transcripts, ratings and screenshots onto stickies, then clustered them into themes. The clusters became the findings below."], "figure": ["img/gen/affinity.jpg", "Raw evidence on the left, clustered into themes on the right"]},
        { h: "What we found", p: ["We analyzed think-aloud transcripts, ratings and the 16 screenshots, and affinity-mapped observations into four themes."], quotes: [["Claude drifts", "Screenshot only: icons, fonts, tabs and colors changed, even though nobody asked.", "Round 1"], ["Closer to the product", "With the package, all 8 participants saw a closer match to the real product.", "8 of 8"], ["Confidence rose", "All 8 felt more confident in the package-informed prototype.", "8 of 8"], ["Experience matters", "Newer designers missed drift that experienced ones caught, rating drifted designs as nearly identical.", "Participants 7 and 8"]] },
        { h: "What it means", p: ["The design package did the work an experienced designer’s knowledge usually does: it kept the AI inside the product. That matters most for the people least able to supply that knowledge themselves."], rows: [["Set the foundation first", "Give the AI named design tokens with exact values. Round 1, working from a description, drifted most in color, type and icons."], ["Package components and rules", "Supply coded components, a page template and a rule file such as “follow the system first, invent nothing, ask before changing.”"], ["Keep a human in the loop", "Novices’ self-rated fidelity didn’t match what experienced participants saw. Train new designers to check output side by side with a fidelity checklist."]] },
        { h: "Limits and next steps", p: ["This was a small, exploratory study: 8 participants from one program, one task, one product screen, one AI tool, and a fixed round order, so we report patterns rather than statistical significance. Next, we’d test which parts of the package matter by removing one at a time, repeat the study with more participants, counterbalanced order and blind scoring, and compare other AI tools."] }
      ],
      next: ["Another", "#gotmine-ux"]
    },
    "pick-my-plate": {
      title: "Pick My Plate",
      theme: "pmp",
      lede: "A mobile app that helps people, alone or in a group, decide in minutes whether to cook, order delivery or pick up.",
      tagline: "GOOD FOOD. GOOD MOOD.",
      heroPhones: ["img/pmp/v2/group-start.jpg", "img/pmp/v2/home.jpg", "img/pmp/v2/compare.jpg"],
      glance: [["Role", "Prototype design in Figma, design guide, user interviews"], ["Team", "Tasnim Loqman and Darrion Ramjattan"], ["Timeline", "October to December 2026, Intro to HCI"], ["Methods", "Interviews, affinity mapping, personas, usability testing"]],
      outcome: "A high-fidelity prototype of five features, built from six interviews. Both testers found the main screens easy to navigate and called the design “clean,” and we made five changes from what they flagged.",
      sections: [
        { h: "The problem", p: ["Deciding what to eat is a choice most adults face every day. Each option trades off cost, time and effort, and it gets harder with other people who have different budgets, cravings or diets. Once, one of us was ordering with friends and the group took so long that the restaurant closed before anyone ordered.", "Existing apps each cover one piece. DoorDash and Uber Eats handle delivery and pickup, MealMe and FoodBoss compare prices across delivery apps, and recipe apps suggest what to cook. None compare all three side by side, or help a group agree on one plan."], stat: ["40%", "of American adults have food delivered at least once a week, usually when they’re tired, hungry and short on time. National Restaurant Association"] },
        { h: "Research", p: ["We ran six semi-structured phone interviews, 15 to 30 minutes each, in October 2026, and I interviewed three of the six participants. We asked about a recent meal decision, deciding in groups, fees, groceries and cooking, and the apps people use."], nums: [["3 of 6", "order out three or more times a week"], ["5 of 6", "pay for a delivery subscription"], ["$15–30", "for a typical solo meal"], ["6 of 6", "have regretted a meal"]], note: "Limitations: every participant was in their twenties, and most live around New York, where food options are dense." },
        { h: "What we heard", p: ["We grouped interview notes into an affinity diagram with eight themes. Four shaped the design most."], quotes: [["We order out when we’re tired, rushed or really hungry", "“I don’t want to put the little bit of energy I have left into cooking.”", "Participant 1"], ["Carts get dropped when cravings fade or there are too many options", "“I’ve got like 10 carts open right now.”", "Participant 5"], ["In groups, someone picks and someone else gives in", "“Sometimes you end up getting the short end of the stick.”", "Participant 2"], ["Regret comes from health, waste or disappointing food", "“More often than not I regret meals I get from outside.”", "Participant 2"]] },
        {"h": "Affinity mapping", "wide": true, "p": ["Darrion and I put every interview note on a sticky and sorted them until the themes held: why people order out, how they pick a place, why they abandon an order, and what makes ordering with others hard. A second pass covered grocery habits, regretted meals, nearby pickup and app choice."], "gallery": {"cols": 2, "items": [["img/pmp/affinity-1.jpg", "First pass: why people order out, where from, why they don’t, and ordering with others"], ["img/pmp/affinity-2.jpg", "Second pass: grocery habits, meals they regret, nearby pickup and app choice"]]}},
        {"h": "Personas", "p": ["Layla and Cole turned those themes into two people to design for: a medical student too worn out after clinic shifts to cook, and an art student tired of his roommates debating dinner every night."], "gallery": {"cols": 2, "items": [["img/pmp/persona-layla.jpg", "Persona: Layla, medical student, 24"], ["img/pmp/persona-cole.jpg", "Persona: Cole, art student, 22"]]}},
        { h: "User needs", p: ["Those themes became six prioritized needs. The bars show how many of the six participants each one came up with."], bars: { of: 6, rows: [["Get a meal quickly when tired or short on time", 6], ["Keep the cost of ordering down", 6], ["Agree on a meal as a group without anyone losing out", 6], ["Trust that food will be worth the price", 5], ["Decide quickly without endless scrolling", 3], ["Make choices they won’t regret", 2]] } },
        { h: "The gap", p: ["Delivery apps offer delivery and pickup but only collect orders: they don’t match each person’s diet, budget and time, and they never suggest cooking. Price-comparison apps compare across delivery apps, then stop. Pick My Plate is the one option that matches each person and covers cooking and ordering together."], gap: { top: "Matches each person’s diet, budget and time", bottom: "Just collects orders", left: "Cooking or ordering", right: "Cooking and ordering", dots: [["DoorDash, Uber Eats, Grubhub", 30, 72], ["MealMe, FoodBoss", 26, 84]], me: ["Pick My Plate", 74, 24] } }
      ],
      proto: {
        title: "The prototype, in motion",
        intro: "Five features, each answering one need from the research. Pick a feature to watch its flow play through.",
        link: "https://www.figma.com/design/NhVLZkCdyFsQfJQGgrcHPH/Intro-HCI---Pick-my-Plate-Prototype?node-id=0-1",
        features: [
          { t: "Tonight’s Decision", d: "Home skips the feed of restaurants and asks a short check-in: craving, eat-by time, up for cooking or too tired, budget and number of people. It returns three options, with the best one largest.", n: "Answers: decide fast when tired. Pain point: endless scrolling.", f: [["img/pmp/v2/home.jpg", "Check in: people, craving, how soon, budget", 1], ["img/pmp/v2/home-results.jpg", "Get your three best options tonight", 1]] },
          { t: "Group Match", d: "Everyone adds their own time, cuisine, budget, method and diet. A waiting screen shows who’s ready, then the app shows one best match with why it works for each person.", n: "Answers: agree as a group. Pain point: someone always compromises.", f: [["img/pmp/v2/group-start.jpg", "Pick a saved group or invite people by link", 1], ["img/pmp/v2/group-prefs.jpg", "Add your own wait time, cuisine, budget and diet", 1], ["img/pmp/v2/group-wait.jpg", "Wait while everyone adds preferences", 1], ["img/pmp/v2/group-ready.jpg", "Everyone’s ready: the group’s matches are in", 1], ["img/pmp/v2/group-match.jpg", "See the best match, and why it works for each person", 1]] },
          { t: "Arrive By Map", d: "Nearby restaurants appear as pins with their delivery or pickup time, and the fastest is shaded dark green. Pull up the list to see every place sorted by time, with ratings.", n: "Answers: eat fast when tired. Pain point: apps hide what’s close.", f: [["img/pmp/v2/map.jpg", "Toggle pickup or delivery and scan the nearest, fastest places", 1]] },
          { t: "Compare a Dish", d: "Search one dish and see its price, time and rating at every nearby restaurant at once, instead of opening menu after menu.", n: "Answers: spend less, scroll less. Pain point: fees, markups and slow comparisons.", f: [["img/pmp/v2/compare.jpg", "Search a dish or tap a recent one", 1], ["img/pmp/v2/compare-results.jpg", "Compare price, time and rating side by side", 1]] },
          { t: "Profile", d: "Your usual time, budget, diet and nutrition priorities pre-fill Home and Group Match. A receipt scan logs what’s already in your kitchen, so the app can suggest cooking.", n: "Answers: no regrets. Pain point: forgetting food already at home.", f: [["img/pmp/v2/profile.jpg", "Save your usuals once, and every screen pre-fills them", 1]] }
        ]
      },
      after: [
        { h: "Visual design", p: ["Deep green paired with peach and cream: the green recalls fresh herbs, and the warm tones feel appetizing, like a printed menu."], swatches: ["#0C3107", "#FFDCBD", "#FFF1E4"], type: [["What’s for dinner?", "Alegreya", "Alegreya: headings, warm like a menu"], ["HOW SOON?", "Jost", "Jost: subheadings"], ["Within 30 min, by 8:34", "Inter", "Inter: small text"]], rows: [["Fewer, clearer choices", "Home shows only three options, and Group Match shows one best match."], ["Recognition over recall", "Illustrated cuisine buttons, and Profile pre-fills your usual answers."], ["A familiar model", "The map uses the pins, zoom and taps people know from other map apps."], ["Visibility of system status", "The waiting screen shows who’s ready and who’s still choosing."], ["Consistency and feedback", "The same sliders and steppers everywhere, and selections turn dark green."]] },
        {"h": "How the design evolved", "wide": true, "p": ["The prototype changed a lot between our first drafts and the version we tested, and again after testing. These are the screens side by side, earliest first."], "evolve": [{"t": "Group preferences: from a wall of buttons to a few clear controls", "d": "Our first draft put every option on screen as a button. It was complete but slow to scan, and nothing showed a range. The second draft swapped time and budget to sliders and collapsed cuisine and dish type into single fields. The final screen keeps the slider, adds a 5-minute stepper for exact wait times, lists cuisines as one clear choice, and brings in the back button and bottom navigation.", "steps": [["img/pmp/v2/draft-1.jpg", "Every option as a button", "First draft"], ["img/pmp/v2/draft-3.jpg", "Sliders for time and budget", "Second draft"], ["img/pmp/v2/group-prefs.jpg", "Wait-time stepper, cuisine list, back button and nav", "Final"]]}, {"t": "Compare: one dish, a clearer name", "d": "Testers read “Compare Dishes” as comparing different dishes. We renamed it “Compare a Dish”, added a back button, and moved results into one list per restaurant with the price of each version of the dish.", "steps": [["img/pmp/v2/old-compare.jpg", "“Compare Dishes”", "Before testing"], ["img/pmp/v2/compare.jpg", "Renamed “Compare a Dish”, with a back button", "After testing"], ["img/pmp/v2/compare-results.jpg", "Suggestions while typing, then best matches by restaurant", "After testing"]]}, {"t": "Groups you can actually manage", "d": "Testers wanted to change a group after making it. Each saved group now opens a sheet to edit it, add or remove people, or delete it, and deleting asks for confirmation and says members won’t be notified.", "steps": [["img/pmp/v2/group-start.jpg", "Saved groups, each with a menu", "Start"], ["img/pmp/v2/group-options.jpg", "Edit, add or remove people, delete", "New after testing"], ["img/pmp/v2/group-edit.jpg", "Rename and edit members", "New after testing"], ["img/pmp/v2/group-delete.jpg", "Confirm before deleting", "New after testing"]]}, {"t": "Time that fits real plans", "d": "One-minute steps felt too fine. Home now offers ASAP, 30 minutes, 1 hour or Custom, and Custom opens a simple grid of ready-by times.", "steps": [["img/pmp/v2/home.jpg", "How soon: ASAP, 30 min, 1 hour, Custom", "After testing"], ["img/pmp/v2/custom-time.jpg", "Pick a ready-by time", "New after testing"]]}]},
        { h: "Testing and edits", p: ["Two people tested the prototype. They found the main screens easy to understand and liked the clean menus, icon art and Home layout. Here’s what they flagged and what we changed."], changes: [["“Some buttons felt redundant.”", "Made buttons consistent and removed the redundant ones"], ["The profile button and back button didn’t match what they expected", "Profile now lives only in the bottom navigation, and back buttons were added"], ["Wanted to edit and delete groups", "Groups can now be edited and deleted"], ["“Compare Dishes” sounded like comparing different dishes", "Renamed it “Compare a Dish”"], ["One-minute time steps were too small", "Added a custom time option"]] },
        { h: "What I’d do next", p: ["Interview a wider group, including rural areas and a wider age range, and test the updated prototype. Then explore reviews grouped by portion, taste and value, the healthy-food filter one tester asked for, and a pre-checkout reminder that flags food already at home without being annoying."] }
      ],
      next: ["Pinterest Screenshot Search", "#pinterest"]
    },

    "pinterest": {
      title: "Pinterest Screenshot Search",
      theme: "pin",
      lede: "Three connected features that help Pinterest users reorganize what they’ve saved, and find the original Pin behind a screenshot.",
      tagline: "SAVING IS EASY. NOW FINDING IT AGAIN IS TOO.",
      heroPhones: ["img/pin/cleanup-review.jpg", "img/pin/search-found.jpg", "img/pin/qb-tray.jpg"],
      glance: [["Role", "Research, design of Screenshot Search and Screenshot Cleanup, usability testing"], ["Team", "Tasnim Loqman and Dahlia Wilson"], ["Timeline", "October to December 2026, Intro to UX"], ["Methods", "Seven interviews, thematic analysis, personas, think-aloud testing"]],
      outcome: "In think-aloud testing, all 15 task attempts were completed, 14 without help, and 3 of 5 participants said they’d use Screenshot Search. Every flow was then revised from what participants flagged.",
      sections: [
        { h: "Meet Aliya", p: ["Aliya is planning a wedding. Her camera roll is full of screenshots of dresses, flowers and hair ideas, and her Pinterest boards are full, with Pins in the wrong places. A week before the wedding, she finds the perfect centerpiece screenshot: no link, no shop, no source."], big: "Saving is easy. Finding it again is not." },
        { h: "Research", p: ["We wanted to understand how Pinterest users save, organize and revisit content, and where managing saved Pins gets hard. We ran seven one-on-one semi-structured interviews with Pinterest users aged 22 to 31, in person or over a call."], nums: [["4 of 7", "save Pins without a specific plan"], ["5 of 7", "screenshot or download Pins to share or make moodboards"], ["7 of 7", "return to saved Pins for events, shopping or projects"], ["5 of 7", "have older Pins that no longer fit their interests"]], note: "Limitations: a small sample recruited through personal connections, mostly 22-year-olds, describing their own habits rather than being observed." },
        {"h": "Personas", "p": ["Two personas kept our decisions grounded in what we heard: Aliya, who saves wedding ideas and loses track of where they came from, and Jaafar, who saves constantly but rarely sorts."], "gallery": {"cols": 2, "items": [["img/pin/persona-aliya.jpg", "Persona: Aliya, 22"], ["img/pin/persona-jaafar.jpg", "Persona: Jaafar, 22"]]}},
        { h: "User needs", p: ["We prioritized four needs based on whether participants described a real difficulty, and how often it came up."], list: ["Reorganize saved Pins and make changes to boards more easily", "Keep a Pin’s original source when sharing images or making visual collections", "Fix content saved to the wrong board", "Find a specific saved Pin without unnecessary searching"], big: "How might we make it easier to reorganize saved Pins and keep track of where saved images came from?" },
        {"h": "Sketches", "wide": true, "p": ["We sketched each feature on paper before building anything in Figma, then carried the flows that held up into the prototype."], "gallery": {"cols": 5, "items": [["img/pin/sketch-search-1.jpg", "Screenshot Search starts from Your Saves"], ["img/pin/sketch-search-2.jpg", "Choose a screenshot from your camera roll"], ["img/pin/sketch-search-3.jpg", "Original Pin found, with similar Pins if it’s not the one"], ["img/pin/sketch-cleanup.jpg", "Screenshot Cleanup: match, review, save and free up space"], ["img/pin/sketch-quickboard.jpg", "Quick Board: drag Pins straight into a board"]]}}
      ],
      proto: {
        title: "Three features, in motion",
        intro: "Screenshot Search and Screenshot Cleanup were my flows; Quick Board was Dahlia’s. Pick one to watch it play through.",
        link: "https://www.figma.com/design/ZgC5XVTx9itLvCDePulCAS/Intro-UX---Pinterest-Prototype?node-id=2-6",
        features: [
          { t: "Screenshot Search", d: "Starting from “Search your saved ideas,” you pick a screenshot and Pinterest finds the original Pin, with similar Pins below. You choose which photos it can see, and nothing is saved until you tap.", n: "Problem: screenshots lose their link to the original Pin.", f: [["img/pin/search-boards.jpg", "Tap the photo icon in Search your saved ideas", 1], ["img/pin/search-access.jpg", "Choose how much photo access to give: only photos you pick are searched", 1], ["img/pin/search-pick.jpg", "Pick the screenshot to search", 1], ["img/pin/search-found.jpg", "See the original Pin first, and save it to a board", 1], ["img/pin/search-saved.jpg", "A confirmation shows where it was saved, with Undo", 1]] },
          { t: "Screenshot Cleanup", d: "When five or more new Pinterest screenshots pile up, a dismissable prompt offers to match them all at once. You review every match and board on one screen, and your screenshots are never deleted.", n: "Problem: participants screenshot Pins to share and make moodboards, then lose the source.", f: [["img/pin/cleanup-prompt.jpg", "A gentle prompt: 5 Pinterest screenshots in your photos", 1], ["img/pin/cleanup-access.jpg", "A clear permission step: only screenshots are used, nothing is deleted", 1], ["img/pin/cleanup-matching.jpg", "Progress while each screenshot is matched", 1], ["img/pin/cleanup-review.jpg", "Review every match and board, then save them all at once", 1]] },
          { t: "Quick Board", d: "Collect a batch of Pins in a temporary tray, then move, save or download them in one action. The Save button names the board and the count, so you see the result before you confirm.", n: "Problem: reorganizing and moving saved Pins was frustrating, especially on desktop.", f: [["img/pin/qb-tray.jpg", "Tap Pins to collect them in a temporary tray", 1], ["img/pin/qb-save.jpg", "Choose a board: Save 4 Pins to Room Decor", 1], ["img/pin/qb-done.jpg", "Saved in one action, with a check-mark animation", 1]] }
        ]
      },
      after: [
        { h: "Design principles", rows: [["Users stay in control", "Nothing saves without a tap. Photos are never deleted or changed."], ["Give users a choice", "Every tool is optional and works with one board or many."], ["Extend, don’t replace", "Stay consistent with Pinterest’s existing features, colors and type."], ["One clear action", "The main action is Pinterest red. Everything else is gray."]] },
        { h: "Why these choices", p: ["A few of the decisions behind my two flows, and what we chose them over."], rationale: [["Pinterest starts Cleanup with a prompt after 5+ new screenshots, at most weekly", "Screenshots pile up unnoticed, and a prompt helps without nagging", "A button users must remember, or a banner every visit"], ["Match every screenshot in one pass, with one Save", "Speed matters for a backlog, and one quick check stops wrong-board saves", "Saving each Pin separately"], ["Never delete screenshots", "A wrong match could erase the only copy, and deleting photos feels invasive", "“Free up your camera roll?”"], ["The user picks which photos to search", "It leaves the choice with them and reduces privacy concerns", "Automatically searching every new screenshot"], ["Original Pin first, similar Pins below", "It follows Pinterest’s own layout and makes the exact match obvious", "Mixing the exact match into lookalikes"]] },
        { h: "Testing", p: ["Five participants who use Pinterest tried three tasks each while thinking aloud, then debriefed on what they preferred."], nums: [["15/15", "task attempts completed, 14 without help"], ["6", "errors logged: none in Screenshot Search"], ["3 of 5", "would use Screenshot Search; the other 2 picked Quick Board"]], quotes: [["Trust", "“I would want to know exactly what it’s doing with them.”", "3 of 5 raised privacy or deletion worries"], ["Clutter", "“Some of these buttons aren’t really needed.”", "Duplicate close buttons"], ["Clarity", "“Is it saving my picture, or just using it to find other pictures?”", "No clear confirmation after saving"]] },
        {"h": "From sketch to tested design", "wide": true, "p": ["Each feature started as a paper sketch, became a clickable prototype, and was revised after five usability tests. Red tags mark what changed because of testing."], "evolve": [{"t": "Screenshot Search", "d": "The sketches explored where search should live and how a match is shown. In testing, people weren’t sure whether their photo was saved or only used to search, and nothing confirmed a save. So we added a photo-access step with limited access, labeled the picker “only used to search, never saved”, and added a “Saved to [board]” message with Undo.", "steps": [["img/pin/sketch-search-1.jpg", "Where search lives", "Sketch"], ["img/pin/sketch-search-3.jpg", "Showing the original Pin first", "Sketch"], ["img/pin/evo/se-after-access.jpg", "A photo-access step: full, selected photos or none", "Changed after testing"], ["img/pin/evo/se-picker.jpg", "“Only used to search, never saved”", "Changed after testing"], ["img/pin/evo/se-after-saved.jpg", "A saved message with Undo and View", "Changed after testing"]]}, {"t": "Screenshot Cleanup", "d": "Three of five testers worried about photo access and deletion, and choosing a board for every screenshot was tedious. The permission sheet was rebuilt to explain why and offer limited access, a progress screen now shows matching, “Send all to one board” handles the batch, and the last screen says the screenshots are still in Photos.", "steps": [["img/pin/sketch-cleanup.jpg", "The cleanup flow on paper", "Sketch"], ["img/pin/evo/cl-access.jpg", "Rebuilt permission sheet: why, limited access, never deleted", "Changed after testing"], ["img/pin/evo/cl-after-matching.jpg", "A progress bar while matching", "Changed after testing"], ["img/pin/evo/cl-after-review.jpg", "Send all to one board", "Changed after testing"], ["img/pin/evo/cl-after-done.jpg", "“Your screenshots are still in Photos”", "Changed after testing"]]}, {"t": "Quick Board", "d": "Testers found two Quick Board buttons and weren’t sure the board was temporary. The revised flow keeps one button beside the filter, drops the buggy Select All, explains that the tray is a holding space, and names the board and count on the Save button.", "steps": [["img/pin/sketch-quickboard.jpg", "Collecting Pins in a tray", "Sketch"], ["img/pin/evo/qb-2.jpg", "Tray with one Quick Board button", "Final"], ["img/pin/evo/qb-1.jpg", "Save names the board: “Save 4 Pins to Room Decor”", "Final"], ["img/pin/evo/qb-after-flow.jpg", "Revised flow: browse, build, save, confirm", "Changed after testing"]]}]},
        { h: "What I changed", p: ["The changes to my two flows after testing."], changes: [["No photo-access prompt in Search", "Added a photo-access step: full access, selected photos only, or don’t allow"], ["Duplicate close buttons", "One close button on every screen, with extra back and Cancel buttons removed"], ["Searching versus saving was unclear", "“Only used to search, never saved” on the picker, and the button now says Save Pin"], ["No confirmation after saving", "A “Saved to [board]” message with the Pin, Undo and View"], ["Worried about photo access and deletion in Cleanup", "A rebuilt permission sheet that explains why, offers limited access, and says photos are never deleted"], ["Picking a board for every screenshot", "“Send all to one board,” with per-Pin choices still available"], ["Unsure if screenshots were deleted", "The final screen says your screenshots are still in Photos"]] },
        { h: "What I learned", p: ["Trust comes first: say exactly what happens to people’s photos. Fewer buttons and clearer labels did more than new features. And test, revise, then test again: the revised flows haven’t had a second round of testing yet, and that’s the next step."] }
      ],
      next: ["Context Scaffolding in AI-Assisted UX Design", "#genui"]
    },

    "paper-boats": {
      sec: "play",
      title: "Paper Boats",
      theme: "boats",
      lede: "An interactive storytelling website inspired by Rabindranath Tagore’s poem, where readers choose their own path. I wrote, illustrated, animated and coded it from scratch.",
      tagline: "DAY BY DAY I FLOAT MY PAPER BOATS",
      cover: "img/paper-boats/1.jpg",
      glance: [["Role", "Writing, illustration, animation and code"], ["Course", "ARS 327, Web Design and Culture: final project"], ["Format", "Branching story with multiple paths and endings"], ["Tools", "HTML, CSS, JavaScript, p5.js"]],
      outcome: "A working, reader-driven website: a classic poem turned into a story you move through, with original art and animation in every scene.",
      sections: [
        { h: "The idea", p: ["Tagore’s Paper Boats is a short poem about a child sending paper boats downstream with their name written on them. I wanted readers to do more than read it: to choose where the story goes."] },
        { h: "Writing the story", p: ["I wrote my own adaptation of the poem and structured it as a branching narrative, so each choice leads to a different path and ending."] },
        { h: "Illustration and motion", p: ["Every scene uses original illustrations I made for the project, brought to life with animation."] },
        { h: "Building it", p: ["I coded the site from scratch in HTML, CSS and JavaScript, using the p5.js creative coding library for drawing, animation and interaction."] }
      ],
      scenes: ["img/paper-boats/1.jpg", "img/paper-boats/2.jpg", "img/paper-boats/3.jpg", "img/paper-boats/4.jpg", "img/paper-boats/5.jpg", "img/paper-boats/6.jpg", "img/paper-boats/7.jpg", "img/paper-boats/8.jpg"],
      next: ["Back to the Gallery", "#play"]
    },

    "another": {
      "sec": "design",
      "title": "GotMine by Another",
      "theme": "another",
      "lede": "As a Design Intern at Another, I’ve helped launch GotMine, the company’s social commerce app, across every touchpoint: UX for new features, emails, social, and the invitations, signage and styling for its New York events.",
      "tagline": "CREATORS, COMMERCE & WHAT’S NEXT",
      "cover": "img/work/another.jpg",
      "coverAlt": "GotMine event table, text-to-buy screen and App Store preview",
      "glance": [
        [
          "Role",
          "Design Intern, Sept 2026 – present"
        ],
        [
          "Company",
          "Another, launching its consumer platform GotMine"
        ],
        [
          "Events",
          "A panel, an industry expert dinner, a Coffee Club and the holiday party"
        ],
        [
          "Work",
          "Events, email, social and print design"
        ]
      ],
      "outcome": "One visual system of navy, cream, serif type and yellow buttons, carried from the first invite and email to the signs in the room and the screens in the app.",
      "sections": [
        {
          "h": "By the numbers",
          "nums": [
            [
              "+79%",
              "Instagram followers, from 128 to 229"
            ],
            [
              "5x",
              "weekly Instagram reach, from 692 to 3,428 accounts at its peak"
            ],
            [
              "+22%",
              "active email subscribers, from 10,949 to 13,353"
            ],
            [
              "55%+",
              "average email open rate across GotMine campaigns"
            ],
            [
              "+20%",
              "GotMine public subscribers, from 2,821 to 3,390"
            ],
            [
              "$2,800",
              "Dior bag sold during the Black Friday drop I designed the email for"
            ]
          ],
          "numCols": 3,
          "note": "GotMine company metrics, October 4 to November 28, 2026, while I designed its social, email and event materials."
        },
        {
          "h": "The Future of Social Commerce",
          "wide": true,
          "p": [
            "GotMine’s first in-person event was a panel on creators, commerce and what’s next. I helped plan and decorate the space, turning the brand into a warm room for networking and conversation: taper candles, soft florals and generous food displays for an editorial feel, with branded signage carrying the identity throughout.",
            "I designed the signage from the first invite to the room itself. The Instagram Story invitation introduced the title, three panelists and key details. On site, welcome signs, QR code signs and a table banner inviting guests to “Join the Fun and Score Big” guided people through the space, tied together by an oversized GotMine monogram, the navy palette and a sponsor footer."
          ],
          "gallery": {
            "slides": true,
            "per": 3,
            "ratio": "3/4",
            "items": [
              [
                "img/another/17.jpg",
                "Instagram Story invitation with the three panelists"
              ],
              [
                "img/another/16.jpg",
                "Welcome sign with QR code at the entrance"
              ],
              [
                "img/another/12.jpg",
                "Table banner: Join the Fun and Score Big"
              ],
              [
                "img/another/14.jpg",
                "The panel in conversation"
              ],
              [
                "img/another/13.jpg",
                "Food display I helped style"
              ],
              [
                "img/another/event-team.jpg",
                "Setting up the florals before guests arrived"
              ]
            ]
          }
        },
        {
          "h": "More GotMine gatherings",
          "wide": true,
          "p": [
            "Beyond the panel, I designed invitations, menus and signage for GotMine’s smaller events and for Another’s holiday party."
          ],
          "events": [
            {
              "img": "img/another/dinner-invite.jpg",
              "imgs": [
                "img/another/dinner-invite.jpg",
                "img/another/dinner-menus-sq.jpg"
              ],
              "kind": "Dinner",
              "name": "Industry Expert Dinner",
              "what": "A gathering for industry innovators: a navy invite with hand-drawn candles, florals and a table set with a monogrammed GotMine napkin, then a menu and drinks list to match. Swipe to see both."
            },
            {
              "img": "img/another/24.jpg",
              "kind": "Gathering",
              "name": "GotMine Coffee Club",
              "what": "For the inaugural gathering, a more casual approach: handwritten-style type, a yellow checkered tablecloth and a coffee cup wearing the GotMine monogram."
            },
            {
              "img": "img/another/holiday-invite.jpg",
              "kind": "Holiday party",
              "name": "Friends of Another Holiday Party",
              "what": "A shimmering navy invitation, plus recipe cards for the night’s two signature drinks."
            }
          ]
        },
        {
          "h": "Moodboards",
          "wide": true,
          "p": [
            "To define each event’s atmosphere before designing, I made moodboards of signage, table settings, florals, food displays and gifting ideas, annotating the references so the inspiration turned into a clear direction."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/another/22.jpg",
                "Signage, place cards and gifting"
              ],
              [
                "img/another/23.jpg",
                "Florals and table settings"
              ],
              [
                "img/another/25.jpg",
                "Desserts, food displays and place settings"
              ]
            ]
          }
        },
        {
          "h": "Holiday gifting",
          "wide": true,
          "p": [
            "For the holidays I designed The Times at Another, a four-page tabloid for the team and partners. It opens with the year in review and a letter from the CEO, adds an off-price retail outlook, a word search and a crossword, introduces GotMine in What’s to Come, and closes with industry trends and a teammate’s favorite holiday cookie recipe.",
            "Alongside it, recipe cards for the holiday party’s two signature drinks, Winter Wonderland Cocoa and Midnight Peppermint Bliss, in the same scalloped navy and cream."
          ],
          "gallery": {
            "cols": 2,
            "items": [
              [
                "img/another/news-1.jpg",
                "Front page and the Holiday Hunt puzzles"
              ],
              [
                "img/another/news-2.jpg",
                "What’s to Come, featuring GotMine, and Another Joyful Whisper"
              ],
              [
                "img/another/holiday-cocoa.jpg",
                "Recipe card: Winter Wonderland Cocoa"
              ],
              [
                "img/another/holiday-peppermint.jpg",
                "Recipe card: Midnight Peppermint Bliss"
              ]
            ]
          }
        },
        {
          "h": "Email campaigns",
          "wide": true,
          "p": [
            "I designed GotMine’s marketing emails, each with its own goal: an exclusive Starface drop, a pre-loved designer handbag giveaway, introducing the app, a Black Friday first look at a Dior drop, the newest creators and curators, and big launch news.",
            "A consistent system of navy-to-cream gradient headers, serif headlines and rounded yellow buttons kept the campaigns cohesive, while each layout adapted to its content and nudged readers to subscribe, sign up or become a creator."
          ],
          "gallery": {
            "row": true,
            "h": 430,
            "items": [
              [
                "img/another/email-1.jpg",
                "Starface drop"
              ],
              [
                "img/another/email-2.jpg",
                "Designer handbag giveaway"
              ],
              [
                "img/another/email-3.jpg",
                "Meet the GotMine app"
              ],
              [
                "img/another/email-4.jpg",
                "Black Friday Dior drop"
              ],
              [
                "img/another/email-5.jpg",
                "Meet the latest creators"
              ],
              [
                "img/another/email-6.jpg",
                "Big news: new brands"
              ],
              [
                "img/another/email-7.jpg",
                "Subscribe to the latest curators"
              ]
            ]
          }
        },
        {
          "h": "From inbox to subway platform",
          "wide": true,
          "p": [
            "To take the handbag giveaway off the screen, I designed an oversized, phone-shaped sign, photographed on a New York City subway platform and shared on GotMine’s Instagram. Three quick steps, a big QR code and the vintage bags up for grabs, in the same navy, serif and yellow as the giveaway emails."
          ],
          "gallery": {
            "row": true,
            "items": [
              [
                "img/another/giant-phone.jpg",
                "The finished sign, life size"
              ],
              [
                "img/another/03.webp",
                "The phone-shaped giveaway design"
              ],
              [
                "img/another/04.jpg",
                "On the subway platform, as posted to Instagram",
                "https://www.instagram.com/p/DfGGe_fyJgc/"
              ]
            ]
          }
        },
        {
          "h": "Instagram templates",
          "wide": true,
          "p": [
            "Reusable templates that introduce the creators, curators and brands joining GotMine. My first version was one creator intro post followed by deal posts. I reworked it into a scrapbook-style system with two series, one for curators and one for brands: an introduction, then picks or products, then a call to subscribe. The team keeps posting from them by swapping in new photos, names and products."
          ],
          "stages": [
            {
              "tag": "First iteration",
              "t": "One intro post, then deal posts",
              "d": "A “Meet Tasnim!” intro followed by posts showing each product’s original and GotMine price.",
              "items": [
                [
                  "img/another/first-1.jpg",
                  "Creator intro"
                ],
                [
                  "img/another/first-2.jpg",
                  "Deal post: Larroude"
                ],
                [
                  "img/another/first-3.jpg",
                  "Deal post: Starface"
                ],
                [
                  "img/another/first-4.jpg",
                  "Deal post: Seven Moods"
                ]
              ]
            },
            {
              "tag": "Final",
              "t": "Curator series",
              "d": "A scrapbook-style system: an intro page, then the curator’s picks, ending with their page on GotMine.",
              "items": [
                [
                  "img/another/cur-1.jpg",
                  "Meet the curator"
                ],
                [
                  "img/another/cur-2.jpg",
                  "Go-to museum outfit"
                ],
                [
                  "img/another/cur-3.jpg",
                  "What’s in the makeup bag"
                ],
                [
                  "img/another/cur-4.jpg",
                  "Everyday bags"
                ],
                [
                  "img/another/cur-5.jpg",
                  "Glow routine"
                ],
                [
                  "img/another/cur-6.jpg",
                  "Subscribe on GotMine"
                ]
              ]
            },
            {
              "tag": "Final",
              "t": "Brand series",
              "d": "The same system for brands: an introduction, the best pieces, and a call to subscribe.",
              "items": [
                [
                  "img/another/brand-1.jpg",
                  "Introducing Larroude"
                ],
                [
                  "img/another/brand-2.jpg",
                  "Boots of the season"
                ],
                [
                  "img/another/brand-3.jpg",
                  "Most loved"
                ],
                [
                  "img/another/brand-4.jpg",
                  "Recommendations for a night out"
                ],
                [
                  "img/another/brand-5.jpg",
                  "Subscribe to Larroude on GotMine"
                ]
              ]
            }
          ]
        },
        {
          "h": "Product UX",
          "p": [
            "I also designed product UX for the app: the creator page, partner collaboration, a price notifier and live bidding."
          ],
          "link": [
            "See my UX work at Another",
            "#gotmine-ux"
          ]
        }
      ],
      "next": [
        "Bengalis Unite",
        "#bengalis-unite"
      ]
    },
    "gotmine-ux": {
      "title": "Another",
      "theme": "another",
      "lede": "As a Design Intern at Another, I design product UX for GotMine, its social commerce app, working from PRDs with the product manager and engineers: a creator page that shaped the live app, plus features that are still on the way.",
      "tagline": "DESIGN INTERN, ANOTHER",
      "cover": "img/work/another.jpg",
      "coverAlt": "GotMine event table, text-to-buy screen and App Store preview",
      "glance": [
        [
          "Role",
          "Design Intern, Sept 2026 – present"
        ],
        [
          "Product",
          "GotMine, a social commerce app by Another"
        ],
        [
          "Team",
          "Product manager, engineers and the design team"
        ],
        [
          "Work",
          "Creator page, partner collaboration, a price notifier, live bidding"
        ]
      ],
      "outcome": "A creator page concept whose structure and visual direction carried into the live app, and UX for upcoming features, shaped with product and engineering from the first PRD.",
      "sections": [
        {
          "h": "How I work",
          "p": [
            "Each feature starts with a PRD from our product manager. I work through the requirements, research how existing platforms handle the same problem, and map the flow before designing any screens. Then I review the designs with the PM and engineers, adjust for what’s feasible to build, and hand off."
          ],
          "rows": [
            [
              "Read the PRD",
              "Break the product requirements into user goals, edge cases and open questions for the PM"
            ],
            [
              "Research",
              "Study how existing commerce, resale and shopping platforms handle the same flow, the visual patterns users already know, and where GotMine can stand apart"
            ],
            [
              "Map the flow",
              "Lay out every step and state in Figma before moving to screens"
            ],
            [
              "Review and iterate",
              "Walk the PM and engineers through the designs, then revise for scope and feasibility"
            ],
            [
              "Hand off",
              "Prepare final screens and states for development"
            ]
          ]
        },
        {
          "h": "Creator page",
          "wide": true,
          "p": [
            "I designed a concept for GotMine’s creator page, and its influence shows in the live app. My design set the structure of the profile header: a circular profile image, a serif display name and handle, and the actions grouped beside them. The live app carries that hierarchy forward, along with the navy, cream and serif system."
          ],
          "evolve": [
            {
              "t": "From concept to live app",
              "d": "My first iteration laid out a creator’s page: the profile header with Subscribe and Share, then current, upcoming and past drops. The live app keeps the same header structure: a circular photo, the serif name and handle, and the actions grouped beside them.",
              "steps": [
                [
                  "img/another/18.jpg",
                  "A creator’s own page: header, Subscribe and Share, creator drops",
                  "First iteration"
                ],
                [
                  "img/another/live-profile.jpg",
                  "The live app today",
                  "Live app"
                ]
              ]
            }
          ]
        },
        {
          "h": "Partner collaboration: the brief and research",
          "wide": true,
          "p": [
            "The PRD called for a way for brands and curators to find each other, request to work together, send product samples and track every request’s status. Before designing, I studied how creator-partnership tools such as Shopify Collabs, GRIN, CreatorIQ and ShopMy handle discovery: how they search and filter creators, what a profile card shows, and how a brand reaches out."
          ],
          "gallery": {
            "cols": 4,
            "items": [
              [
                "img/another/pr-shopify.jpg",
                "Shopify Collabs"
              ],
              [
                "img/another/pr-grin.jpg",
                "GRIN"
              ],
              [
                "img/another/pr-creatoriq.jpg",
                "CreatorIQ"
              ],
              [
                "img/another/pr-shopmy.jpg",
                "ShopMy"
              ]
            ]
          }
        },
        {
          "h": "Exploring layouts",
          "wide": true,
          "p": [
            "I mapped the flow first, then tried several ways to browse partners: profile cards against dense lists, and niche filters as chips under the search bar, chips beside it, or a dropdown. I reviewed the options with the PM and engineers, and the final design uses profile cards for browsing, with both card and list views for sample requests."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/another/partner-flow-blur.jpg",
                "The initial flow map"
              ],
              [
                "img/another/p-v1-blur.jpg",
                "Cards, with niche chips under search"
              ],
              [
                "img/another/p-v2-blur.jpg",
                "List, with a niche dropdown"
              ],
              [
                "img/another/p-v3-blur.jpg",
                "List, with chips beside search"
              ],
              [
                "img/another/p-circle-v1-blur.jpg",
                "Compact circle cards"
              ],
              [
                "img/another/p-square-v3-blur.jpg",
                "Compact square cards"
              ]
            ]
          },
          "note": "Unreleased: names and details are blurred."
        },
        {
          "h": "Partnership requests",
          "wide": true,
          "p": [
            "The request popup went through four versions. The first asked for a lot up front: curator details, social links, past campaigns, a personal introduction and a collaboration idea. Each round cut it down until the essentials fit in one compact view, with the personal note optional."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/another/p-req-v1-blur.jpg",
                "Version 1: everything up front"
              ],
              [
                "img/another/p-req-v4-blur.jpg",
                "Version 4: compact, note optional"
              ],
              [
                "img/another/p-brand-request-blur.jpg",
                "Final: a brand requesting a partnership"
              ]
            ]
          },
          "note": "Unreleased: names and details are blurred."
        },
        {
          "h": "Samples, from both sides",
          "wide": true,
          "p": [
            "The final flows cover both perspectives. Curators browse brands and request samples from a brand’s shared inventory. Brands see every sample request, approve or decline it and mark it shipped, and both sides get a notification at each step."
          ],
          "gallery": {
            "cols": 2,
            "items": [
              [
                "img/another/p-brand-browse-blur.jpg",
                "Brand view: browsing curators"
              ],
              [
                "img/another/p-curator-browse-blur.jpg",
                "Curator view: browsing brands"
              ],
              [
                "img/another/p-curator-sample-popup-blur.jpg",
                "Curators request a sample from shared inventory"
              ],
              [
                "img/another/p-brand-samples-blur.jpg",
                "Brands approve and track sample requests"
              ],
              [
                "img/another/p-brand-notifs-blur.jpg",
                "Notifications for every status change"
              ]
            ]
          },
          "note": "Unreleased: names and details are blurred."
        },
        {
          "h": "GotMine Notifier",
          "p": [
            "A Chrome extension for shoppers: save a product from anywhere online, choose a size and quantity, set a target price and get notified when it’s worth buying. I researched how existing price-tracking and wishlist tools work, then kept the flow to one compact panel so it doesn’t interrupt shopping."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/another/notifier-1-blur.jpg",
                "Saving an item"
              ],
              [
                "img/another/notifier-2-blur.jpg",
                "When an item isn’t available"
              ],
              [
                "img/another/notifier-3-blur.jpg",
                "Choosing a size"
              ]
            ]
          },
          "note": "Unreleased: details are blurred."
        },
        {
          "h": "Live bidding",
          "wide": true,
          "p": [
            "A bidding flow for limited drops. After studying how live auction and resale platforms build urgency, I designed a countdown, the current bid, quick-bid amounts and a clear confirmation when you win, so bidding feels as fast as the drop itself."
          ],
          "gallery": {
            "cols": 5,
            "items": [
              [
                "img/another/bid-1-blur.jpg",
                "Placing a bid"
              ],
              [
                "img/another/bid-2-blur.jpg",
                "Quick bids"
              ],
              [
                "img/another/bid-3-blur.jpg",
                "A live drop"
              ],
              [
                "img/another/bid-4-blur.jpg",
                "Raising a bid"
              ],
              [
                "img/another/bid-5-blur.jpg",
                "Winning"
              ]
            ]
          },
          "note": "Unreleased: details are blurred."
        }
      ],
      "next": [
        "Depop Redesign",
        "#depop"
      ]
    },
    "bengalis-unite": {
      "sec": "design",
      "title": "Bengalis Unite",
      "theme": "bu",
      "lede": "Three years shaping Stony Brook’s Bengali student club: as PR Officer in my sophomore and junior years, running its social media and design, then as Vice President in my senior year, planning and running the events themselves.",
      "tagline": "PR OFFICER 2023–25, VICE PRESIDENT 2025–26",
      "cover": "img/work/bengalis-unite.jpg",
      "coverAlt": "Bengalis Unite crewneck with board introduction posts",
      "glance": [
        [
          "Roles",
          "PR Officer (sophomore and junior years), Vice President (senior year)"
        ],
        [
          "Club",
          "Bengalis Unite, Stony Brook University"
        ],
        [
          "Events",
          "Fashion shows, game nights, cultural celebrations, general meetings"
        ],
        [
          "Work",
          "Social strategy, posters, merch, vendors and logistics"
        ]
      ],
      "outcome": "Design for 20+ events and meetings, growing engagement on Instagram and TikTok, and 5+ large cultural events of 100–300 guests that I helped run, from the first poster to the last vendor packing up.",
      "sections": [
        {
          "h": "The events",
          "wide": true,
          "p": [
            "In my sophomore and junior years, as PR Officer, I designed the promotion for the club’s biggest nights. In my senior year, as Vice President, I helped plan and run them: the photos below are from those events."
          ],
          "events": [
            {
              "img": "img/bu/11.jpg",
              "kind": "Flagship event",
              "name": "Fashion Show",
              "what": "A night of South Asian fashion, live performances, food and an open dance floor.",
              "link": "https://www.instagram.com/p/DBEqU8gv4iV/"
            },
            {
              "img": "img/bu/09.jpg",
              "kind": "Cultural celebration",
              "name": "Pohela Boishakh",
              "what": "Bengali New Year, celebrated in the Union Ballroom.",
              "link": "https://www.instagram.com/p/DIMjcCFyf9q/"
            },
            {
              "img": "img/bu/14.jpg",
              "kind": "Game night",
              "name": "Khelar Bela",
              "what": "Board games, carrom, lungi races and prizes in the Union Ballroom.",
              "link": "https://www.instagram.com/p/DA9AjPISIMA/"
            },
            {
              "img": "img/bu/16.jpg",
              "kind": "Flagship event",
              "name": "Mock Wedding 2025",
              "what": "Bride and groom applications for the club’s mock wedding.",
              "link": "https://www.instagram.com/p/DFI63VEyx4R/"
            },
            {
              "img": "img/bu/13.jpg",
              "kind": "General body meeting",
              "name": "Cha & Adda",
              "what": "The first meeting of the year: cha, snacks and bingo.",
              "link": "https://www.instagram.com/p/C_V2U_2O0uB/"
            },
            {
              "img": "img/bu/19.jpg",
              "kind": "Commemoration",
              "name": "Ekushey February",
              "what": "Marking International Mother Language Day.",
              "link": "https://www.instagram.com/p/DGWBn4zOTnk/"
            }
          ]
        },
        {
          "h": "Fashion Show 2025",
          "wide": true,
          "p": [
            "On November 15, 2025, the club’s Fashion Show turned the ballroom midnight blue: velvet curtains, fairy lights, and hanging stars and moons. Models walked in saris, lehengas and panjabis, dancers performed with silk fans, a dessert bar ran all night, and everyone ended on stage together around the Bangladeshi flag. As Vice President, I helped plan and run it, working with vendors and coordinating the night."
          ],
          "gallery": {
            "slides": true,
            "items": [
              [
                "img/bu/ev/fs-finale.jpg",
                "The finale: everyone on stage with the Bangladeshi flag"
              ],
              [
                "img/bu/ev/fs-walk.jpg",
                "Walking the runway"
              ],
              [
                "img/bu/ev/fs-fans.jpg",
                "A fan dance performance"
              ],
              [
                "img/bu/ev/fs-hosts.jpg",
                "Hosting the show"
              ],
              [
                "img/bu/ev/fs-pose.jpg",
                "A group performance"
              ],
              [
                "img/bu/ev/fs-dancer.jpg",
                "On the dance floor"
              ],
              [
                "img/bu/ev/fs-flag.jpg",
                "Closing the night"
              ],
              [
                "img/bu/ev/fs-dessert.jpg",
                "The dessert bar, with Fashion Show signage"
              ],
              [
                "img/bu/ev/fs-polaroid.jpg",
                "A Polaroid from the night: 11.15.2025"
              ]
            ]
          }
        },
        {
          "h": "Mock Wedding 2025",
          "wide": true,
          "p": [
            "The club’s Mock Wedding on April 10, 2025 packed a whole Bengali wedding into one night: gaye holud and mehndi, the bride’s entrance under a floral canopy, the gate game where the bride’s side makes the groom’s side pay up, performances, catering, and a Sip n’ Snack drink cart with custom cup labels. As Vice President, I helped plan and run it, from vendors to the flow of the night."
          ],
          "gallery": {
            "slides": true,
            "items": [
              [
                "img/bu/ev/mw-bride.jpg",
                "The bride’s entrance under a floral canopy"
              ],
              [
                "img/bu/ev/mw-gate.jpg",
                "The gate game, with hand-painted signs"
              ],
              [
                "img/bu/ev/mw-groom.jpg",
                "The groom’s side, mid tug-of-war"
              ],
              [
                "img/bu/ev/mw-holud.jpg",
                "Gaye holud"
              ],
              [
                "img/bu/ev/mw-henna.jpg",
                "Fresh mehndi"
              ],
              [
                "img/bu/ev/mw-friends.jpg",
                "Friends in holud colors"
              ],
              [
                "img/bu/ev/mw-sarees.jpg",
                "In front of the floral stage"
              ],
              [
                "img/bu/ev/mw-stage.jpg",
                "On stage"
              ],
              [
                "img/bu/ev/mw-dance.jpg",
                "A belly dance performance"
              ],
              [
                "img/bu/ev/mw-cart.jpg",
                "The Sip n’ Snack drink cart"
              ],
              [
                "img/bu/ev/mw-cups-close.jpg",
                "Custom Mock Wedding cup labels"
              ],
              [
                "img/bu/ev/mw-hall.jpg",
                "A full ballroom"
              ]
            ]
          }
        },
        {
          "h": "Pohela Boishakh",
          "wide": true,
          "p": [
            "Bengali New Year in red and white: a photo backdrop of hand-painted paper plates spelling Pohela Boishakh, candlelit tables scattered with petals, face painting, alpona painting, bangle gift bags, a jhaal muri cart, live music and dancing. As Vice President, I helped plan and run it."
          ],
          "gallery": {
            "slides": true,
            "items": [
              [
                "img/bu/ev/pb-backdrop.jpg",
                "The hand-painted plate backdrop"
              ],
              [
                "img/bu/ev/pb-dance.jpg",
                "Dancing together"
              ],
              [
                "img/bu/ev/pb-guitar.jpg",
                "Live music"
              ],
              [
                "img/bu/ev/pb-facepaint.jpg",
                "Face painting"
              ],
              [
                "img/bu/ev/pb-group.jpg",
                "The board in red and white"
              ],
              [
                "img/bu/ev/pb-huddle.jpg",
                "A huddle before the night began"
              ],
              [
                "img/bu/ev/pb-hall.jpg",
                "Candlelit tables and petals"
              ],
              [
                "img/bu/ev/pb-alpona.jpg",
                "The alpona painting station"
              ],
              [
                "img/bu/ev/pb-gift-table.jpg",
                "Guests choosing bangle gift bags"
              ],
              [
                "img/bu/ev/pb-gift-hand.jpg",
                "A bangle gift bag up close"
              ],
              [
                "img/bu/ev/pb-cart.jpg",
                "The jhaal muri cart, with Pohela Boishakh signage"
              ],
              [
                "img/bu/ev/pb-jhaal-cart.jpg",
                "Jhaal muri made to order"
              ]
            ]
          }
        },
        {
          "h": "Running the night",
          "p": [
            "As Vice President I was heavily involved in planning and execution, and the primary point of contact for vendors. I helped coordinate performances, manage logistics and develop new event concepts that made the experience better for the people who came."
          ],
          "rows": [
            [
              "Scale",
              "5+ large-scale cultural events with 100–300 attendees each"
            ],
            [
              "Vendors",
              "Primary contact for catering, DJs, photobooths and other service providers"
            ],
            [
              "Performances",
              "Coordinated performers and the flow of the night"
            ],
            [
              "Logistics",
              "Managed set-up, timing and the details on the day"
            ],
            [
              "New concepts",
              "Developed new event ideas to improve the attendee experience"
            ],
            [
              "Partnerships",
              "Led club meetings and collaborations with other student organizations"
            ]
          ]
        },
        {
          "h": "Club merch",
          "wide": true,
          "p": [
            "I designed the club crewneck in deep green and red: the lotus emblem on the chest, and the lotus rising through the Shaheed Minar on the back."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/bu/04.jpg",
                "The Bengalis Unite lotus emblem"
              ],
              [
                "img/bu/01.webp",
                "Crewneck mockup, front"
              ],
              [
                "img/bu/02.webp",
                "Crewneck mockup, back"
              ],
              [
                "img/bu/05.jpg",
                "Worn by the board"
              ],
              [
                "img/bu/06.jpg",
                "The finished back print"
              ],
              [
                "img/bu/03.jpg",
                "Photographed for launch"
              ]
            ]
          }
        },
        {
          "h": "Social and PR",
          "wide": true,
          "p": [
            "As PR Officer in my sophomore and junior years, I led the club’s social media strategy and kept the feed personal between events: board introductions, birthday posts and committee recruitment, all in one cohesive look."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/bu/15.jpg",
                "2025–26 executive board",
                "https://www.instagram.com/p/DKpU6ISyjsQ/"
              ],
              [
                "img/bu/08.jpg",
                "PR Officer introduction",
                "https://www.instagram.com/p/C--kr2euxIL/"
              ],
              [
                "img/bu/12.jpg",
                "Public relations team",
                "https://www.instagram.com/p/DFVwoaDySu0/"
              ],
              [
                "img/bu/18.jpg",
                "Spring committee recruitment",
                "https://www.instagram.com/p/DFD48bnxoYj/"
              ],
              [
                "img/bu/17.jpg",
                "Now playing: a board member introduction",
                "https://www.instagram.com/p/C-p_9RjOGbX/"
              ],
              [
                "img/bu/10.jpg",
                "Birthday post",
                "https://www.instagram.com/p/C-27LTRPxko/"
              ]
            ]
          },
          "links": [
            [
              "See Bengalis Unite on Instagram",
              "https://www.instagram.com/sbubengalisunite/"
            ]
          ]
        }
      ],
      "next": [
        "Stony Brook USG",
        "#usg"
      ]
    },
    "depop": {
      "title": "Depop makes room for cultural clothing",
      "theme": "depop",
      "lede": "A redesign of Depop’s listing and discovery flows, so cultural clothing like lehengas, sarees and salwar kameez can be described accurately and found easily, without sellers leaving the shop, ratings and followers they’ve already built.",
      "tagline": "MOBILE REDESIGN, UX CASE STUDY",
      "cover": "img/work/depop.jpg",
      "coverAlt": "Two phones showing the redesigned Depop listing and Shop by Occasion screens",
      "glance": [
        [
          "Role",
          "UX research and UI design"
        ],
        [
          "Platform",
          "Depop mobile app"
        ],
        [
          "Focus",
          "Listing and discovery for cultural clothing"
        ],
        [
          "Output",
          "Interactive prototype for sellers and buyers"
        ]
      ],
      "outcome": "Four changes across both sides of the sale: searchable cultural categories, sizing that fits the garment, brand suggestions, and shopping by occasion.",
      "sections": [
        {
          "h": "The problem",
          "big": "Everyday clothes sold fine. My lehengas didn’t.",
          "p": [
            "During a closet cleanout I sold shirts, pants and dresses on Depop without trouble. South Asian clothing was another story. Listings showed “Other” as the brand, sizes were unclear or wrong, and lehengas and salwar kameez didn’t fit any of Depop’s categories, so buyers couldn’t search for them and sellers couldn’t describe them.",
            "Niche resale sites exist, but asking people to rebuild their profile, ratings and history elsewhere to sell a few outfits doesn’t make sense. The problem isn’t that cultural clothing needs its own marketplace. It’s that Depop’s listing system, built around Western categories and sizing, doesn’t accommodate it."
          ],
          "nums": [
            [
              "“Other”",
              "The fallback brand: labels like Lashkaraa aren’t listed, so these items disappear from brand search"
            ],
            [
              "36",
              "Where Depop’s numeric sizes stop, though these garments are often sized 40, 42 or by exact measurements"
            ],
            [
              "0",
              "Categories for lehengas, sarees or salwar kameez, so they get filed wherever is closest"
            ]
          ]
        },
        {
          "h": "Market analysis",
          "p": [
            "I mapped resale options on two axes: niche audience to mainstream reach, and generic to culturally specific clothing."
          ],
          "figure": [
            "img/depop/02.webp",
            "Positioning map: the redesign moves Depop toward mainstream reach with cultural specificity"
          ],
          "rows": [
            [
              "Mainstream generalists",
              "Depop, Vinted and Poshmark have the reach, but are built around Western categories and sizing"
            ],
            [
              "Niche desi resale",
              "Saritoria and PurvX are built for South Asian clothing, but serve one culture and a much smaller audience"
            ],
            [
              "The opportunity",
              "Keep Depop’s reach and add cultural specificity: a cultural wear category, flexible sizing, and occasion and culture filters"
            ]
          ]
        },
        {
          "h": "Design goals",
        "cardCols": 2,
          "cards": [
            [
              "",
              "Expand without overwhelming",
              "New categories stay standardized and searchable, so more options never means more scrolling."
            ],
            [
              "",
              "Describe it as it is",
              "Real brand names and real measurements instead of “Other” and a guessed size."
            ],
            [
              "",
              "Shop the way people shop",
              "People look for an outfit for a wedding or Garba night, not just a garment type."
            ],
            [
              "",
              "Keep the catalog clean",
              "Users suggest brands rather than create them, so new ones are checked before they become duplicates."
            ]
          ]
        },
        {
          "h": "Sketches",
          "wide": true,
          "p": [
            "I sketched both sides of the sale before moving to screens."
          ],
          "gallery": {
            "cols": 4,
            "items": [
              [
                "img/depop/03.webp",
                "Categories"
              ],
              [
                "img/depop/04.webp",
                "Brand search and suggest"
              ],
              [
                "img/depop/05.webp",
                "Size, and shop by occasion"
              ],
              [
                "img/depop/06.webp",
                "The buyer’s side"
              ]
            ]
          }
        },
        {
          "h": "Four changes, in the prototype",
          "wide": true,
          "p": [
            "Recorded from the interactive prototype."
          ],
          "videos": [
            [
              "img/depop/clip-3.mp4",
              "img/depop/clip-3.jpg",
              "Searchable categories",
              "Cultural & Traditional sits inside Women and Men, next to dresses, with search at every level. Types span many cultures, from hanbok to kente."
            ],
            [
              "img/depop/clip-2.mp4",
              "img/depop/clip-2.jpg",
              "Sizing that fits the garment",
              "Standard sizes stay, with “Add Your Own Details” at the end for bust, waist and hips, so everyday listings get no extra steps."
            ],
            [
              "img/depop/clip-1.mp4",
              "img/depop/clip-1.jpg",
              "Measurements for buyers",
              "Buyers tap the size to see the seller’s measurements, keeping the listing easy to scan."
            ],
            [
              "img/depop/clip-4.mp4",
              "img/depop/clip-4.jpg",
              "Suggest a missing brand",
              "Close matches come first, so “Lashkara” finds “Lashkaraa”. If a brand really is missing, sellers suggest it with a link so Depop can verify it."
            ]
          ]
        },
        {
          "h": "Shop by occasion",
          "p": [
            "People shop for an event more often than a garment name, so discovery is organized by occasion. Each card names what’s inside, like “qipao, ao dai, hanbok & more”, to set expectations and teach the vocabulary."
          ],
          "figure": [
            "img/depop/07.webp",
            "Shop by Occasion: Wedding Fever, Lunar New Year, Garba",
            "phone"
          ]
        },
        {
          "h": "Before and after",
          "wide": true,
          "figure": [
            "img/depop/08.webp",
            "Before and after: category, brand, size and discovery"
          ]
        }
      ],
      "next": [
        "Seawolf Marketplace",
        "#seawolf"
      ]
    },
    "seawolf": {
      "title": "Seawolf Marketplace",
      "theme": "sbu",
      "lede": "How 68 student interviews became a validated business model and product direction for a campus-only marketplace.",
      "tagline": "RESEARCH & PRODUCT STRATEGY CASE STUDY",
      "cover": "img/work/seawolf.jpg",
      "coverAlt": "Seawolf Marketplace login and home screens on two phones",
      "glance": [
        [
          "Team",
          "Team project, Stony Brook University"
        ],
        [
          "My part",
          "Recruiting, interviewing, synthesis and strategy"
        ],
        [
          "Method",
          "68 one-on-one interviews in two rounds"
        ],
        [
          "Output",
          "Personas, value proposition, business model, wireframes"
        ]
      ],
      "outcome": "Two of three hypotheses confirmed outright and the third reshaped: on-campus pickup turned out to be a safety feature, not just a cheaper way to ship.",
      "sections": [
        {
          "h": "The problem",
          "big": "Every semester, students buy lab kits, textbooks and dorm supplies they’ll use once, then have no trustworthy way to pass them on.",
          "p": [
            "An ioLab kit for physics, goggles and a notebook for chemistry, a $100+ textbook opened twice. At move-out, most of it is abandoned. What exists today is scattered and low-trust: the SBU subreddit, Facebook Marketplace, Instagram resale accounts. Students described slow replies, no way to know the other person is really a student, and no safe place to meet.",
            "Seawolf Marketplace is a mobile and web platform, exclusive to Stony Brook students, for buying, selling and trading course materials and campus essentials in a way that’s affordable, sustainable and trustworthy."
          ]
        },
        {
          "h": "Research approach",
          "p": [
            "We ran structured one-on-one interviews in two pushes: one to find product-market fit, one to validate it. Each of us recruited and interviewed students independently, mostly in person on campus, using a shared guide on buying and selling habits, course-material spend, platforms used and what would build trust."
          ],
          "nums": [
            [
              "68",
              "one-on-one interviews"
            ],
            [
              "2",
              "rounds: find fit, then validate it"
            ],
            [
              "4",
              "groups recruited: residents, first-years, commuters and students with lab materials"
            ]
          ]
        },
        {
          "h": "What we heard",
        "cardCols": 3,
          "wide": true,
          "p": [
            "Six patterns came up again and again, whoever was interviewing and whatever the student’s major."
          ],
          "cards": [
            [
              "Money",
              "Course materials rarely earn back their cost",
              "Nearly every student had bought a required textbook, lab kit or subscription they used once or never."
            ],
            [
              "Trust",
              "Existing resale channels feel unsafe",
              "Reddit and Facebook Marketplace came up constantly, and were constantly called flaky or “a little fishy.”"
            ],
            [
              "Identity",
              "Verification is the top trust driver",
              "Verify that people are real SBU students, and let buyers and sellers rate each other."
            ],
            [
              "Logistics",
              "On-campus pickup beats shipping",
              "Designated meet-up spots, with the SAC named again and again, were preferred almost universally."
            ],
            [
              "Category",
              "Lab equipment is a hidden niche",
              "ioLab kits, goggles, lab notebooks and circuit sets have real resale value and today get thrown away."
            ],
            [
              "Values",
              "Waste bothers students more than expected",
              "Seniors described usable dorm items thrown out at move-out with nowhere to go."
            ]
          ]
        },
        {
          "h": "Who we’re designing for",
        "cardCols": 3,
          "wide": true,
          "p": [
            "Three profiles emerged from the interviews, each with a different reason to open the app."
          ],
          "cards": [
            [
              "Biology, physics, health sciences",
              "The loaded-up STEM student",
              "A fast, campus-local way to buy or resell lab kits, goggles and notebooks instead of waiting 10 days for shipping.",
              "Trust bar: proof the item works before meeting up."
            ],
            [
              "Business, psychology",
              "The budget-minded commuter",
              "Cheap, reliable textbooks without the bookstore markup, and payment beyond Venmo or Zelle.",
              "Trust bar: a solid refund policy and verified reviews."
            ],
            [
              "Graduating seniors",
              "The departing senior",
              "A fast way to offload dorm essentials, furniture and clothes before move-out, as much to avoid waste as for the money.",
              "Trust bar: a platform clearly by and for SBU."
            ]
          ]
        },
        {
          "h": "Hypothesis vs. what we validated",
          "p": [
            "We went in with three value propositions. Interviews confirmed two outright and reshaped the third."
          ],
          "ratHd": [
            "We believed",
            "Interviews showed",
            "Result"
          ],
          "rationale": [
            [
              "A secure marketplace, exclusive to verified SBU students",
              "Verification was the #1 trust factor; students said they wouldn’t use an unverified platform",
              "Supported"
            ],
            [
              "Affordable, convenient access to campus essentials",
              "Consistent frustration with textbook and lab pricing; students would return every semester",
              "Supported"
            ],
            [
              "No-cost transfer via buyer pickup or seller delivery",
              "Pickup was named as a safety feature, turning it into designated, safe meet-up zones",
              "Refined"
            ]
          ]
        },
        {
          "h": "Business model",
          "rows": [
            [
              "Value proposition",
              "Safe (NetID-verified users, set exchange zones), cost-effective (peer resale) and sustainable (reuse over waste)"
            ],
            [
              "Customers",
              "Students selling leftover class materials, budget-conscious buyers, residents who can’t easily leave campus, graduating seniors"
            ],
            [
              "Key partners",
              "SBU administration, the Records Access Officer for verification, campus IT, student organizations"
            ],
            [
              "Channels",
              "Onboarding flyers and QR codes, clubs and sustainability groups, campus social media and referrals"
            ],
            [
              "Revenue and cost",
              "Small transaction fees and sponsored listings against roughly $300–400 a year in hosting and app store costs"
            ]
          ]
        },
        {
          "h": "How the research shaped the build",
          "wide": true,
          "p": [
            "Each core screen of the early wireframes traces back to an interview finding, not a stylistic default."
          ],
          "gallery": {
            "cols": 2,
            "items": [
              [
                "img/seawolf/02.webp",
                "Login, listings and posting an item"
              ],
              [
                "img/seawolf/03.webp",
                "Ratings, reporting a problem and in-app chat"
              ]
            ]
          },
          "list": [
            "Sign in with a Stony Brook account, so every buyer and seller is a verified student",
            "Categories built around classes and campus life, so lab kits and textbooks are easy to find",
            "Star ratings and a Report option, answering “how do I know I can trust them?”",
            "In-app messages to arrange a pickup, without trading phone numbers with a stranger"
          ]
        },
        {
          "h": "Evidence of product-market fit",
          "p": [
            "Across 68 interviews, demand for a campus-exclusive marketplace was consistent, especially for course materials, with recurring enthusiasm for safety, convenience and sustainability. The open question is feasibility: partnering with SBU’s Records Access Officer to verify students, and confirming that fees and sponsored listings cover modest running costs."
          ]
        }
      ],
      "next": [
        "Pick My Plate",
        "#pick-my-plate"
      ]
    },
    "usg": {
      "sec": "design",
      "title": "Stony Brook USG",
      "theme": "usg",
      "lede": "Graphic Designer and Social Media Strategist for the Undergraduate Student Government: semester campaigns, staff introductions, event promotion and recaps, heritage months, a modernized website, and photo and video.",
      "tagline": "GRAPHIC DESIGNER, COMMUNICATIONS TEAM",
      "cover": "img/work/usg.jpg",
      "coverAlt": "Three USG Instagram posts: Semester Wrapped, Brookfest recap and Welcome Week recap",
      "glance": [
        [
          "Role",
          "Graphic Designer & Social Media Strategist, Jun 2023 – May 2026"
        ],
        [
          "Team",
          "USG Communications"
        ],
        [
          "Work",
          "Social carousels, print, website, photo and video"
        ],
        [
          "Recognition",
          "Behind the Scenes Impact Award"
        ]
      ],
      "outcome": "A consistent USG look across print and social, an event archive students can actually browse, and an award for the work behind it.",
      "sections": [
        {
          "h": "By the numbers",
          "nums": [
            [
              "18,000+",
              "undergraduates USG represents at Stony Brook, SUNY’s flagship"
            ],
            [
              "50+",
              "flyers, posters and social assets designed"
            ],
            [
              "13.5K",
              "Instagram followers reached, with 1,000+ engagements on my campaigns"
            ],
            [
              "3",
              "headliner graphics for Fetty Wap, Flo Rida and Sal Vulcano"
            ]
          ]
        },
        {
          "h": "Social media",
          "wide": true,
          "p": [
            "Most of my USG work lived on Instagram. Pick a series, then swipe through each post."
          ],
          "tabs": [
            {
              "t": "Semester Wrapped",
              "p": [
                "A data-driven campaign inspired by Spotify Wrapped, turning a semester of USG’s work into numbers students would actually stop and read."
              ],
              "posts": [
                {
                  "t": "Semester Wrapped",
                  "items": [
                    [
                      "img/usg/m/32d75868.jpg",
                      "Semester Wrapped: the cover"
                    ],
                    [
                      "img/usg/m/83527bee.jpg",
                      "President’s Office: 121+ contracts signed"
                    ],
                    [
                      "img/usg/m/1580bcf2.jpg",
                      "Communications Office: 3 million+ views"
                    ],
                    [
                      "img/usg/m/105712c5.jpg",
                      "Ticket Office: 3,770 tickets sold"
                    ],
                    [
                      "img/usg/m/02e04711.jpg",
                      "Student Life: Wolfieland and more"
                    ],
                    [
                      "img/usg/m/de3f3e7f.jpg",
                      "900 Stuff-a-Plushies"
                    ],
                    [
                      "img/usg/m/d1962e6f.jpg",
                      "109 student staff"
                    ],
                    [
                      "img/usg/m/4ccd256f.jpg",
                      "The Senate: 17 meetings, 16 bills"
                    ],
                    [
                      "img/usg/m/ed816be0.jpg",
                      "650+ study kits"
                    ],
                    [
                      "img/usg/m/8897dd82.jpg",
                      "8 campus partnerships"
                    ],
                    [
                      "img/usg/m/c69b6a09.jpg",
                      "6,731 invoice requests"
                    ],
                    [
                      "img/usg/m/4de95d22.jpg",
                      "Budget and grants approved"
                    ],
                    [
                      "img/usg/m/ef520e91.jpg",
                      "264 USG-funded clubs"
                    ],
                    [
                      "img/usg/m/0e4b3d13.jpg",
                      "University Affairs"
                    ],
                    [
                      "img/usg/m/9a11e5e1.jpg",
                      "500+ lighting cues"
                    ],
                    [
                      "img/usg/m/0c810747.jpg",
                      "All made possible by you"
                    ]
                  ],
                  "link": "https://www.instagram.com/p/DS5SyQBgDVK/"
                }
              ]
            },
            {
              "t": "Meet your USG",
              "p": [
                "Introduction carousels for the Executive Council, the Senate and the Communications team, plus office hours for every Executive Council member, so students know who to contact, what each person does and when to find them."
              ],
              "posts": [
                {
                  "t": "Executive Council",
                  "items": [
                    [
                      "img/usg/m/2daaeb6e.jpg",
                      "Introducing the Executive Council"
                    ],
                    [
                      "img/usg/m/9bd6e501.jpg",
                      "President"
                    ],
                    [
                      "img/usg/m/17225e1b.jpg",
                      "Executive VP"
                    ],
                    [
                      "img/usg/m/c9167f37.jpg",
                      "Treasurer"
                    ],
                    [
                      "img/usg/m/fda58f89.jpg",
                      "VP of Communications"
                    ],
                    [
                      "img/usg/m/3bc002cd.jpg",
                      "VP of Student Life"
                    ],
                    [
                      "img/usg/m/b3eb2b6c.jpg",
                      "VP of University Affairs"
                    ],
                    [
                      "img/usg/m/fbf3ec5a.jpg",
                      "VP of Clubs and Orgs"
                    ],
                    [
                      "img/usg/m/29910869.jpg",
                      "Chief Justice"
                    ]
                  ]
                },
                {
                  "t": "The Senate",
                  "items": [
                    [
                      "img/usg/m/8c461a86.jpg",
                      "Introducing the Senate"
                    ],
                    [
                      "img/usg/m/eeab12a2.jpg",
                      "Who are USG senators?"
                    ],
                    [
                      "img/usg/m/6939a6dd.jpg",
                      "Get to know our senators"
                    ],
                    [
                      "img/usg/m/6d15f029.jpg",
                      "Get to know our senators"
                    ],
                    [
                      "img/usg/m/b0e4340f.jpg",
                      "The Senate"
                    ],
                    [
                      "img/usg/m/624f0419.jpg",
                      "The Senate"
                    ],
                    [
                      "img/usg/m/5e006057.jpg",
                      "The Senate"
                    ],
                    [
                      "img/usg/m/c2244e8d.jpg",
                      "The Senate"
                    ]
                  ],
                  "link": "https://www.instagram.com/stories/highlights/18023251649752201/",
                  "linkText": "See the Senate recap stories"
                },
                {
                  "t": "Communications team",
                  "items": [
                    [
                      "img/usg/m/11f88dad.jpg",
                      "Meet the Comms Team"
                    ],
                    [
                      "img/usg/m/34613732.jpg",
                      "VP of Comms"
                    ],
                    [
                      "img/usg/m/5e59ce53.jpg",
                      "Assistant to the VP of Comms"
                    ],
                    [
                      "img/usg/m/ebcaf0f1.jpg",
                      "Graphic Designer: me"
                    ],
                    [
                      "img/usg/m/2130372e.jpg",
                      "Video Editor"
                    ],
                    [
                      "img/usg/m/2a756da4.jpg",
                      "Historian"
                    ]
                  ]
                },
                {
                  "t": "Executive Council office hours",
                  "items": [
                    [
                      "img/usg/m/60283202.jpg",
                      "Executive Council office hours"
                    ],
                    [
                      "img/usg/m/25697f6c.jpg",
                      "President"
                    ],
                    [
                      "img/usg/m/3d6d2d72.jpg",
                      "Vice President"
                    ],
                    [
                      "img/usg/m/4fff28ff.jpg",
                      "Treasurer"
                    ],
                    [
                      "img/usg/m/eb7df5f2.jpg",
                      "VP of Comms"
                    ],
                    [
                      "img/usg/m/78050cb0.jpg",
                      "VP of Student Life"
                    ],
                    [
                      "img/usg/m/c94236bb.jpg",
                      "VP of Clubs and Orgs"
                    ],
                    [
                      "img/usg/m/610afefa.jpg",
                      "VP of University Affairs"
                    ],
                    [
                      "img/usg/m/4a97d86e.jpg",
                      "Chief Justice"
                    ]
                  ]
                }
              ]
            },
            {
              "t": "Event recaps",
              "p": [
                "Recap carousels for USG events. Each event got its own scrapbook-style look, while the hierarchy and branding stayed consistent."
              ],
              "posts": [
                {
                  "t": "Relax in the SAC",
                  "items": [
                    [
                      "img/usg/m/cc087490.jpg",
                      "Relax in the SAC"
                    ],
                    [
                      "img/usg/m/52a9e735.jpg",
                      "Relax in the SAC: activities"
                    ],
                    [
                      "img/usg/m/48f0205a.jpg",
                      "Relax in the SAC"
                    ],
                    [
                      "img/usg/m/3a6ac1e8.jpg",
                      "Relax in the SAC"
                    ],
                    [
                      "img/usg/m/6f901757.jpg",
                      "Relax in the SAC"
                    ]
                  ]
                },
                {
                  "t": "Welcome Week",
                  "items": [
                    [
                      "img/usg/m/1b44a8af.jpg",
                      "Welcome Week recap"
                    ],
                    [
                      "img/usg/m/6e0a48fa.jpg",
                      "Welcome Week"
                    ],
                    [
                      "img/usg/m/1067a743.jpg",
                      "Wolfie’s Welcome"
                    ],
                    [
                      "img/usg/m/6e5824de.jpg",
                      "Drag Show"
                    ]
                  ]
                },
                {
                  "t": "Blizzard Bash",
                  "items": [
                    [
                      "img/usg/m/69b27162.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/c9fd2efa.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/dff6c1ff.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/e5d90b0c.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/166d4e8a.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/960e707e.jpg",
                      "Blizzard Bash"
                    ],
                    [
                      "img/usg/m/7a0d8db5.jpg",
                      "Blizzard Bash"
                    ]
                  ]
                },
                {
                  "t": "Wolfieland",
                  "items": [
                    [
                      "img/usg/m/7b95ef04.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/94b5d020.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/113d654b.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/2f0a5d1e.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/16db06ed.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/dc40dbe9.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/4d7edc9a.jpg",
                      "Wolfieland"
                    ],
                    [
                      "img/usg/m/108d4359.jpg",
                      "Wolfieland"
                    ]
                  ]
                },
                {
                  "t": "Spooky Brook",
                  "items": [
                    [
                      "img/usg/m/7ba6c8b4.jpg",
                      "Spooky Brook"
                    ],
                    [
                      "img/usg/m/51e6135d.jpg",
                      "Spooky Brook"
                    ],
                    [
                      "img/usg/m/5b326a1c.jpg",
                      "Spooky Brook"
                    ],
                    [
                      "img/usg/m/0a73973b.jpg",
                      "Spooky Brook"
                    ],
                    [
                      "img/usg/m/c0877e97.jpg",
                      "Spooky Brook"
                    ]
                  ]
                },
                {
                  "t": "Roth Regatta",
                  "items": [
                    [
                      "img/usg/hq/roth-1.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-2.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-3.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-4.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-5.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-6.jpg",
                      "Roth Regatta recap"
                    ],
                    [
                      "img/usg/hq/roth-7.jpg",
                      "Roth Regatta recap"
                    ]
                  ]
                },
                {
                  "t": "Cherry Blossom Festival",
                  "items": [
                    [
                      "img/usg/hq/cherry-1.jpg",
                      "Cherry Blossom Festival recap"
                    ],
                    [
                      "img/usg/hq/cherry-2.jpg",
                      "Cherry Blossom Festival recap"
                    ],
                    [
                      "img/usg/hq/cherry-3.jpg",
                      "Cherry Blossom Festival recap"
                    ],
                    [
                      "img/usg/hq/cherry-4.jpg",
                      "Cherry Blossom Festival recap"
                    ]
                  ]
                },
                {
                  "t": "Brookfest",
                  "items": [
                    [
                      "img/usg/hq/brookfest-1.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-2.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-3.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-4.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-5.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-6.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ],
                    [
                      "img/usg/hq/brookfest-7.jpg",
                      "Brookfest recap: Flo Rida and Fetty Wap"
                    ]
                  ],
                  "link": "https://www.instagram.com/p/DXPh_JlFJw7/"
                },
                {
                  "t": "Diversity Festival",
                  "items": [
                    [
                      "img/usg/m/1407bc74.jpg",
                      "Diversity Festival recap"
                    ],
                    [
                      "img/usg/m/1685f1c7.jpg",
                      "Diversity Festival"
                    ],
                    [
                      "img/usg/m/572dfbad.jpg",
                      "Diversity Festival"
                    ],
                    [
                      "img/usg/m/d82f8f65.jpg",
                      "Diversity Festival"
                    ],
                    [
                      "img/usg/m/12420cf4.jpg",
                      "Diversity Festival"
                    ]
                  ]
                }
              ]
            },
            {
              "t": "Event promotion",
              "p": [
                "Promotional graphics that communicate the key details while building excitement, including a four-part series for the Community Iftar, created with the Islamic Society and the Office of Diversity, Inclusion and Intercultural Initiatives."
              ],
              "posts": [
                {
                  "t": "Dharmic Prayer and Meditation Room",
                  "items": [
                    [
                      "img/usg/hq/dharmic-1.jpg",
                      "Dharmic Prayer and Meditation Room"
                    ],
                    [
                      "img/usg/hq/dharmic-2.jpg",
                      "Dharmic Prayer and Meditation Room: details"
                    ]
                  ]
                },
                {
                  "t": "Community Iftar Series",
                  "items": [
                    [
                      "img/usg/m/9e584f58.jpg",
                      "Community Iftar Series"
                    ],
                    [
                      "img/usg/m/449c1deb.jpg",
                      "Iftar Series: food vendors and sponsors"
                    ],
                    [
                      "img/usg/m/f0ccc7bd.jpg",
                      "Iftar Series: schedule"
                    ],
                    [
                      "img/usg/m/3c66787c.jpg",
                      "Iftar Series: speakers"
                    ]
                  ]
                }
              ]
            },
            {
              "t": "Heritage months",
              "p": [
                "Carousels recognizing heritage months and awareness days, featuring Stony Brook students in their own words."
              ],
              "posts": [
                {
                  "t": "Hispanic Heritage Month",
                  "items": [
                    [
                      "img/usg/m/9a64e34c.jpg",
                      "Hispanic Heritage Month"
                    ],
                    [
                      "img/usg/m/45168bb5.jpg",
                      "Dances"
                    ],
                    [
                      "img/usg/m/df80b859.jpg",
                      "Food"
                    ],
                    [
                      "img/usg/m/43d486ba.jpg",
                      "Famous people"
                    ],
                    [
                      "img/usg/m/18b96488.jpg",
                      "Día de los Muertos"
                    ],
                    [
                      "img/usg/m/ccbbf12a.jpg",
                      "Student spotlights"
                    ],
                    [
                      "img/usg/m/efdee6dd.jpg",
                      "Student spotlights"
                    ],
                    [
                      "img/usg/m/799c0ac9.jpg",
                      "Student spotlights"
                    ],
                    [
                      "img/usg/m/8e6e1744.jpg",
                      "Hispanic Heritage Month"
                    ]
                  ]
                },
                {
                  "t": "Native American Heritage Month",
                  "items": [
                    [
                      "img/usg/m/0028cfcf.jpg",
                      "Native American Heritage Month"
                    ],
                    [
                      "img/usg/m/08287725.jpg",
                      "Land acknowledgment"
                    ],
                    [
                      "img/usg/m/3ed3b8e2.jpg",
                      "Native American Heritage Panel recap"
                    ],
                    [
                      "img/usg/m/a997efad.jpg",
                      "Stony Brook spotlights"
                    ]
                  ]
                },
                {
                  "t": "AAPI Heritage Month",
                  "items": [
                    [
                      "img/usg/m/ad4908f8.jpg",
                      "AAPI Heritage Month"
                    ],
                    [
                      "img/usg/m/5aa198bc.jpg",
                      "Department of Asian and Asian American Studies"
                    ],
                    [
                      "img/usg/m/8a33dc07.jpg",
                      "What is AAPI Heritage Month?"
                    ],
                    [
                      "img/usg/m/93912731.jpg",
                      "AAPI Heritage Month"
                    ],
                    [
                      "img/usg/m/648a330b.jpg",
                      "Notable figures"
                    ],
                    [
                      "img/usg/m/82229783.jpg",
                      "Notable figures"
                    ]
                  ]
                }
              ]
            },
            {
              "t": "Just for fun",
              "p": [
                "Lighthearted posts that kept the feed human, like the series of officers “taking a break,” each with a small ask for students."
              ],
              "posts": [
                {
                  "t": "Taking a break",
                  "items": [
                    [
                      "img/usg/m/b601c828.jpg",
                      "Our VP of Comms is taking a break"
                    ],
                    [
                      "img/usg/m/cec3ed64.jpg",
                      "Our VP of Student Life is taking a break"
                    ],
                    [
                      "img/usg/m/fb168d19.jpg",
                      "Our Treasurer is taking a break"
                    ],
                    [
                      "img/usg/m/8bd52014.jpg",
                      "Our President said, “this week will be calm”"
                    ],
                    [
                      "img/usg/m/e7c0001c.jpg",
                      "Our EVP is taking a break"
                    ],
                    [
                      "img/usg/m/e07f37c1.jpg",
                      "Our VP of UA is taking a break"
                    ],
                    [
                      "img/usg/m/ddb26a7b.jpg",
                      "Our VP of Clubs and Orgs is taking a break"
                    ]
                  ]
                }
              ]
            }
          ]
        },
        {
          "h": "Print and branding",
          "wide": true,
          "p": [
            "Pieces that explain what USG does and where the Student Activity Fee goes, in the same black, red and white system: a flyer and a tall banner for tabling, a YouTube channel banner, and an I Voted sticker for USG elections."
          ],
          "gallery": {
            "row": true,
            "items": [
              [
                "img/usg/print/flyer.jpg",
                "Flyer: what USG does"
              ],
              [
                "img/usg/print/banner.jpg",
                "Tall banner: where the Student Activity Fee goes"
              ],
              [
                "img/usg/print/sticker.png",
                "I Voted sticker for USG elections"
              ]
            ]
          },
          "figEnd": [
            "img/usg/print/youtube.jpg",
            "YouTube channel banner: Your SAF at work",
            ""
          ]
        },
        {
          "h": "Website modernization",
          "p": [
            "I helped revamp the USG website, improving its design, organization and usability, and kept its content accurate and current. I focused on clear hierarchy, intuitive navigation and accessible layouts, and added a 500+ photo gallery that made event archives easy to browse."
          ],
          "figure": [
            "img/usg/site-home.jpg",
            "The USG homepage today",
            "browser small"
          ],
          "links": [
            [
              "Visit the USG website",
              "https://stonybrookusg.com/"
            ],
            [
              "See USG on Instagram",
              "https://www.instagram.com/stonybrookusg/"
            ]
          ]
        },
        {
          "h": "Behind the Scenes Impact Award",
          "p": [
            "USG gave me the Behind the Scenes Impact Award for my design work across its platforms. Often working independently, I delivered on time, and my work was described as clean, thoughtful and intentional."
          ],
          "figure": [
            "img/usg/m/e9dcd15f.jpg",
            "The Behind the Scenes Impact Award",
            "mid"
          ]
        }
      ],
      "next": [
        "Online Optimism",
        "#online-optimism"
      ]
    },
    "career-center": {
      "sec": "design",
      "title": "Stony Brook Career Center",
      "theme": "sbu",
      "lede": "As a Graphic Design Intern, I turned reports, programs and data into clear materials for staff, students and employers.",
      "tagline": "GRAPHIC DESIGN INTERN",
      "cover": "img/work/career-center.jpg",
      "coverAlt": "Career Center materials: a web page with a student photo and Join a Career Community cards",
      "glance": [
        [
          "Role",
          "Graphic Design Intern, Aug 2024 – May 2025"
        ],
        [
          "Tools",
          "Adobe Creative Suite"
        ],
        [
          "Work",
          "Report templates, promo cards, flyers, charts, email banners"
        ],
        [
          "Recognition",
          "Excellence in Creativity and Innovation Award"
        ]
      ],
      "outcome": "Data visualization templates used by 10+ staff members, whatever their data or design background, recognized with the Excellence in Creativity and Innovation Award at the Student Employment Awards.",
      "sections": [
        {
          "h": "Report templates",
          "p": [
            "I built scalable report templates that staff could fill in without design experience, turning complex program data into clear, accessible pages."
          ],
          "figure": [
            "img/career/01.jpg",
            "Applied learning courses report, 2023–24",
            "tall"
          ],
          "links": [
            [
              "Read about the award",
              "https://sbmatters.stonybrook.edu/sbu-students-celebrated-for-hard-work-and-service-at-career-center-awards-ceremony/"
            ]
          ]
        },
        {
          "h": "Excellence in Creativity and Innovation Award",
          "p": [
            "My report templates earned the Excellence in Creativity and Innovation Award at the Student Employment Awards, recognized by the Career Center and Student Affairs."
          ],
          "gallery": {
            "cols": 2,
            "items": [
              [
                "img/career/m/cf15b021.jpg",
                "Receiving the award, with Wolfie"
              ],
              [
                "img/career/m/39b17017.jpg",
                "At the Student Employment Awards"
              ]
            ]
          }
        },
        {
          "h": "Promotional cards",
          "p": [
            "A series of cards for outreach and recruitment that translate career communities, employer benefits and university impact numbers into engaging layouts, following Stony Brook branding for print and digital."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/career/02.jpg",
                "Recruiting Stony Brook talent: employer card"
              ],
              [
                "img/career/m/c18353e1.jpg",
                "Join a career community"
              ],
              [
                "img/career/m/78bda2a4.jpg",
                "Steps to join a career community"
              ]
            ]
          }
        },
        {
          "h": "Events, charts and banners",
          "p": [
            "Event flyers, data flow charts, notecards, and banners for emails and newsletters that helped increase student participation. I also edited and curated 100+ photos and videos in Lightroom and Premiere Pro. I worked closely with staff to understand each request, take in feedback and deliver what they needed."
          ],
          "gallery": {
            "cols": 3,
            "items": [
              [
                "img/career/03.jpg",
                "Event flyer: Breast Cancer Awareness Walk"
              ],
              [
                "img/career/04.jpg",
                "Chart: high-impact experiential internships"
              ],
              [
                "img/career/05.jpg",
                "Banner: School of Social Welfare"
              ]
            ]
          }
        }
      ],
      "next": [
        "Cold Flower",
        "#cold-flower"
      ]
    },
    "online-optimism": {
      "sec": "design",
      "title": "Online Optimism",
      "theme": "oo",
      "lede": "At a digital marketing agency, I designed social and digital graphics for the agency and 10+ clients, and co-created a data-driven web resource on what AI recommends in New Orleans.",
      "tagline": "DESIGN AND WEB DEV SPECIALIST",
      "cover": "img/work/online-optimism.jpg",
      "coverAlt": "Nostalgia in marketing blog post on a laptop, with a Reddit marketing ad",
      "glance": [
        [
          "Role",
          "Design and Web Dev Specialist, May – Aug 2025"
        ],
        [
          "Clients",
          "10+, including Printivity and Health in Tech"
        ],
        [
          "Tools",
          "Figma, WordPress"
        ],
        [
          "Work",
          "Social carousels, content calendars, a web resource, an SEO blog post"
        ]
      ],
      "outcome": "Platform-specific graphics for Instagram, LinkedIn and Facebook, three weeks of client content calendars, and a published, data-driven web resource.",
      "sections": [
        {
          "h": "Specialist project",
          "p": [
            "With another specialist, I researched, wrote and designed a resource exploring which New Orleans locations AI recommends most often."
          ],
          "rows": [
            [
              "Research",
              "Ran hospitality and travel prompts through ChatGPT and analyzed the patterns in its answers"
            ],
            [
              "Wireframe",
              "Designed the hierarchy, layout and flow in Figma, then revised it with feedback"
            ],
            [
              "Build",
              "Developed the final page in WordPress, in line with Online Optimism’s brand guidelines"
            ],
            [
              "Data visualization",
              "Used charts to make the AI findings easy to understand and engaging"
            ]
          ],
          "gallery": {
            "cols": 2,
            "items": [
              [
                "img/optimism/screen.jpg",
                "The page I built in WordPress, opening with the question and a guide to each section"
              ],
              [
                "img/optimism/panels.jpg",
                "Charts of the restaurants and sources AI cites most, and what it means for AI search"
              ]
            ]
          },
          "links": [
            [
              "See the live resource",
              "https://onlineoptimism.com/resource/which-spots-in-new-orleans-does-ai-love-the-best/"
            ],
            [
              "See the Figma wireframe",
              "https://www.figma.com/design/vXCn7wsfd9bNvVnXJqn0us/Specialist-Project-Wireframe-Draft?node-id=0-1&t=ETixrMIIklboE6Bh-1"
            ]
          ]
        },
        {
          "h": "Social carousels",
          "wide": true,
          "p": [
            "Carousels for Online Optimism’s own channels and for Printivity, an online custom printing company, where I led three weeks of content calendars with the design team. Each one turns research or data into an easy-to-follow story within the client’s brand guidelines. Swipe through each post."
          ],
          "posts": [
            {
              "t": "Why Reddit marketing works",
              "items": [
                [
                  "img/optimism/m/2bc5ee7a.jpg",
                  "Reddit users spend 20–45 minutes daily"
                ],
                [
                  "img/optimism/m/2a435f55.jpg",
                  "Why Reddit marketing works"
                ],
                [
                  "img/optimism/m/0b05a27a.jpg",
                  "Reddit users are different"
                ],
                [
                  "img/optimism/m/e5bc15f2.jpg",
                  "Optimize your account setup"
                ],
                [
                  "img/optimism/m/c0f3c40b.jpg",
                  "Finding your communities"
                ],
                [
                  "img/optimism/m/b26ae6cd.jpg",
                  "Key research steps"
                ],
                [
                  "img/optimism/m/9edeb4a9.jpg",
                  "The 80-20 rule"
                ],
                [
                  "img/optimism/m/05b65168.jpg",
                  "Get the full playbook"
                ]
              ]
            },
            {
              "t": "Meet the specialists",
              "items": [
                [
                  "img/optimism/m/7dac7c48.jpg",
                  "Swipe to meet our specialists"
                ],
                [
                  "img/optimism/m/4dfc67f9.jpg",
                  "Meet Tasnim: me"
                ],
                [
                  "img/optimism/m/4b97dd6c.jpg",
                  "Meet Ian"
                ]
              ]
            },
            {
              "t": "Client testimonials",
              "items": [
                [
                  "img/optimism/m/63c55b31.jpg",
                  "Client testimonial"
                ],
                [
                  "img/optimism/m/8532e605.jpg",
                  "Client testimonial"
                ],
                [
                  "img/optimism/m/9163b722.jpg",
                  "Client testimonial"
                ],
                [
                  "img/optimism/m/23a1832d.jpg",
                  "Client results"
                ]
              ]
            },
            {
              "t": "Printivity: Time for a refresh?",
              "items": [
                [
                  "img/optimism/m/4f4aff48.jpg",
                  "Signs your materials need a refresh"
                ],
                [
                  "img/optimism/m/fa71c058.jpg",
                  "Christmas in July"
                ],
                [
                  "img/optimism/m/ff01244c.jpg",
                  "Q3 and Q4 planning"
                ],
                [
                  "img/optimism/m/3a203f5e.jpg",
                  "Know your must-have materials"
                ],
                [
                  "img/optimism/m/c9d7b9d0.jpg",
                  "Ready to get started?"
                ]
              ]
            },
            {
              "t": "Printivity: Poster size guide",
              "items": [
                [
                  "img/optimism/m/c139a3e6.jpg",
                  "Your guide to poster sizes"
                ],
                [
                  "img/optimism/m/9cf05a1a.jpg",
                  "Small posters"
                ],
                [
                  "img/optimism/m/62cdb96b.jpg",
                  "Medium posters"
                ],
                [
                  "img/optimism/m/578ff0ff.jpg",
                  "Large posters"
                ],
                [
                  "img/optimism/m/86ae32a8.jpg",
                  "Extra-large posters"
                ]
              ]
            },
            {
              "t": "Printivity: Does CMYK matter?",
              "items": [
                [
                  "img/optimism/m/a8b02778.jpg",
                  "Does CMYK really matter?"
                ],
                [
                  "img/optimism/m/a1962a18.jpg",
                  "The four inks"
                ],
                [
                  "img/optimism/m/ca01f046.jpg",
                  "How CMYK works"
                ],
                [
                  "img/optimism/m/6bb5c594.jpg",
                  "CMYK in action"
                ],
                [
                  "img/optimism/m/4ebd4c6c.jpg",
                  "Tip from our designers"
                ]
              ]
            },
            {
              "t": "Printivity: Customer success story",
              "items": [
                [
                  "img/optimism/m/1ebb4b03.jpg",
                  "Customer success story"
                ],
                [
                  "img/optimism/m/bde79e57.jpg",
                  "What happened?"
                ],
                [
                  "img/optimism/m/c7f0c878.jpg",
                  "Tracking led to a dead end"
                ],
                [
                  "img/optimism/m/46a3f08b.jpg",
                  "Alyssa sprang into action"
                ],
                [
                  "img/optimism/m/c575909f.jpg",
                  "It arrived without a hitch"
                ]
              ]
            },
            {
              "t": "Printivity: Customer alignment chart",
              "items": [
                [
                  "img/optimism/m/e26f658d.jpg",
                  "Customer alignment chart"
                ]
              ]
            }
          ]
        },
        {
          "h": "Internal assets",
          "wide": true,
          "p": [
            "I designed internal assets like form banners, and created and organized a central icon library, keeping future work consistent across the team."
          ],
          "gallery": {
            "cols": 1,
            "items": [
              [
                "img/optimism/m/88977b65.jpg",
                "Form banner: thanks for the feedback"
              ],
              [
                "img/optimism/m/bae7e206.jpg",
                "Banner: always optimize"
              ],
              [
                "img/optimism/m/bcdb2595.jpg",
                "Banner: stay optimistic"
              ]
            ]
          }
        },
        {
          "h": "Web builds and QA",
          "p": [
            "Across 10+ clients I worked with the design team on custom graphic and web solutions, from responsive wireframes in Figma to finished pages in WordPress, and ran QA to check every page across devices and browsers."
          ]
        },
        {
          "h": "Writing for search",
          "p": [
            "I wrote and published a blog post on the role of nostalgia in marketing, using keyword research and SEO analysis to shape its topic, structure and language."
          ],
          "figure": [
            "img/optimism/m/a76d2d48.jpg",
            "Using Nostalgia in Marketing, published on Online Optimism’s site"
          ]
        }
      ],
      "next": [
        "Stony Brook Career Center",
        "#career-center"
      ]
    },
    "cold-flower": {
      "sec": "design",
      "title": "Cold Flower",
      "theme": "cold",
      "lede": "A menu for an ice cream brand celebrating Afghan culture, with rug patterns and Persian calligraphy in the background and flavors and prices up front.",
      "tagline": "MENU DESIGN",
      "cover": "img/work/cold-flower.jpg",
      "coverAlt": "Cold Flower menu panels in red with Afghan rug patterns, on a pink background",
      "glance": [
        [
          "Role",
          "Menu designer"
        ],
        [
          "Client",
          "Cold Flower, an Afghan ice cream brand"
        ],
        [
          "Formats",
          "Print and digital"
        ],
        [
          "References",
          "Afghan rugs, Persian calligraphy"
        ]
      ],
      "outcome": "A menu that’s easy to browse, and carries the brand’s heritage on every panel.",
      "sections": [
        {
          "h": "The brief",
          "p": [
            "Show the offerings clearly, and make the menu feel like Cold Flower: a brand that celebrates Afghan culture through its desserts and the experience around them."
          ]
        },
        {
          "h": "Heritage in the background",
          "p": [
            "Patterns drawn from traditional Afghan rugs and subtle Persian calligraphy sit behind the content, connecting the menu to Afghan heritage without getting in the way of reading."
          ],
          "gallery": {
            "cols": 4,
            "items": [
              [
                "img/cold/cover.jpg",
                "Front: the Cold Flower logo above a patterned cone"
              ],
              [
                "img/cold/sizes.jpg",
                "Sizes and prices"
              ],
              [
                "img/cold/signature.jpg",
                "Signature cups and flavors"
              ],
              [
                "img/cold/toppings.jpg",
                "Toppings, framed by an arched border"
              ]
            ]
          }
        },
        {
          "h": "Easy to order from",
          "p": [
            "A clear hierarchy and balanced layout let customers move through sizes, signatures, flavors and toppings quickly."
          ],
          "figure": [
            "img/cold/01.jpg",
            "The full menu: sizes, signatures, flavors and toppings"
          ]
        }
      ],
      "next": [
        "GotMine by Another",
        "#another"
      ]
    }
  }
};
