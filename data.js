export const SKILL_TREE = {
  title: "The One",
  description:
    "A practical, ethical skill tree combining physical readiness, espionage tradecraft, cyber literacy, engineering, and adaptability.",

  "Physical & Combatives": {
    description: "Build controlled strength, mobility, endurance, and defensive capability.",
    "Movement & Conditioning": {
      description: "Develop efficient, repeatable full-body movement.",
      "Mobility and Stability": {
        name: "Mobility and Stability",
        description: "Improve joint range, balance, and control for safer movement.",
        drill: "Complete a 20-minute mobility routine three times this week, then pass a deep-squat and single-leg balance check.",
        resource: "https://www.nhs.uk/live-well/exercise-exercises-for-seniors/"
      },
      "Cardiovascular Endurance": {
        name: "Cardiovascular Endurance",
        description: "Build sustainable aerobic capacity for demanding situations.",
        drill: "Walk or run conversationally for 30 minutes twice weekly for four weeks, tracking distance and perceived effort.",
        resource: "https://www.cdc.gov/physical-activity/php/about/index.html"
      }
    },
    "Self-Defense Fundamentals": {
      description: "Learn restraint, awareness, and simple defensive responses.",
      "Situational Awareness": {
        name: "Situational Awareness",
        description: "Notice exits, people, and changes in normal conditions without fixation or paranoia.",
        drill: "On five walks, identify exits and two environmental changes; keep a brief written reflection afterward.",
        resource: "https://www.ready.gov/plan"
      },
      "Defensive Skills": {
        name: "Defensive Skills",
        description: "Practice basic stances, movement, escapes, and verbal de-escalation under a qualified instructor.",
        drill: "Complete an introductory self-defense course and demonstrate escape, break-fall, and boundary-setting basics safely.",
        resource: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/self-defense/art-20044232"
      }
    }
  },

  "Tradecraft & Espionage": {
    description: "Use lawful observation, communication, planning, and operational security habits.",
    "Personal Security": {
      description: "Reduce preventable risks and protect sensitive information.",
      "Privacy Fundamentals": {
        name: "Privacy Fundamentals",
        description: "Understand consent, personal data exposure, password hygiene, and privacy settings.",
        drill: "Perform a privacy audit across one email, one phone, and two key accounts; enable MFA and remove unused permissions.",
        resource: "https://ssd.eff.org/"
      },
      "Travel Planning": {
        name: "Travel Planning",
        description: "Prepare documents, routes, contingencies, and emergency contacts responsibly.",
        drill: "Build a trip plan with timed transport, backups, local emergency numbers, and offline copies of essential documents.",
        resource: "https://travel.state.gov/content/travel/en/international-travel/before-you-go.html"
      }
    },
    "Human Intelligence Basics": {
      description: "Practice ethical listening and relationship-building.",
      "Active Listening": {
        name: "Active Listening",
        description: "Clarify meaning, reflect accurately, and avoid leading questions.",
        drill: "Run five ten-minute conversations where you summarize intent and ask only open, consented follow-up questions.",
        resource: "https://www.mindtools.com/a83ffj1/active-listening"
      },
      "Source Evaluation": {
        name: "Source Evaluation",
        description: "Check provenance, corroboration, incentives, and uncertainty in reports.",
        drill: "Evaluate two news claims using a source checklist and produce a short confidence-rated comparison.",
        resource: "https://library.cornell.edu/research-introduction/information-evaluation"
      }
    }
  },

  "Cyber & OSINT": {
    description: "Develop secure, ethical technical investigation and defensive skills.",
    "Digital Defense": {
      description: "Protect devices, accounts, and networks.",
      "Security Essentials": {
        name: "Security Essentials",
        description: "Learn updates, MFA, backups, phishing recognition, and least-privilege habits.",
        drill: "Secure a personal device, back up its important data, enable MFA on major accounts, and complete a phishing module.",
        resource: "https://www.cisa.gov/secure-our-world"
      },
      "Linux Command Line": {
        name: "Linux Command Line",
        description: "Use the shell for files, processes, permissions, and text processing.",
        drill: "Complete the command-line exercises, then organize and filter a dataset using pipes, grep, and basic scripts.",
        resource: "https://training.linuxfoundation.org/training/introduction-to-linux/"
      }
    },
    "Open-Source Investigation": {
      description: "Find, verify, and document publicly available information.",
      "OSINT Collection": {
        name: "OSINT Collection",
        description: "Search public records and sources while preserving provenance and privacy.",
        drill: "Investigate a fictional organization using only public sources and deliver a citation-rich, confidence-rated brief.",
        resource: "https://www.osintdojo.com/"
      },
      "Network Fundamentals": {
        name: "Network Fundamentals",
        description: "Understand IPs, DNS, routing, ports, encryption, and common protocols.",
        drill: "Inspect a home network, explain observed traffic, and map DNS and HTTP/HTTPS behavior in a lab environment.",
        resource: "https://skillsforall.com/course/networking-basics"
      }
    }
  },

  "Applied Engineering & AI": {
    description: "Turn problems into testable systems using code, data, and sound design.",
    "Software Engineering": {
      description: "Build maintainable applications and understand their lifecycle.",
      "Programming Foundations": {
        name: "Programming Foundations",
        description: "Use variables, functions, collections, errors, tests, and version control.",
        drill: "Ship a tested command-line utility through Git, with a README, input validation, and at least ten automated checks.",
        resource: "https://cs50.harvard.edu/x/"
      },
      "Systems Thinking": {
        name: "Systems Thinking",
        description: "Model dependencies, feedback loops, constraints, and failure modes.",
        drill: "Draw a system diagram for a real process and write three testable hypotheses with mitigations for likely failures.",
        resource: "https://www.khanacademy.org/college-careers-more/personal-finance"
      }
    },
    "Data & Artificial Intelligence": {
      description: "Use data and AI responsibly to support decisions.",
      "Data Literacy": {
        name: "Data Literacy",
        description: "Clean data, identify bias, visualize results, and communicate uncertainty.",
        drill: "Clean a public dataset, create two honest visualizations, and publish a one-page analysis of limitations.",
        resource: "https://www.kaggle.com/learn"
      },
      "Machine Learning Basics": {
        name: "Machine Learning Basics",
        description: "Understand training, validation, metrics, leakage, and evaluation.",
        drill: "Build an explainable baseline model on a public dataset, compare cross-validation metrics, and audit false positives.",
        resource: "https://developers.google.com/machine-learning/crash-course"
      }
    }
  },

  "Tactical Mindset & Languages": {
    description: "Improve planning, learning, communication, and calm decision-making.",
    "Decision-Making": {
      description: "Reason clearly under uncertainty and review outcomes objectively.",
      "Pre-Mortem Planning": {
        name: "Pre-Mortem Planning",
        description: "Anticipate failure modes before acting and assign practical safeguards.",
        drill: "Plan a project with goals, risks, stop conditions, and a review; run a post-mortem after completion.",
        resource: "https://hbr.org/2007/09/performing-a-project-premortem"
      },
      "Memory and Recall": {
        name: "Memory and Recall",
        description: "Strengthen retention through retrieval practice and spaced repetition.",
        drill: "Use active recall daily for 15 minutes across 30 days and track which items move to longer intervals.",
        resource: "https://ncase.me/remember/"
      }
    },
    "Languages & Communication": {
      description: "Communicate across cultures and translate intent into clear action.",
      "Language Acquisition": {
        name: "Language Acquisition",
        description: "Build vocabulary, listening, speaking, reading, and cultural context consistently.",
        drill: "Study one target language for 20 minutes daily for eight weeks and hold a 10-minute conversation by the end.",
        resource: "https://www.duolingo.com/"
      },
      "High-Stakes Communication": {
        name: "High-Stakes Communication",
        description: "Structure concise requests, listen for risk, and resolve disagreement professionally.",
        drill: "Practice one briefing and one difficult conversation using clear intent, facts, constraints, and agreed next steps.",
        resource: "https://online-learning.harvard.edu/course/improving-your-communication-skills"
      }
    }
  }
};

export default SKILL_TREE;
