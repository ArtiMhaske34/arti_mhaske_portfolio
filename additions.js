window.projectData.evidenceguard = {
  "category": "AI evaluation · Application review",
  "title": "EvidenceGuard",
  "subtitle": "Checking résumé rewrites against the original evidence",
  "summary": "A stronger sentence should still be true. EvidenceGuard helps applicants spot claims that a rewrite added and decide what to keep.",
  "github": "https://github.com/ArtiMhaske34/EvidenceGuard",
  "overview": "I built a candidate workspace for reviewing source material and proposed wording, plus an Engineering Lab for inspecting individual test cases. The local rules check whether a rewrite adds details such as a team size or an outcome. Optional Gemini review requires consent.",
  "technologies": [
    "Python",
    "FastAPI",
    "SQLite",
    "JavaScript",
    "Gemini",
    "pytest"
  ],
  "engineering": [
    {
      "title": "Preserve source references",
      "text": "When the candidate edits extracted text, line references replace PDF locations so the reviewer can find the passage in the current draft."
    },
    {
      "title": "Inspect mistakes individually",
      "text": "The Engineering Lab exposes case-level verdicts alongside aggregate results. This made it possible to examine changes such as turning an investigation into a resolution."
    }
  ],
  "limitations": [
    "The same synthetic cases informed the revision and the regression check. The measured gain does not establish performance on new applications.",
    "The tool supports candidate review. It cannot independently verify employment history."
  ],
  "images": [
    {
      "src": "assets/projects/evidenceguard/candidate-desktop.png",
      "alt": "Candidate workspace for comparing a résumé with role requirements.",
      "caption": "Candidate workspace for comparing a résumé with role requirements."
    },
    {
      "src": "assets/projects/evidenceguard/evidence-review.png",
      "alt": "A proposed rewrite is checked against its original evidence.",
      "caption": "A proposed rewrite is checked against its original evidence."
    },
    {
      "src": "assets/projects/evidenceguard/engineering-lab-desktop.png",
      "alt": "Engineering Lab shows evaluation metrics and individual cases.",
      "caption": "Engineering Lab shows evaluation metrics and individual cases."
    },
    {
      "src": "assets/projects/evidenceguard/candidate-mobile.png",
      "alt": "The candidate workspace on a narrow screen.",
      "caption": "The candidate workspace on a narrow screen."
    }
  ]
};
window.projectData["air-traffic"].images = [
  {
    "src": "assets/air-traffic-flows/01-system-block-diagram.png",
    "alt": "System architecture for the flight report.",
    "caption": "System architecture for the flight report."
  },
  {
    "src": "assets/air-traffic-flows/02-data-analysis-flowchart.png",
    "alt": "Data preparation and analysis steps.",
    "caption": "Data preparation and analysis steps."
  },
  {
    "src": "assets/air-traffic-flows/03-interactive-dashboard-analysis.png",
    "alt": "Report navigation and filtering workflow.",
    "caption": "Report navigation and filtering workflow."
  }
];
window.projectData["monstermerge-rush"].images = [
  {
    "src": "assets/monstermerge-flows/01-high-level-architecture.png",
    "alt": "Unity system architecture.",
    "caption": "Unity system architecture."
  },
  {
    "src": "assets/monstermerge-flows/03-monster-growth.png",
    "alt": "Growth and group milestones.",
    "caption": "Growth and group milestones."
  },
  {
    "src": "assets/monstermerge-flows/05-parallax-background.png",
    "alt": "Background layer movement.",
    "caption": "Background layer movement."
  }
];
