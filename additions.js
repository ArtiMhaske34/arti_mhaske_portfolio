window.projectData.evidenceguard = {
  "category": "AI evaluation · Information retrieval",
  "title": "EvidenceGuard",
  "subtitle": "Evidence-grounded recruitment intelligence",
  "summary": "What does a résumé actually support? EvidenceGuard links a candidate’s claims to source passages, flags unsupported rewrites and shows recruiters why a ranking changes.",
  "github": "https://github.com/ArtiMhaske34/EvidenceGuard",
  "overview": "I connected résumé verification with BeyondMatch’s search engine in one local FastAPI app. Candidates can compare their experience with 60 sample roles. Recruiters can inspect sources, ask for clarification and compare rankings. An Engineering Lab makes the experiments and their failures reproducible.",
  "technologies": [
    "Python",
    "FastAPI",
    "TF-IDF",
    "MiniLM",
    "ONNX Runtime",
    "Logistic regression",
    "RapidOCR",
    "Tesseract",
    "SQLite",
    "JavaScript",
    "Gemini (optional)",
    "pytest",
    "Playwright"
  ],
  "sections": [
    {
      "eyebrow": "BENCHMARK DESIGN",
      "title": "How much does context help?",
      "text": "I compared 300 synthetic profiles with 60 jobs. For the ranking experiment, I used four job families for model fitting and revisited the remaining two to investigate errors. The interactive results above cover 20 jobs and 100 profiles from those two families.",
      "metrics": [
        {
          "value": "18,000",
          "label": "Synthetic candidate–job pairs"
        },
        {
          "value": "28",
          "label": "Scoring configurations compared"
        },
        {
          "value": "107",
          "label": "Automated tests passed"
        }
      ],
      "note": "The eligibility rules overlap with the scoring criteria. The results measure behavior on previously inspected examples and cannot predict hiring outcomes."
    },
    {
      "eyebrow": "EXPERIMENTS",
      "title": "What I kept and what I changed",
      "list": [
        "I kept the trained logistic classifier in the Lab. It ranked candidates well, but at a 0.5 threshold it missed 390 of 700 relevant pairs.",
        "I made fixed-order questions the default. Across 432 simulated scenarios, adaptive ordering averaged 2.979 questions and fixed ordering averaged 2.972.",
        "I kept Gemini optional and consent-based. Only 3 of 10 pilot cases returned validated replies. Two follow-up requests timed out, so the app still relies on local checks.",
        "The latest verifier flagged all 22 unsupported drafts in the original regression set and all 8 in the additional challenge set. Three unsupported examples in the separate development set still went to review."
      ]
    }
  ],
  "engineering": [
    {
      "title": "Keep the source in view",
      "text": "PDF, DOCX and OCR results carry page or line references. A candidate can clarify a passive statement such as “A dashboard was built” without the system guessing who built it."
    },
    {
      "title": "Separate skill evidence from eligibility",
      "text": "TF-IDF and local MiniLM compare skills and responsibilities. The reviewer can move explicit pay, experience or working-condition conflicts last. Missing information stays visible and the technical score stays unchanged."
    },
    {
      "title": "Inspect code without running it",
      "text": "EvidenceGraph checks supplied Python files for imports, calls and incomplete implementations. A snippet cannot establish who wrote the code or clear a résumé review flag."
    },
    {
      "title": "Keep review local",
      "text": "Optional role-based access, feedback retention settings and concurrency limits support the local demo. Playwright checks the browser workflows alongside Python and Node tests."
    }
  ],
  "limitations": [
    "The relevance grades are synthetic. The blind review tool is ready, but independent reviewers have yet to supply judgments.",
    "A consistent story can still be false. Employment, credentials and authorship require separate checks.",
    "Wording can affect rank. Passive phrasing prompts a follow-up question, and the writing-style tests do not establish demographic fairness."
  ],
  "responsibleUse": "EvidenceGuard supports human review. It never makes a hiring decision or automatically rejects a candidate.",
  "images": [
    {
      "src": "assets/projects/evidenceguard/recruiter-studio.png",
      "alt": "Recruiter Studio with a job brief and candidate inputs",
      "caption": "Compare several résumés against the same required and preferred skills."
    },
    {
      "src": "assets/projects/evidenceguard/constraint-review.png",
      "alt": "Ranked candidates with reported constraints and source details",
      "caption": "Check the technical order before moving explicit conflicts to the end of the list."
    },
    {
      "src": "assets/projects/evidenceguard/evidencegraph.png",
      "alt": "EvidenceGraph linking a FastAPI requirement to Python source lines",
      "caption": "Inspect the difference between importing a library and implementing a route."
    },
    {
      "src": "assets/projects/evidenceguard/evidence-review.png",
      "alt": "Draft résumé statement beside its supporting source",
      "caption": "Review a proposed rewrite before accepting any change."
    },
    {
      "src": "assets/projects/evidenceguard/candidate-desktop.png",
      "alt": "Candidate Studio résumé and role comparison",
      "caption": "Candidates can correct extracted text or clarify their own contribution."
    },
    {
      "src": "assets/projects/evidenceguard/candidate-mobile.png",
      "alt": "Candidate Studio on a mobile screen",
      "caption": "The same review workflow on a narrow screen."
    },
    {
      "src": "assets/projects/evidenceguard/engineering-lab-desktop.png",
      "alt": "Engineering Lab showing experiment results and individual cases",
      "caption": "Inspect an individual failure alongside the aggregate scores."
    },
    {
      "src": "assets/projects/evidenceguard/validation.png",
      "alt": "Validation report with ranking, OCR and verifier findings",
      "caption": "Compare the measured gains with the cases that still need review."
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
