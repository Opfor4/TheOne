const SKILL_TREE = {
  title: "The One",
  description: "A practical, ethical super-spy knowledge map.",

  "01 // Physical Operations": {
    description: "Build the lawful fitness, movement, and survival baseline of a capable field operative.",
    "Strength & Conditioning": {
      description: "Train durable strength, work capacity, and repeatable performance.",
      "Progressive Strength": {
        name: "Progressive Strength",
        description: "Develop whole-body strength through measurable, repeatable training.",
        drill: "Follow a three-day strength plan for eight weeks; log squats, hinges, pushes, pulls, and carries.",
        resources: [
          { name: "NHS strength training", url: "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/" },
          { name: "NSCA exercise library", url: "https://www.nsca.com/education/videos/exercise-library/" },
          { name: "ACSM physical activity guidelines", url: "https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines" }
        ]
      },
      "Endurance Base": {
        name: "Endurance Base",
        description: "Improve aerobic capacity for long walks, work shifts, and sustained exertion.",
        drill: "Complete three conversational-zone sessions and one interval session each week for six weeks.",
        resources: [
          { name: "CDC activity guidance", url: "https://www.cdc.gov/physical-activity/php/about/index.html" },
          { name: "Polarized training overview", url: "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3438871/" }
        ]
      },
      "Mobility & Recovery": {
        name: "Mobility & Recovery",
        description: "Preserve range of motion, balance, sleep quality, and training consistency.",
        drill: "Complete a daily ten-minute mobility sequence and maintain a seven-day sleep and recovery log.",
        resources: [
          { name: "NHS mobility exercises", url: "https://www.nhs.uk/live-well/exercise/strength-and-flexibility-exercises/" },
          { name: "CDC sleep guidance", url: "https://www.cdc.gov/sleep/about/" }
        ]
      }
    },
    "Movement & Navigation": {
      description: "Move efficiently through familiar and unfamiliar environments.",
      "Map & Compass": {
        name: "Map & Compass",
        description: "Read topographic maps, orient direction, estimate distance, and plan routes.",
        drill: "Plan and complete a marked route with no GPS, recording bearings, pacing, and checkpoints.",
        resources: [
          { name: "US Army map reading", url: "https://www.google.com/search?q=US+Army+map+reading+field+manual" },
          { name: "OS maps of Britain", url: "https://getoutside.ordnancesurvey.co.uk/guides/" },
          { name: "NATO map symbols guide", url: "https://jcs.dtic.mil/" }
        ]
      },
      "Urban Navigation": {
        name: "Urban Navigation",
        description: "Navigate dense environments while identifying landmarks, exits, and route alternatives.",
        drill: "Walk a six-point route using offline maps, then redraw it from memory and mark alternate exits.",
        resources: [
          { name: "StreetComplete", url: "https://wiki.streetcomplete.app/" },
          { name: "OpenStreetMap", url: "https://www.openstreetmap.org/" },
          { name: "NGA mobile app guidance", url: "https://www.nga.mil/" }
        ]
      },
      "Escape & Evade Safety": {
        name: "Escape & Evade Safety",
        description: "Practice lawful situational awareness, route planning, and emergency response.",
        drill: "Build an evacuation plan with two routes, contacts, assembly points, and a communications fallback.",
        resources: [
          { name: "Ready.gov emergency planning", url: "https://www.ready.gov/plan" },
          { name: "Red Cross first aid", url: "https://www.redcross.org/take-a-class/first-aid" },
          { name: "FEMA disaster courses", url: "https://training.fema.gov/" }
        ]
      }
    },
    "Resilience & Medical": {
      description: "Recognize risks and respond calmly to injuries and emergencies.",
      "First Aid": {
        name: "First Aid",
        description: "Learn recognized first-aid priorities and emergency care procedures.",
        drill: "Complete a certified CPR and first-aid course and maintain a personal emergency kit.",
        resources: [
          { name: "Red Cross first aid", url: "https://www.redcross.org/take-a-class/first-aid" },
          { name: "St John Ambulance", url: "https://www.sja.org.uk/" },
          { name: "WHO emergency care", url: "https://www.who.int/teams/emergency-care" }
        ]
      },
      "Stress Tolerance": {
        name: "Stress Tolerance",
        description: "Improve recovery, attention control, and decision quality under pressure.",
        drill: "Train box breathing, use a two-minute reset before decisions, and debrief one stressful event weekly.",
        resources: [
          { name: "NCCIH relaxation techniques", url: "https://www.nccih.nih.gov/health/relaxation-techniques-for-health" },
          { name: "American Psychological Association stress", url: "https://www.apa.org/topics/stress" }
        ]
      }
    }
  },

  "02 // Tradecraft": {
    description: "Lawful influence, observation, planning, discretion, and interpersonal effectiveness.",
    "Human Operations": {
      description: "Communicate clearly and build trust without manipulation or coercion.",
      "Active Listening": {
        name: "Active Listening",
        description: "Reflect meaning accurately and ask open, ethical questions.",
        drill: "Conduct five conversations using a listen-reflect-check cycle and record what you learned.",
        resources: [
          { name: "MindTools active listening", url: "https://www.mindtools.com/a3qak9a/active-listening" },
          { name: "Harvard communication course", url: "https://professional.dce.harvard.edu/" }
        ]
      },
      "De-escalation": {
        name: "De-escalation",
        description: "Reduce tension, establish boundaries, and resolve conflict safely.",
        drill: "Practice a calm request, exit plan, and de-escalation script with a trusted training partner.",
        resources: [
          { name: "FBI negotiation resources", url: "https://leb.fbi.gov/articles" },
          { name: "NVC conflict process", url: "https://www.cnvc.org/" }
        ]
      },
      "Reading Social Context": {
        name: "Reading Social Context",
        description: "Observe norms, roles, incentives, and changes without stereotyping people.",
        drill: "In five public settings, record neutral observations, context, and confidence levels.",
        resources: [
          { name: "Situational awareness guide", url: "https://www.ready.gov/active-shooter" },
          { name: "Harvard social psychology", url: "https://www.coursera.org/learn/social-psychology" }
        ]
      }
    },
    "Operational Security": {
      description: "Limit preventable exposure and protect people, identities, and information.",
      "Personal OpSec": {
        name: "Personal OpSec",
        description: "Separate public and private identities with consent and proportional safeguards.",
        drill: "Create a threat model, inventory exposed accounts, reduce permissions, and document a recovery plan.",
        resources: [
          { name: "EFF Surveillance Self-Defense", url: "https://ssd.eff.org/" },
          { name: "CISA cyber guidance", url: "https://www.cisa.gov/secure-our-world" },
          { name: "NIST personal security", url: "https://www.nist.gov/cybersecurity" }
        ]
      },
      "Password & MFA": {
        name: "Password & MFA",
        description: "Use unique passwords, password managers, and strong authentication.",
        drill: "Audit critical accounts, migrate weak credentials, enable passkeys or MFA, and store recovery codes.",
        resources: [
          { name: "CISA MFA guidance", url: "https://www.cisa.gov/MFA" },
          { name: "EFF password guide", url: "https://ssd.eff.org/playlist/epic-how-tos" },
          { name: "Have I Been Pwned", url: "https://haveibeenpwned.com/" }
        ]
      },
      "Secure Communications": {
        name: "Secure Communications",
        description: "Choose communication tools based on metadata, threat model, and usability.",
        drill: "Compare Signal, email, SMS, and encrypted backups for a fictional event; document tradeoffs.",
        resources: [
          { name: "Signal", url: "https://support.signal.org/" },
          { name: "EFF secure messaging", url: "https://www.eff.org/pages/secure-messaging-scorecard" },
          { name: "NIST cryptographic guidance", url: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines" }
        ]
      }
    },
    "Planning & Briefing": {
      description: "Turn ambiguous goals into clear, reviewable operations.",
      "Mission Planning": {
        name: "Mission Planning",
        description: "Define objectives, constraints, stop conditions, contingencies, and success measures.",
        drill: "Plan a low-risk project using intent, constraints, resources, risks, timeline, and abort criteria.",
        resources: [
          { name: "Harvard premortem", url: "https://hbr.org/2007/09/performing-a-project-premortem" },
          { name: "FEMA planning basics", url: "https://training.fema.gov/" },
          { name: "Atlassian planning guide", url: "https://www.atlassian.com/agile/project-management" }
        ]
      },
      "Field Notes": {
        name: "Field Notes",
        description: "Capture observations with time, location, source, uncertainty, and provenance.",
        drill: "Maintain a structured notebook for one week using action, evidence, source, and next-step fields.",
        resources: [
          { name: "WHO documentation guidance", url: "https://www.who.int/" },
          { name: "Bellingcat investigation resources", url: "https://www.bellingcat.com/category/resources/" }
        ]
      }
    }
  },

  "03 // Intelligence & OSINT": {
    description: "Collect and verify publicly available information ethically, lawfully, and with source discipline.",
    "Research Fundamentals": {
      description: "Build repeatable collection and verification habits.",
      "Search Operators": {
        name: "Search Operators",
        description: "Use exact phrases, exclusions, date ranges, file types, and domain filters.",
        drill: "Solve ten OSINT-style search challenges and record the exact query that found the evidence.",
        resources: [
          { name: "Google search operators", url: "https://support.google.com/websearch/answer/2466433" },
          { name: "Bing advanced search", url: "https://support.microsoft.com/en-us/topic/advanced-search-options" },
          { name: "OSINT search framework", url: "https://osintframework.com/" }
        ]
      },
      "Source Evaluation": {
        name: "Source Evaluation",
        description: "Assess provenance, incentives, corroboration, and uncertainty.",
        drill: "Evaluate two claims with an evidence matrix and a confidence-rated summary.",
        resources: [
          { name: "First Draft verification", url: "https://firstdraftnews.org/" },
          { name: "FactCheck.org", url: "https://www.factcheck.org/" },
          { name: "Bellingcat resource guide", url: "https://www.bellingcat.com/resources/" }
        ]
      },
      "Archive & Provenance": {
        name: "Archive & Provenance",
        description: "Capture and preserve evidence so an independent reviewer can verify it.",
        drill: "Archive a public page, record URL and capture time, then compare the current and archived versions.",
        resources: [
          { name: "Internet Archive", url: "https://archive.org/" },
          { name: "Wayback Machine", url: "https://web.archive.org/" },
          { name: "Memento Archive", url: "https://timetravel.mementoweb.org/" }
        ]
      }
    },
    "Geospatial Intelligence": {
      description: "Use maps, imagery, and geographic context to explain a location.",
      "Geolocation": {
        name: "Geolocation",
        description: "Identify locations from landscapes, architecture, shadows, signs, and road features.",
        drill: "Geolocate five consented practice images and publish a method, evidence, and confidence rating.",
        resources: [
          { name: "Geolocation research guide", url: "https://osintframework.com/" },
          { name: "GeoGuessr", url: "https://www.geoguessr.com/" },
          { name: "Mapillary", url: "https://www.mapillary.com/" }
        ]
      },
      "Satellite & Imagery": {
        name: "Satellite & Imagery",
        description: "Compare imagery, dates, map layers, and sensor perspectives responsibly.",
        drill: "Measure and document a change between two historical map or satellite views.",
        resources: [
          { name: "Google Earth", url: "https://earth.google.com/" },
          { name: "Sentinel Hub", url: "https://www.sentinel-hub.com/" },
          { name: "NASA Worldview", url: "https://worldview.earthdata.nasa.gov/" }
        ]
      },
      "Flight & Maritime Tracking": {
        name: "Flight & Maritime Tracking",
        description: "Interpret public tracking data and understand its limitations.",
        drill: "Track one public vessel or aircraft and correlate movements with published schedules or ports.",
        resources: [
          { name: "MarineTraffic", url: "https://www.marinetraffic.com/" },
          { name: "Flightradar24", url: "https://www.flightradar24.com/" },
          { name: "ADS-B Exchange", url: "https://globe.adsbexchange.com/" }
        ]
      }
    },
    "Digital Investigations": {
      description: "Investigate public digital footprints and verify media.",
      "Image Verification": {
        name: "Image Verification",
        description: "Check image provenance, edit history, metadata, and context.",
        drill: "Verify a news image with reverse search, archives, shadows, landmarks, and original reporting.",
        resources: [
          { name: "InVID verification tools", url: "https://www.invid-project.eu/tools-and-services/invid-verification-plugin/" },
          { name: "Google Lens", url: "https://lens.google/" },
          { name: "ExifTool", url: "https://exiftool.org/" }
        ]
      },
      "Username & Account Research": {
        name: "Username & Account Research",
        description: "Understand public account reuse, profile context, and platform-specific evidence.",
        drill: "Research a fictional persona using public profiles and document evidence with confidence levels.",
        resources: [
          { name: "OSINT Framework", url: "https://osintframework.com/" },
          { name: "Username search resources", url: "https://whatsmyname.app/" },
          { name: "EPI Toolkit", url: "https://epi.arkadiyst.com/" }
        ]
      },
      "Network Analysis": {
        name: "Network Analysis",
        description: "Map relationships and communities without inferring intent from association alone.",
        drill: "Build a two-hop graph from public records and label evidence strength on every connection.",
        resources: [
          { name: "Maltego Community", url: "https://www.maltego.com/" },
          { name: "Kumu", url: "https://kumu.io/" },
          { name: "Gephi", url: "https://gephi.org/" }
        ]
      }
    }
  },

  "04 // Cyber Operations": {
    description: "Understand systems, defend technology, and practice computing in authorized environments.",
    "Security Foundations": {
      description: "Learn the defensive baseline for devices and accounts.",
      "Linux Fundamentals": {
        name: "Linux Fundamentals",
        description: "Use the shell for files, processes, permissions, logs, and automation.",
        drill: "Install Linux in a VM and complete 40 shell tasks covering permissions, pipes, grep, and scripting.",
        resources: [
          { name: "OverTheWire Bandit", url: "https://overthewire.org/wargames/bandit/" },
          { name: "Linux Journey", url: "https://linuxjourney.com/" },
          { name: "Linux Foundation intro", url: "https://training.linuxfoundation.org/training/introduction-to-linux/" }
        ]
      },
      "Network Fundamentals": {
        name: "Network Fundamentals",
        description: "Understand addresses, DNS, routing, ports, HTTP, TLS, and packet behavior.",
        drill: "Draw a home-network topology and explain DNS, DHCP, NAT, TLS, and routing from observed traffic.",
        resources: [
          { name: "Cisco Networking Basics", url: "https://skillsforall.com/course/networking-basics" },
          { name: "Wireshark training", url: "https://www.wireshark.org/docs/" },
          { name: "Cloudflare learning center", url: "https://www.cloudflare.com/learning/" }
        ]
      },
      "Malware Defense": {
        name: "Malware Defense",
        description: "Recognize phishing, unsafe downloads, exploit risk, and suspicious behavior.",
        drill: "Complete a phishing lab and implement patching, endpoint protection, backups, and least privilege.",
        resources: [
          { name: "CISA secure our world", url: "https://www.cisa.gov/secure-our-world" },
          { name: "SANS Cyber Aces", url: "https://www.sans.org/cyberaces/" },
          { name: "Google phishing quiz", url: "https://phishingquiz.withgoogle.com/" }
        ]
      }
    },
    "Authorized Hacking": {
      description: "Practice offensive concepts only in legal labs and explicitly approved systems.",
      "Web Security": {
        name: "Web Security",
        description: "Understand authorization, injection, XSS, CSRF, and secure session design.",
        drill: "Complete OWASP Juice Shop or PortSwigger labs and write a fix for every finding.",
        resources: [
          { name: "PortSwigger Academy", url: "https://portswigger.net/web-security" },
          { name: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/" },
          { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" }
        ]
      },
      "Capture the Flag": {
        name: "Capture the Flag",
        description: "Apply defensive and analytical skills in gamified, isolated environments.",
        drill: "Complete five beginner CTF challenges in web, crypto, forensics, or Linux categories.",
        resources: [
          { name: "PicoCTF", url: "https://picoctf.org/" },
          { name: "TryHackMe", url: "https://tryhackme.com/" },
          { name: "Hack The Box Academy", url: "https://academy.hackthebox.com/" }
        ]
      }
    },
    "Privacy Engineering": {
      description: "Build systems that collect less and protect users by default.",
      "Threat Modeling": {
        name: "Threat Modeling",
        description: "Identify assets, boundaries, actors, abuse cases, and mitigations.",
        drill: "Threat-model a simple app using STRIDE and write prioritized mitigations.",
        resources: [
          { name: "OWASP threat modeling", url: "https://owasp.org/www-community/Threat_Modeling" },
          { name: "Microsoft SDL threat modeling", url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool" }
        ]
      },
      "Encryption in Practice": {
        name: "Encryption in Practice",
        description: "Understand TLS, encryption at rest, key rotation, and secure backups.",
        drill: "Configure encrypted disk storage and backups for a lab machine, then rehearse restoration.",
        resources: [
          { name: "NIST cryptography", url: "https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines" },
          { name: "Let's Encrypt", url: "https://letsencrypt.org/" },
          { name: "Age encryption", url: "https://age-encryption.org/" }
        ]
      }
    }
  },

  "05 // Fieldcraft & Logistics": {
    description: "Plan practical travel, equipment, contingencies, and calm execution.",
    "Travel Readiness": {
      description: "Prepare legally and responsibly for regional and international travel.",
      "Trip Planning": {
        name: "Trip Planning",
        description: "Build routes, documents, contacts, reservations, and contingencies.",
        drill: "Create a complete two-city itinerary with offline maps and emergency alternatives.",
        resources: [
          { name: "U.S. State travel guidance", url: "https://travel.state.gov/" },
          { name: "SmarterTravel planning", url: "https://www.smartertravel.com/" },
          { name: "Red Cross Go Bag", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html" }
        ]
      },
      "Border & Customs": {
        name: "Border & Customs",
        description: "Understand documents, declarations, and lawful cross-border expectations.",
        drill: "Review destination rules, passport validity, transit, insurance, and prohibited items before travel.",
        resources: [
          { name: "U.S. Customs and Border Protection", url: "https://www.cbp.gov/travel" },
          { name: "IATA travel centre", url: "https://www.iatatravelcentre.com/" },
          { name: "State department country info", url: "https://travel.state.gov/content/travel/en/international-travel/International-Travel-Country-Information-Pages.html" }
        ]
      }
    },
    "Logistics": {
      description: "Select durable gear and make systems reliable.",
      "Pack Systems": {
        name: "Pack Systems",
        description: "Organize clothing, tools, documents, power, medical items, and spares.",
        drill: "Pack for a three-day trip and conduct a weight, access, duplication, and failure-mode audit.",
        resources: [
          { name: "Ready.gov supplies", url: "https://www.ready.gov/kit" },
          { name: "REI packing resources", url: "https://www.rei.com/learn/expert-advice/packing-light.html" }
        ]
      },
      "Bug-Out Legal Safety": {
        name: "Bug-Out Legal Safety",
        description: "Prepare emergency options without weapons, secrecy, or unsafe improvisation.",
        drill: "Create a safe family or team evacuation plan with public shelters and transport alternatives.",
        resources: [
          { name: "Ready.gov evacuation", url: "https://www.ready.gov/evacuation" },
          { name: "FEMA evacuation planning", url: "https://www.fema.gov/emergency-managers/individuals-communities" }
        ]
      }
    }
  },

  "06 // Languages & Influence": {
    description: "Communicate across cultures and explain ideas clearly.",
    "Language Learning": {
      description: "Build useful language ability through recall and real practice.",
      "Daily Language System": {
        name: "Daily Language System",
        description: "Use spaced repetition, listening, speaking, reading, and feedback.",
        drill: "Study 20 minutes daily for eight weeks, with one weekly recorded speaking exercise.",
        resources: [
          { name: "Anki", url: "https://apps.ankiweb.net/" },
          { name: "Duolingo", url: "https://www.duolingo.com/" },
          { name: "Language Transfer", url: "https://www.languagetransfer.org/" }
        ]
      },
      "Cross-Cultural Communication": {
        name: "Cross-Cultural Communication",
        description: "Understand context, politeness, directness, and local norms.",
        drill: "Prepare for a real interaction using one briefing, three cultural norms, and one debrief.",
        resources: [
          { name: "Culture Crossing", url: "https://culturecrossing.net/" },
          { name: "Hofstede insights", url: "https://www.hofstede-insights.com/" }
        ]
      }
    },
    "Persuasion & Media": {
      description: "Influence ethically and identify manipulative communication.",
      "Ethical Persuasion": {
        name: "Ethical Persuasion",
        description: "Frame evidence, respond to objections, and preserve informed consent.",
        drill: "Present the same proposal to two audiences with explicit assumptions and a testable offer.",
        resources: [
          { name: "Harvard project on negotiation", url: "https://www.pon.harvard.edu/" },
          { name: "FBI behavioral science", url: "https://leb.fbi.gov/" }
        ]
      },
      "Media Literacy": {
        name: "Media Literacy",
        description: "Recognize framing, manipulation, missing context, and synthetic media.",
        drill: "Compare five reports across sources and label claims, evidence, uncertainty, and provenance.",
        resources: [
          { name: "News Literacy Project", url: "https://newslit.org/" },
          { name: "First Draft", url: "https://firstdraftnews.org/" },
          { name: "SIFT method", url: "https://hapgood.us/2019/06/19/sift-information-evaluation/" }
        ]
      }
    }
  },

  "07 // Engineering & Analysis": {
    description: "Build, measure, automate, and explain useful systems.",
    "Software Engineering": {
      description: "Create reliable tools and understand the full development lifecycle.",
      "Programming Foundations": {
        name: "Programming Foundations",
        description: "Use variables, functions, collections, errors, tests, and version control.",
        drill: "Ship a tested command-line tool with input validation, documentation, and continuous checks.",
        resources: [
          { name: "CS50", url: "https://cs50.harvard.edu/x/" },
          { name: "FreeCodeCamp", url: "https://www.freecodecamp.org/" },
          { name: "Git official book", url: "https://git-scm.com/book/en/v2" }
        ]
      },
      "Web Engineering": {
        name: "Web Engineering",
        description: "Build accessible, resilient, and observable web applications.",
        drill: "Build a small application with semantic markup, automated tests, and clear deployment notes.",
        resources: [
          { name: "MDN web docs", url: "https://developer.mozilla.org/" },
          { name: "Web.dev", url: "https://web.dev/" },
          { name: "The Odin Project", url: "https://www.theodinproject.com/" }
        ]
      },
      "Automation": {
        name: "Automation",
        description: "Replace repetitive work with reviewed, testable scripts.",
        drill: "Automate one research or reporting task and include logs, validation, and rollback.",
        resources: [
          { name: "Python automation", url: "https://automatetheboringstuff.com/" },
          { name: "GitHub Actions docs", url: "https://docs.github.com/en/actions" },
          { name: "Ansible docs", url: "https://docs.ansible.com/" }
        ]
      }
    },
    "Data & Artificial Intelligence": {
      description: "Clean, visualize, and evaluate data while communicating uncertainty.",
      "Data Literacy": {
        name: "Data Literacy",
        description: "Identify bias, clean records, visualize findings, and explain limitations.",
        drill: "Clean a public dataset, create two honest charts, and publish a limitations section.",
        resources: [
          { name: "Khan Academy statistics", url: "https://www.khanacademy.org/math/statistics-probability" },
          { name: "DataCamp", url: "https://www.datacamp.com/" },
          { name: "Tableau free training", url: "https://www.tableau.com/learn/training" }
        ]
      },
      "Machine Learning": {
        name: "Machine Learning",
        description: "Understand training, validation, leakage, metrics, and model limitations.",
        drill: "Build a baseline model, compare cross-validation, audit errors, and document risk.",
        resources: [
          { name: "Google ML crash course", url: "https://developers.google.com/machine-learning/crash-course" },
          { name: "Fast.ai", url: "https://course.fast.ai/" },
          { name: "scikit-learn", url: "https://scikit-learn.org/stable/user_guide.html" }
        ]
      },
      "AI Safety & Evaluation": {
        name: "AI Safety & Evaluation",
        description: "Test AI systems for accuracy, bias, privacy, prompt abuse, and overconfidence.",
        drill: "Run a small red-team test plan and publish pass, fail, and uncertainty criteria.",
        resources: [
          { name: "MITRE ATLAS", url: "https://atlas.mitre.org/" },
          { name: "OWASP LLM Top 10", url: "https://genai.owasp.org/llmtop10/" },
          { name: "NIST AI RMF", url: "https://www.nist.gov/itl/ai-risk-management-framework" }
        ]
      }
    },
    "Systems Thinking": {
      description: "Understand dependencies, feedback, constraints, and failure.",
      "Systems Mapping": {
        name: "Systems Mapping",
        description: "Represent components, relationships, feedback, and control points.",
        drill: "Map a real process and write three testable hypotheses with mitigations.",
        resources: [
          { name: "Systems Innovation", url: "https://systemsinnovation.io/" },
          { name: "MIT system dynamics", url: "https://ocw.mit.edu/courses/system-dynamics/" }
        ]
      },
      "Project Retrospectives": {
        name: "Project Retrospectives",
        description: "Review decisions, outcomes, evidence, and future safeguards.",
        drill: "Run a blameless postmortem with timeline, causes, fixes, and owners.",
        resources: [
          { name: "Google SRE postmortems", url: "https://sre.google/sre-book/postmortem-culture/" },
          { name: "Atlassian retrospectives", url: "https://www.atlassian.com/team-playbook/plays/retrospective" }
        ]
      }
    }
  },

  "08 // Survival & Preparedness": {
    description: "Prepare for emergencies with lawful, low-risk, practical skills.",
    "Emergency Preparedness": {
      description: "Plan for short disruptions and evacuations.",
      "Emergency Communications": {
        name: "Emergency Communications",
        description: "Maintain contact plans and fallback methods during outages.",
        drill: "Create a family or team contact card with primary, fallback, and out-of-area options.",
        resources: [
          { name: "Ready.gov communications", url: "https://www.ready.gov/plan" },
          { name: "Amateur radio licensing", url: "https://www.arrl.org/getting-your-license" }
        ]
      },
      "Emergency Kit": {
        name: "Emergency Kit",
        description: "Maintain water, light, medical items, documents, power, and weather protection.",
        drill: "Inspect and rotate a three-day kit; document missing items and expiration dates.",
        resources: [
          { name: "Ready.gov emergency kit", url: "https://www.ready.gov/kit" },
          { name: "Red Cross Go Bag", url: "https://www.redcross.org/get-help/how-to-prepare-for-emergencies.html" }
        ]
      },
      "Shelter Planning": {
        name: "Shelter Planning",
        description: "Identify safe public shelters and temporary housing options.",
        drill: "Locate three official shelter options and add transport and accessibility requirements.",
        resources: [
          { name: "FEMA shelters", url: "https://www.fema.gov/emergency-managers/individuals-communities" },
          { name: "Red Cross shelter services", url: "https://www.redcross.org/find-help/shelter-find.html" }
        ]
      }
    },
    "Wilderness Safety": {
      description: "Recognize and reduce ordinary outdoor risks.",
      "Heat & Cold Safety": {
        name: "Heat & Cold Safety",
        description: "Plan clothing, hydration, weather checks, and warning-sign response.",
        drill: "Complete a seasonal exposure plan and rehearse stop, hydrate, warm, and seek-help actions.",
        resources: [
          { name: "CDC heat guidance", url: "https://www.cdc.gov/heat-health/" },
          { name: "NWS cold weather safety", url: "https://www.weather.gov/safety/cold" }
        ]
      },
      "Water & Fire Safety": {
        name: "Water & Fire Safety",
        description: "Practice conservative water, fire, campsite, and weather decisions.",
        drill: "Complete a certified water or outdoor safety course and conduct a campsite risk audit.",
        resources: [
          { name: "Leave No Trace", url: "https://lnt.org/" },
          { name: "USGS water safety", url: "https://www.usgs.gov/" },
          { name: "US Forest Service fire safety", url: "https://www.fs.usda.gov/" }
        ]
      }
    }
  }
};

window.SKILL_TREE = SKILL_TREE;
