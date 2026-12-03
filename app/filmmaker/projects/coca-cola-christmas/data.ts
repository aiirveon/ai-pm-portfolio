import type { CaseStudyData } from "@/components/filmmaker/CaseStudy"

export const data: CaseStudyData = {
  accent: "#B18256",

  hero: {
    specLabel: "SPEC COMMERCIAL · 2026",
    title: "Coca-Cola",
    tagline:
      "A nurse, a chef and a security guard finish the shift nobody wants. The driver who gets them home is a stranger. He doesn't stay one.",
    pills: ["51 seconds", "Higgsfield + Seedance + ElevenLabs", "Spec Commercial"],
    youtubeId: "sn2QhLgZfws",
    videoTitle: "Coca-Cola | Spec Commercial",
  },

  // TODO
  statement: {
    paragraphs: [],
  },

  sceneBreakdown: {
    intro: "Three acts. Each one does a different job.",
    columns: ["ACT", "WHAT HAPPENS", "WHAT IT DOES"],
    rows: [
      {
        col1: "Act One",
        col2: "A nurse, a chef and a security guard finish their shifts, each in their own workplace.",
        col3: "The setup. Each character works in their element, and the day has worn them out.",
      },
      {
        col1: "Act Two",
        col2: "The nurse and the chef ride the last bus home in silence. The security guard waits at the stop with a crate of Coca-Cola.",
        col3: "The handover. Three separate worlds meet at one bus stop.",
      },
      {
        col1: "Act Three",
        col2: "The bus stops at the nurse's home. Her family runs out into the snow, and everyone ends up at one Christmas table, the driver included.",
        col3: "The payoff. Strangers become a family around one table.",
      },
    ],
  },

  // TODO
  commentary: {
    intro: "",
    notes: [],
  },

  visualLanguage: {
    paragraphs: [
      "The film starts out tired and ends up warm. The colour tells you where you are in the night.",
      "Act One is a mix. The hospital, the kitchen and the office still have some warmth in them.",
      "Act Two is the coldest part. Snow, a dark street and a night-blue bus. It's the lowest point of the night, until the crate comes out.",
      "Act Three is amber. The tree, the candles, the table. Everything glows. The saturation is higher, so the mood lifts and the audience feels a happy family scene.",
    ],
    palette: [
      { role: "Cold teal", hex: "#276373" },
      { role: "Deep blue shadow", hex: "#21242A" },
      { role: "Window blue", hex: "#16242E" },
      { role: "Warm amber", hex: "#7B5639" },
      { role: "Table amber", hex: "#63452C" },
      { role: "Lit highlight", hex: "#B18256" },
    ],
  },

  casting: {
    heading: "Characters",
    characters: [
      {
        label: "THE NURSE",
        body: "Navy scrubs, blue gloves, mask pulled down. The face of someone at the end of a long shift.",
        image: "/filmmaker/coca-cola-christmas/characters/nurse.png",
      },
      {
        label: "THE CHEF",
        body: "White jacket, black apron. Tired, and still standing.",
        image: "/filmmaker/coca-cola-christmas/characters/chef.png",
      },
      {
        label: "THE SECURITY GUARD",
        body: "Navy uniform, black boots. The one who offers the crate.",
        image: "/filmmaker/coca-cola-christmas/characters/guard.png",
      },
      {
        label: "THE DRIVER",
        body: "Flat cap, wool coat, red scarf. A stranger behind the wheel.",
        image: "/filmmaker/coca-cola-christmas/characters/driver.png",
      },
      {
        label: "THE HUSBAND",
        body: "Green jumper, jeans, grey socks. At home, off duty.",
        image: "/filmmaker/coca-cola-christmas/characters/husband.png",
      },
      {
        label: "THE DAUGHTER",
        body: "Red jumper, grey leggings, cream socks. She puts the paper crown on the driver.",
        image: "/filmmaker/coca-cola-christmas/characters/daughter.png",
      },
    ],
  },

  // TODO
  soundDesign: {
    intro: "",
    paragraphs: [],
  },

  tools: [
    { name: "Higgsfield", role: "Character reference sheets, locations, scene generation" },
    { name: "Seedance", role: "Video generation, shot-by-shot coverage" },
    { name: "ElevenLabs", role: "Sound" },
    { name: "DaVinci Resolve", role: "Edit, colour grade, sound design" },
  ],

  // TODO
  disclaimer: "",
}
