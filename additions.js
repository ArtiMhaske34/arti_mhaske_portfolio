window.projectData.evidenceguard = {
  "category": "AI evaluation · Information retrieval",
  "title": "EvidenceGuard V5",
  "subtitle": "Checking résumé claims against source evidence",
  "summary": "Can a résumé rewrite turn attending a meeting into chairing it? I built a verifier that checks each claim against the original evidence and asks for clarification when the wording goes too far.",
  "github": "https://github.com/ArtiMhaske34/EvidenceGuard",
  "overview": "I combined deterministic checks, local natural language inference (NLI) and optional Gemini review in a FastAPI app. Candidates can verify rewrites and explore 60 sample roles. Recruiters can compare evidence and job constraints. In the Engineering Lab, I traced failures across five versions and built a sandbox for testing unfamiliar claims.",
  "technologies": [
    "Python",
    "FastAPI",
    "MiniLM2 NLI",
    "ONNX Runtime",
    "Gemini 3.5 Flash-Lite",
    "TF-IDF",
    "MiniLM embeddings",
    "Tesseract",
    "RapidOCR",
    "SQLite",
    "JavaScript",
    "pytest",
    "Playwright"
  ],
  "sections": [
    {
      "eyebrow": "V5 · VERIFICATION",
      "title": "Five methods, the same 30 drafts.",
      "text": "I froze 20 unsupported and 10 supported rewrites before implementing V5. The hybrid caught 17 unsupported changes, up from five with rules alone. It still blocked six valid drafts.",
      "comparison": {
        "columns": [
          "Method",
          "Caught",
          "Missed",
          "Unsafe",
          "False blocks",
          "Exact",
          "F1"
        ],
        "rows": [
          [
            "Rules",
            "5/20",
            "15",
            "0",
            "6",
            "9/30",
            "0.385"
          ],
          [
            "NLI",
            "16/20",
            "4",
            "1",
            "2",
            "21/30",
            "0.842"
          ],
          [
            "Gemini",
            "14/20",
            "6",
            "0",
            "3",
            "14/30",
            "0.824"
          ],
          [
            "Rules + NLI",
            "15/20",
            "5",
            "0",
            "6",
            "17/30",
            "0.857"
          ],
          [
            "Hybrid",
            "17/20",
            "3",
            "0",
            "6",
            "17/30",
            "0.919"
          ]
        ]
      },
      "note": "Unsafe counts unsupported drafts labeled supported. False blocks include valid drafts held for review. Exact matches require the right verdict, including the distinction between missing evidence and contradiction. These are author-labeled synthetic cases without independent validation."
    },
    {
      "eyebrow": "ENGINEERING DECISIONS",
      "title": "Where the models failed.",
      "list": [
        "Local NLI had the most exact matches, 21 of 30. It also accepted the change from attending meetings to chairing them. The hybrid held that claim for review.",
        "Gemini returned 21 valid responses in 30 attempts. Seven service errors and two timeouts counted as abstentions. The hybrid replay used three of the same attempts. Two additional detections confused missing evidence with contradiction, leaving exact accuracy unchanged at 17/30.",
        "Median verification time was 6.29 ms in the hybrid replay, but the 95th percentile reached 1.59 seconds. The replay includes recorded API latency and excludes model startup.",
        "On the older regression set, V5 deferred an injection that V4 had flagged. Export stayed blocked. I preserved the earlier reports so the regression remains visible."
      ]
    },
    {
      "eyebrow": "BENCHMARK DESIGN",
      "title": "How much does context help?",
      "text": "I evaluated retrieval across 300 synthetic profiles and 60 jobs. The eligibility chart covers 20 previously inspected jobs and 100 profiles. Moving explicit conflicts down the list accounted for most of the gain.",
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
          "value": "20",
          "label": "Jobs in the eligibility comparison"
        }
      ],
      "note": "The eligibility rules overlap with the scoring criteria. The results measure behavior on previously inspected examples and cannot predict hiring outcomes."
    },
    {
      "eyebrow": "RANKING AND ONBOARDING",
      "title": "What I kept local.",
      "list": [
        "I kept the trained logistic classifier in the Lab. It ranked candidates well, but at a 0.5 threshold it missed 390 of 700 relevant pairs.",
        "I made fixed-order questions the default. Across 432 simulated scenarios, adaptive ordering averaged 2.979 questions and fixed ordering averaged 2.972.",
        "Repeated skill lines no longer increase retrieval weight in my two-profile check. Unconfirmed OCR lines receive no lexical credit. A skills list still outranked documented work in the keyword-only test."
      ]
    }
  ],
  "engineering": [
    {
      "title": "Keep the source in view",
      "text": "I kept PDF, DOCX and OCR source references, recovered right-column continuation lines and upscaled small images before OCR. The image test improved from 15 to 16 exact lines out of 16 across four variants of one page."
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
      "title": "Test the boundaries",
      "text": "I checked all 36 archived evaluation files against their original checksums. The local V5 run passed 108 Python tests, two JavaScript tests and two Playwright workflows covering desktop and mobile."
    }
  ],
  "limitations": [
    "The local model can misread ownership, units and clauses with shared subjects. Its scores are uncalibrated. Model confidence alone cannot unlock export.",
    "The relevance grades are synthetic. The blind review tool is ready, but independent reviewers have yet to supply judgments.",
    "A consistent story can still be false. Employment, credentials and authorship require separate checks.",
    "Wording can affect rank. Passive phrasing prompts a follow-up question, and the writing-style tests do not establish demographic fairness."
  ],
  "responsibleUse": "EvidenceGuard supports human review. It never makes a hiring decision or automatically rejects a candidate.",
  "images": [
    {
      "src": "assets/projects/evidenceguard/lab-v5.png",
      "alt": "Engineering Lab comparing five verification methods",
      "caption": "Compare detection counts for the same 20 unsupported drafts."
    },
    {
      "src": "assets/projects/evidenceguard/overview-v5.png",
      "alt": "EvidenceGuard V5 overview and review workflow",
      "caption": "See how a candidate rewrite moves from source evidence to human approval."
    },
    {
      "src": "assets/projects/evidenceguard/evolution-v5.png",
      "alt": "System Evolution timeline and regression chart",
      "caption": "Compare V1 through V5 on matching inputs. The original results stay visible."
    },
    {
      "src": "assets/projects/evidenceguard/failures-v5.png",
      "alt": "Failure Explorer showing the change from attending to chairing meetings",
      "caption": "Inspect case F17. Local NLI accepted the stronger claim. The hybrid asked for clarification."
    },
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
