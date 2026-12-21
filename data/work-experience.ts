// Update work experiences to use direct image paths
// Example data structure for work experience
export type WorkExperience = {
  title: string
  company: string
  period: string
  description: string
  longDescription?: string
  stats?: string[]
  image: string
  images?: string[] // Additional images for the popup
  skills: string[]
  link: string
  slug: string
  progression?: {
    role: string
    period: string
    description?: string
  }[]
  // School club roles; the entry renders them grouped by club and by grade from this one list
  schoolRoles?: SchoolRole[]
}

export type SchoolRole = {
  club: string
  role: string
  period: string
  grades: number[]
  gradeLabel: string
}

export const workExperiences: WorkExperience[] = [
  {
    title: "Founder & Executive Director",
    company: "Dr. Interested",
    period: "Sep 2023 to Present",
    description: "Leading Dr. Interested, I design programs and initiatives that empower youth through mentorship, advocacy, and impactful events. I guide a team of students, fostering community engagement and creating opportunities that reach thousands nationally and internationally.",
    longDescription: "As Founder & Executive Director, I lead Dr. Interested to engage youth globally, organize impactful events, and foster mentorship programs, impacting 389,000+ youth across 129 countries and territories and collaborating with medical student advisors to create research, advocacy, and educational opportunities across multiple continents.",
    stats: [
      "389,000+ youth impacted",
      "11 million+ reached",
      "129 countries and territories",
      "2,200 members and 328 executives in 16 countries",
      "600 volunteers and 6,800 volunteer hours in 2026",
      "Worked with 4 MPs and 1 Senator to connect youth with elected officials and advance education advocacy",
      "45+ events",
      "$60,000+ in combined revenue across 2025 and 2026",
      "15 Med Student Advisors",
      "Over 250 participants in our 2025 research competition",
    ],
    image: "/drinterested.png",
    skills: ["Leadership", "Advocacy", "Global Outreach", "Public Speaking", "Program Management"],
    link: "/experience/drinterested",
    slug: "dr-interested-founder",
    progression: [
      {
        role: "Explore3 Program Club Lead",
        period: "2025–Present",
        description: "Co-leading with HIEH, YLA, and LibSci on the Explore3 Case Competition, first held at the University of Toronto Mississauga in November 2025.",
      },
    ],
  },
  {
    title: "National High School Group Co-Lead",
    company: "Results Canada",
    period: "Sep 2023 to Present",
    description: "Led campaigns to raise awareness on global poverty and youth engagement. Received the Outstanding Youth Award.",
    longDescription: "Led a group of 49 members nationwide, raising awareness on global poverty and youth engagement. Served as a Panel Speaker for the Results Action Kickoff in May 2025 and delivered a November 2025 Action Kickoff talk on how to publish LTEs. Awarded the Outstanding Youth Award (one of two nationally). Featured in World Youth Skills Day in both 2024 and 2025, with 11 letters to the editor and 2 op eds published and 200+ hours of advocacy contributed.",
    stats: [
      "Led a group of 49 members nationwide",
      "Contributed 200+ hours",
      "Panel Speaker – Results Action Kickoff May 2025",
      "Speaker – November 2025 Action Kickoff (How to Publish LTEs)",
      "Awarded the 2025 Outstanding Youth Award, the 2025 Leadership Excellence Merit Badge and the 2026 merit badge",
      "Paid lead actor in a 2026 Results Canada advocacy ad",
      "11 letters to the editor and 2 op eds published",
      "Featured in World Youth Skills Day (2024 & 2025)"
    ],
    image: "/results.jpg",
    skills: ["Advocacy", "Writing", "Public Speaking", "Leadership", "Campaign Management"],
    link: "https://resultscanada.ca/celebrating-our-volunteer-award-winners-2/#:~:text=2025%20volunteers%20award,Mukhi%20(Mississauga%20group)",
    slug: "results-canada-advocate",
    progression: [
      {
        role: "General Member (with voting rights)",
        period: "2023–2024",
        description: "Participated in advocacy campaigns and contributed to group decisions."
      }
    ]
  },
  {
    title: "President",
    company: "SPIHC Toronto (Student Partners In Health Canada, Toronto chapter)",
    period: "2026 to Present",
    description: "Started and lead the Toronto chapter of Student Partners In Health Canada, organizing student engagement in global health equity.",
    image: "/spihc-toronto-logo.png",
    skills: ["Global Health", "Health Equity", "Leadership", "Student Engagement"],
    link: "",
    slug: "spihc-toronto-president",
    progression: [
      {
        role: "Chapter Lead",
        period: "2026",
      },
    ],
  },
  {
    title: "Co-Chair",
    company: "5Rights Youth Council (5Rights Foundation)",
    period: "May 2026 – Present",
    description: "Elected as one of two Co-Chairs (spokespersons) of the 5Rights Youth Council, helping advance children's digital rights, online safety, and youth-centered policy and research.",
    longDescription: "As Co-Chair of the 5Rights Youth Council, I was elected as one of two youth spokespersons to help lead the council's work on digital rights, online safety, and policy engagement. I represent youth voice in research, advocacy, and initiatives that shape safer digital environments for children and young people, including contributing to a video for the AI for Good Summit in Geneva.",
    stats: [
      "Elected Co-Chair (1 of 2 spokespersons)",
      "Youth digital rights advocacy",
      "Policy and research input",
      "Online safety focus",
      "Took part by video in the AI for Good Global Summit, Geneva (2026)"
    ],
    image: "/5rights-youth-council-2026.png",
    skills: ["Digital Rights", "Youth Advocacy", "Policy Engagement", "Online Safety", "Research"],
    link: "https://5rightsfoundation.com/",
    slug: "5rights-youth-council-2026",
    progression: [
      {
        role: "Youth Council Member",
        period: "2025 – May 2026",
        description: "Joined the 5Rights Youth Council to help advance children's digital rights, online safety, and youth-centered policy and research before being elected Co-Chair.",
      },
    ],
  },
  {
    title: "Youth Advisor and Researcher, five active roles",
    company: "The Hospital for Sick Children (SickKids)",
    period: "Sep 2023 to Present",
    description: "Five active youth advisory and research roles at SickKids: Co-Knowledge Mobilization Champion on the OPTIMAL team grant, iKT Panel member on the Ontario school phone ban study, and youth advisor on the Engagement Ecosystem Study, One Child Every Child and Mind Over Media.",
    longDescription: "My work at SickKids started in September 2023 as an auditory research volunteer with the cochlear implant program, the same kind of care that changed my own hearing. It grew into five active roles. On OPTIMAL, a study of youth social media use and wellbeing, I was a youth principal applicant on the February 2025 CIHR grant submission. When that round wasn't funded, I stayed on as a paid youth advisor, co-facilitating the February 2026 engagement sessions with youth participants and helping shape the study questions. In May 2026 I became Co-Knowledge Mobilization Champion for the resubmission to the CIHR Team Grant: Healthy Youth call, sent in June 2026. Since August 2026 I have sat on the Division of Adolescent Medicine iKT Panel, advising a study of Ontario's school phone ban. In November 2026 I was interviewed and selected as a youth advisor on the Engagement Ecosystem Study with the SickKids Office of Engagement, where I reviewed the advisory group's terms of reference and sent suggestions. In December 2026 I joined the youth advisory groups for One Child Every Child and for Mind Over Media, a Children's Healthcare Canada project with SickKids, both on social media and child health.",
    stats: [
      "5 active roles across 4 studies and 1 advisory panel",
      "Co-Knowledge Mobilization Champion, OPTIMAL (CIHR Team Grant: Healthy Youth resubmission, June 2026)",
      "Youth principal applicant on the February 2025 OPTIMAL CIHR grant",
      "Co-facilitated OPTIMAL youth engagement sessions (February 2026)",
      "iKT Panel member, Ontario school phone ban study (since August 2026)",
      "Youth advisor, Engagement Ecosystem Study: selected by interview, reviewed the terms of reference (Nov to Dec 2026)",
      "Youth advisor, One Child Every Child and Mind Over Media (joined December 2026)",
      "Auditory research volunteer with the cochlear implant program since September 2023",
    ],
    image: "/sickkids.jpg",
    skills: ["Research", "Youth Engagement", "Knowledge Mobilization", "Qualitative Data Collection", "Facilitation", "Health Policy"],
    link: "",
    slug: "sickkids-youth-advisor",
    progression: [
      { role: "Co-Knowledge Mobilization Champion, OPTIMAL", period: "May 2026 to Present", description: "Co-leading how OPTIMAL's findings reach youth, families and decision makers, for the CIHR Team Grant: Healthy Youth resubmission." },
      { role: "Member, iKT Panel, Division of Adolescent Medicine", period: "Aug 2026 to Present", description: "Advising a study of the Ontario school phone ban." },
      { role: "Youth Advisor, Engagement Ecosystem Study", period: "Nov 2026 to Present", description: "Selected after an interview; reviewed the youth advisory terms of reference and sent suggestions." },
      { role: "Youth Advisor, One Child Every Child", period: "Dec 2026 to Present", description: "Youth advisory group on social media and child health." },
      { role: "Youth Advisor, Mind Over Media (Children's Healthcare Canada and SickKids)", period: "Dec 2026 to Present", description: "Youth advisory group on social media and child health." },
      { role: "Youth Advisor, OPTIMAL (paid, contract)", period: "Jan 2026 to May 2026", description: "Co-facilitated youth engagement sessions and qualitative data collection through participant discussions." },
      { role: "Youth Principal Applicant, OPTIMAL CIHR grant", period: "2024 to 2025", description: "Helped shape the study questions for the February 2025 CIHR grant submission." },
      { role: "Auditory Research Volunteer, Cochlear Implant Program", period: "From Sep 2023", description: "Supported data collection and research tasks for the cochlear implant program." },
    ],
  },
  {
    title: "Youth Collective Member and Advisor",
    company: "KPE Rethink Sport Collective, University of Toronto",
    period: "2024–Present",
    description: "Engaging in national sport research and youth advocacy, reviewing work and signing recommendations shaping the future of sport in Canada. Advise on sport policy for the Rethink Sport Collective.",
    longDescription: "As a Youth Collective Member, I contribute to national research and youth advocacy initiatives focused on shaping the future of sport in Canada. Reviewed and provided feedback on a poster presented at the NASPSPA Conference, and signed recommendations submitted to the Future of Sport in Canada Commission, supporting evidence-based youth engagement in sport.",
    stats: ["Co-author, RE.sport Youth Sport Delphi study (final round Oct 2026)", "Gave feedback on the RE.sport Uniform Study illustrations (Oct 2026)", "Poster reviewed for NASPSPA Conference", "Recommendations signed for Future of Sport Commission"],
    image: "/uoftkpe_logo.jpg",
    skills: ["Research", "Advocacy", "Data Analysis", "Public Speaking"],
    link: "https://www.rethinksportproject.com/general-5",
    slug: "kpe-youth-collective",
  },
  {
    title: "Youth Advisory Committee Member",
    company: "Aga Khan Foundation Canada",
    period: "Apr 2026 to Present",
    description: "Serving on AKFC's Youth Advisory Committee, contributing to content creation, outreach and engagement, research and evaluation, and subcommittee work.",
    longDescription: "As a member of AKFC's Youth Advisory Committee, I collaborate with peers across Canada on content creation, outreach and engagement, and research and evaluation. I also participate in up to two subcommittees focused on areas such as communications, research, and priority initiatives.",
    stats: [
      "Content creation",
      "Outreach and engagement",
      "Research and evaluation",
      "Up to 2 subcommittees"
    ],
    image: "/akfc-yac-2026.png",
    skills: ["Youth Advisory", "Content Creation", "Outreach", "Research", "Community Engagement"],
    link: "https://www.akfc.ca/yac-recruitment/#1748574966734-b6fa013e-4f95",
    slug: "akfc-yac-2026",
  },
  {
    title: "High School Committee Chair",
    company: "National Youth Advisory Council (NYAC) of the Mood Disorders Society of Canada",
    period: "Feb 2026 – Present",
    description: "Leading the High School Committee within the National Youth Advisory Council to advance youth-led mental health initiatives across Canada.",
    longDescription: "As High School Committee Chair, I lead and mentor a national network of student leaders to design and implement advocacy, awareness, and engagement campaigns. I collaborate with council members and stakeholders to strengthen youth voice in mental health policy and programming, spearheading projects focused on accessibility, equity, and peer support while facilitating strategic planning and execution with measurable community impact.",
    stats: [
      "Leading the NYAC High School Committee",
      "Mentoring a national network of student leaders",
      "Driving advocacy, awareness, and engagement campaigns",
      "Collaborating on youth mental health policy and programming",
      "Facilitating planning and implementation of high-impact initiatives",
      "Joined the NYAC Research Committee for the Pan Canadian Survey (Dec 2026)",
      "Youth advisor on the Elephant in the Room committee and its Catch the Elephant video series"
    ],
    image: "/NYACofMDSC.png",
    skills: ["Youth Advocacy", "Mental Health Awareness", "Leadership", "Strategic Planning", "Community Engagement"],
    link: "https://mdsc.ca/nyac/#:~:text=of%20Fundraising%20Professionals.-,High%20School%20Committee,-Adil%20Mukhi%20%7C%20High",
    slug: "nyac-mdsc-volunteer",
    progression: [
      {
        role: "General Volunteer",
        period: "Jun 2025 – Jan 2026",
        description: "Contributed to national youth mental health initiatives and supported advocacy efforts across Canada."
      }
    ]
  },
  {
    title: "Youth Council Member",
    company: "Eco Brothers Youth Council",
    period: "2025 to Present",
    description: "Contributed to local environmental advocacy and youth initiatives, including a 20 hour review of the sustainability children's book Building a Better Future: Luna's Journey Through Sustainability (Aug 2025).",
    image: "/ecobrothers.png",
    skills: ["Environmental Advocacy", "Leadership", "Event Planning"],
    link: "https://www.ecobrothersinc.org/meet-the-team-1?pgid=lyhb4q9o-a578f188-2145-41e8-ae65-89b812b0333c",
    slug: "eco-brothers",
  },
  {
    title: "Youth Advisor and Program Facilitator",
    company: "Children First Canada",
    period: "2024 to Present",
    description: "Youth contributor to the 2026 Raising Canada Report, facilitator for the Young Canadians' Parliament and the SDG Accelerator Program, and member of the YCP Focus Circle, sharing youth perspectives on children's rights and policy.",
    longDescription:
      "Reviewed the Raising Canada Report (2024) and attended a consultation with the Office of the Privacy Commissioner of Canada. In 2025, I facilitated the SDG Accelerator Program, leading a group of 6 students through 8 workshops that taught the Sustainable Development Goals to youth ages 6 to 16. In November 2025, I was invited to co-host the Young Canadians' Parliament, and I facilitated a youth group through the 2025 to 2026 Young Canadians' Parliament sessions. In 2026, I helped write the youth infographic for the 2026 Raising Canada Report, scripted and filmed a social media video on poverty and food insecurity for the report launch, and joined the youth media roster for interviews about the report. I also took part in the YCP Focus Circle, the Digital Media Bootcamp, and two youth research studies shared through Children First Canada, and attended The Future is NOW! Youth Changemakers Summit on October 16, 2026 as an awards finalist. I have been invited to co-present the Being, Belonging, Becoming program to Ontario teachers at the OHASSTA Reframing Perspectives Conference on November 7, 2026.",
    stats: [
      "Co-host, Young Canadians' Parliament (2025 to 2026): 50+ youth over 10 weeks, co-hosting 4 MPs in week 8",
      "Facilitator, SDG Accelerator Program (2025): 8 workshops for youth ages 6 to 16, leading a group of 6 students",
      "Youth contributor, 2026 Raising Canada Report infographic",
      "Raising Canada 2026 social media video on poverty and food insecurity",
      "Youth media roster, 2026 Raising Canada Report",
      "YCP Focus Circle member (Summer 2026)",
      "The Future is NOW! Awards 2026 finalist and Youth Changemakers Summit participant",
      "Invited co-presenter, OHASSTA Reframing Perspectives Conference (Nov 7, 2026)",
      "Reviewed the Raising Canada Report (2024) and attended a Privacy Commissioner consultation",
    ],
    image: "/childernfirstcanada.jpg",
    skills: ["Youth Advocacy", "Policy Input", "Report Analysis", "Facilitation", "Workshop Facilitation", "Education", "Media Engagement", "Research"],
    link: "https://www.childrenfirstcanada.com/",
    slug: "children-first-advising",
    progression: [
      {
        role: "SDG Accelerator Program Facilitator",
        period: "2025",
        description: "Taught the Sustainable Development Goals to youth ages 6 to 16 across 8 workshops, leading a group of 6 students.",
      },
    ],
  },
  {
    title: "General Member",
    company: "Young Canadian Roundtable on Health (YCRH)",
    period: "2024–Present",
    description: "Participated in national youth health projects, contributing to research, policy, and advocacy initiatives across Canada.",
    longDescription: "Supported the CIHR grant submission for the OPTIMAL Project (SickKids) studying youth social media use. Collaborated with 20+ members nationwide on youth health equity projects, policy recommendations, and consultations. Created over 8 social media posts for the YCRH network to amplify youth voices in health policy and advocacy.",
    stats: [
      "20+ members collaborated with",
      "1 national research project",
      "Policy recommendations submitted",
      "8+ social media posts created for YCRH network"
    ],
    image: "/ycrh.jpg",
    skills: ["Health Policy", "Research", "Advocacy", "Collaboration"],
    link: "",
    slug: "ycrh-general-member"
  },
  {
    title: "Community of Practice Member",
    company: "SoReDI International Community of Practice (Esade Chair for Socially Responsible Digital Innovation)",
    period: "Nov 2026 to Present",
    description: "Selected for SoReDI's international Community of Practice, helping co-create youth centred, socially responsible digital innovation.",
    longDescription: "After a letter of interest in October 2026, a follow up form and a final interview, I was selected in November 2026 for SoReDI's international Community of Practice, run by Esade's Chair for Socially Responsible Digital Innovation with exeaimpact. Since the December 2026 Democracy Prototype kickoff, I have taken part in co-creation sessions and added my feedback to the shared prototype board.",
    stats: ["Selected through a 3 step process: letter of interest, follow up form, final interview", "International Community of Practice member", "Contributed to the Democracy Prototype co-creation (Dec 2026)"],
    image: "/soredi-esade-exeaimpact.png",
    skills: ["Collaboration", "Research"],
    link: "",
    slug: "soredi-community-of-practice",
  },
  {
    title: "Steering Committee Member",
    company: "Fair Funding for Nonprofits (Imagine Canada)",
    period: "Nov 2026 to Present",
    description: "Steering committee member for Fair Funding for Nonprofits, the Imagine Canada led campaign to transform federal funding for nonprofits, bringing a youth led organization's view.",
    longDescription: "I joined the Fair Funding Advocacy Committee in September 2026, reviewing a concept note for a House of Commons committee study on federal funding for nonprofits. In November 2026 I moved onto the steering committee for the 2027 to 2028 term, helping prepare for a call with a Member of Parliament and taking part in steering committee meetings, as the voice of a youth led nonprofit among sector leaders from across Canada.",
    stats: ["Steering committee, 2027 to 2028 term (from Nov 2026)", "Advocacy Committee member since Sept 2026", "Reviewed a concept note for a House of Commons committee study", "Helped prepare for a call with a Member of Parliament"],
    image: "/fair-funding-for-nonprofits.png",
    skills: ["Advocacy", "Policy"],
    link: "",
    slug: "fair-funding-advocacy-committee",
  },
  {
    title: "Youth Co-Designer, Youth Ethics Workshops",
    company: "Mount Royal University",
    period: "Oct 2026 to Mar 2027",
    description: "Co-designing a youth ethics review model so young people can shape how research involving them is reviewed.",
    longDescription: "Through Children First Canada, I joined Mount Royal University's project Making Room at the Table: Co-Designing a Youth Ethics Review Model, which brings youth ages 15 to 20 into the conversation about how research involving young people is reviewed and discussed. The workshops run from October 2026 to March 2027.",
    stats: ["Making Room at the Table: Co-Designing a Youth Ethics Review Model", "Youth ages 15 to 20, through Children First Canada", "Workshops from Oct 2026 to Mar 2027"],
    image: "/mount-royal-university.png",
    skills: ["Research Ethics", "Co-Design", "Youth Engagement"],
    link: "",
    slug: "mount-royal-youth-ethics-workshops",
  },
  {
    title: "Micro-Grant Reviewer",
    company: "RE.sport, UofT KPE Youth Collective",
    period: "2026",
    description: "Read, scored and commented on 8 micro-grant applications for RE.sport at the University of Toronto, finishing ahead of the November 2026 deadline.",
    stats: ["8 applications read, scored and commented on", "Finished Nov 22, 2026, ahead of the deadline"],
    image: "/uoftkpe_logo.jpg",
    skills: ["Grant Review", "Sport", "Youth Leadership"],
    link: "",
    slug: "resport-micro-grant-reviewer",
  },
  {
    title: "Youth Council Member, 2027 term",
    company: "MP Fares Al Soud, Mississauga Centre Youth Council",
    period: "2027",
    description: "Selected after an interview in November 2026 for MP Fares Al Soud's Mississauga Centre Youth Council, serving January to December 2027.",
    stats: ["Selected by interview (Nov 2026)", "Term runs Jan to Dec 2027"],
    image: "/pictures/adil-mukhi-canadian-flag-suit.jpg",
    skills: ["Civic Engagement", "Youth Leadership"],
    link: "",
    slug: "mississauga-centre-youth-council",
  },
  {
    title: "Board Member",
    company: "Bridgeway Mental Health",
    period: "Dec 2026 to Present",
    description: "Joined the board of Bridgeway Mental Health in December 2026, bringing a youth voice to its governance.",
    image: "/pictures/adil-mukhi-formal-headshot.jpg",
    skills: ["Governance", "Mental Health"],
    link: "",
    slug: "bridgeway-mental-health-board",
  },
  {
    title: "Chair, Dress Loud Day 2026 Committee",
    company: "VOICE for Deaf and Hard of Hearing Children",
    period: "Nov 2025–Present",
    description: "Working with VOICE to support Deaf and hard of hearing children through advocacy and youth-focused initiatives.",
    longDescription: "Since November 2025, I have supported VOICE for Deaf and Hard of Hearing Children through community initiatives and youth engagement. In March 2026, I took on a leadership role as Chair of the Dress Loud Day 2026 committee, leading 35 volunteers and outreach to the TCDSB and HDSB ahead of the May 13 event, helping coordinate planning, collaboration, and outreach.",
    stats: [
      "Started with VOICE in Nov 2025",
      "Named Committee Chair in Mar 2026",
      "Chaired Dress Loud Day 2026: 35 volunteers, outreach to TCDSB and HDSB, event on May 13"
    ],
    image: "/voice-logo-2023-large.png",
    skills: ["Leadership", "Advocacy", "Event Coordination", "Youth Engagement", "Community Outreach"],
    link: "https://www.voicefordeafkids.com/page-1075425",
    slug: "voice-dress-loud-day",
    progression: [
      {
        role: "Volunteer",
        period: "Nov 2025–Feb 2026",
        description: "Supported VOICE initiatives and youth-centered community engagement activities."
      }
    ]
  },
  {
    title: "Camp Director",
    company: "Dixie Bloor Neighbourhood Centre",
    period: "Summer 2026",
    description: "Returned as Camp Director, leading 50 campers and 10 staff, overseeing safe and engaging programming including field trips and daily operations.",
    longDescription: "As Camp Director, I returned to lead the summer camp program, overseeing 50 campers and a team of 4 full-time and 4 part-time staff across the full summer season. I managed daily operations, staff coordination, and program delivery while ensuring a safe, inclusive, and engaging environment. This summer included 4 field trips and continued collaboration across departments to enhance youth experiences and program quality.",
    stats: ["50 campers led", "10 staff managed", "4 field trips organized", "Full program leadership"],
    image: "/dbnc.jpg",
    skills: ["Leadership", "Team Management", "Youth Engagement", "Program Planning", "Operations"],
    link: "",
    slug: "camp-director",
    progression: [
      {
        role: "Camp Director",
        period: "Summer 2025",
        description: "Led 40 campers and 5 staff, overseeing program delivery, safety, and engagement across 8 weeks of camp.",
      },
      {
        role: "Camp Leader",
        period: "Summer 2024",
        description: "Assisted with daily activities, supporting engagement and learning for 40 campers.",
      },
    ],
  },
  {
    title: "Head of Writing",
    company: "MedMind",
    period: "Dec 2024 – Oct 2025",
    description: "As Head of Writing at MedMind, I oversaw a team of 36 and the creation of 18 articles, serving for over one year and contributing 30+ hours of voluntary service in management and mentorship.",
    longDescription: "Directed content creation and team mentorship for MedMind, leading 36 members and publishing 18 articles. Focused on youth mental health communication and supporting peers through writing, editing, and guidance.",
    stats: ["36 team members managed", "18 articles published", "30+ volunteer hours", "1+ year of service", "Mentorship provided"],
    image: "/medmind.png",
    skills: ["Writing", "Content Strategy", "Youth Engagement", "Health Communication", "Mentorship"],
    link: "https://medmindblog.wixsite.com/medmind/team-4#:~:text=Head%20of%20Writing-,Adil%20Mukhi,-Head%20of%20Writing",
    slug: "medmind-writing"
  },
  {
    title: "Assistant Director of Publications",
    company: "Harmony Health Initiative",
    period: "Oct 2024 – Oct 2025",
    description: "As Assistant Director of Publications at Harmony Health Initiative, I committed over one year and 20+ hours of service, publishing 8 articles and leading a team of 7.",
    longDescription: "Managed and coordinated publications for Harmony Health Initiative, contributing to the creation of 8 articles and providing leadership for a 7-member team. Supported youth health awareness through communication and outreach.",
    stats: ["7 team members led", "8 articles published", "20+ volunteer hours", "1+ year of service", "Health publications managed"],
    image: "/HHI.jpg",
    skills: ["Communication", "Editing", "Publishing", "Leadership", "Team Management"],
    link: "https://harmonyhealthiniti.wixsite.com/harmony-health-initi/blank-1",
    slug: "hhi-publications"
  },
  {
    title: "Director of R&D",
    company: "NeuroGenesis",
    period: "Oct 2024 – Oct 2025",
    description: "As Director of R&D at NeuroGenesis, I worked with a team of 5 to produce 13 social media posts, dedicating over one year and 20+ hours to advancing youth research and mentorship.",
    longDescription: "Directed research development initiatives at NeuroGenesis, working with 5 members to create 13 social media posts focused on neuroscience and health advocacy. Supported mentorship and youth-driven research projects.",
    stats: ["5 team members collaborated with", "13 social posts created", "20+ volunteer hours", "1+ year of service", "Research initiatives led"],
    image: "/neurogensis.jpg",
    skills: ["Research", "Leadership", "Mentorship", "Neuroscience", "Science Communication"],
    link: "https://www.linkedin.com/company/neurogenesis-pakistan/posts/?feedView=all",
    slug: "neurogenesis-rd"
  },
  {
    title: "Research Aid",
    company: "Restoring Rainbows Southlake",
    period: "2024",
    description: "Supported research on education crisis strategies, analyzing data and contributing to actionable insights.",
    longDescription: "As a Research Aid, I conducted over 30 pages of research on education crisis mitigation strategies for Restoring Rainbows Southlake. Focused on data analysis, synthesizing information, and providing insights to support organizational planning and evidence-based decision-making.",
    stats: ["30+ pages of research created", "Education policy insights contributed"],
    image: "/RRsouthlake.jpg",
    skills: ["Research", "Data Analysis", "Education Policy"],
    link: "https://www.instagram.com/restoring_rainbows_southlake/",
    slug: "restoring-rainbows-research",
  },
]
