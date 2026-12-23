export type Certificate = {
  name: string
  issuer: string
  date: string
  description: string
  skills: string[]
  link: string
  image: string
  images?: string[] // Additional images shown in the popup
  slug?: string
}

export const certificates: Certificate[] = [
  {
    name: "Psychological First Aid, Blended Standard First Aid & CPR/AED Level C, WHMIS + First Aid for Opioid Poisoning",
    issuer: "Canadian Red Cross",
    date: "Jun 2026",
    description:
      "Comprehensive training in CPR, AED operation, and first aid techniques for adults, children, and infants, along with Psychological First Aid, WHMIS, and First Aid for Opioid Poisoning. Covers emergency response strategies, injury assessment, and life-saving interventions.",
    skills: ["Emergency Response", "CPR Techniques", "AED Operation", "Wound Management", "Patient Assessment"],
    link: "https://www.redcross.ca/training-and-certification",
    image: "/redcross-certificate-2026.jpg",
    images: ["/redcross-psychological-first-aid-2026.jpg"],
    slug: "first-aid-cpr-aed",
  },
  {
    name: "Food Handler Certification",
    issuer: "Food Safety Training Canada",
    date: "Feb 2024 · Expires Feb 2029",
    description:
      "Provides knowledge on food safety practices, cross-contamination prevention, proper food storage, and sanitation protocols to ensure compliance with health regulations.",
    skills: [
      "Foodborne Illness Prevention",
      "Cross-Contamination Control",
      "Sanitation Standards",
      "Allergen Awareness",
      "Safe Food Storage",
    ],
    link: "https://www.foodsafety.ca/",
    image: "/foodsafety.jpg",
    slug: "food-handler-certification",
  },
  {
    name: "High-Five Training (PCHD)",
    issuer: "HIGH FIVE® Global",
    date: "Jun 2024",
    description:
      "Focuses on child and youth development principles, effective recreation program design, and creating inclusive and engaging environments for young participants.",
    skills: [
      "Child Engagement Strategies",
      "Positive Coaching",
      "Recreational Program Development",
      "Behavioral Guidance",
      "Youth Leadership",
    ],
    link: "https://www.highfive.org/certifications",
    image: "/highfive.jpg",
    slug: "high-five-training",
  },
  {
    name: "Be There Certificate",
    issuer: "Born This Way Foundation",
    date: "Oct 2024",
    description:
      "Equips individuals with the tools to recognize and support someone struggling with mental health challenges, emphasizing active listening, empathy, and crisis intervention strategies.",
    skills: [
      "Mental Health Support",
      "Active Listening",
      "Empathy Building",
      "Suicide Prevention Awareness",
      "Crisis Communication",
    ],
    link: "https://www.channelkindness.org/be-there/",
    image: "/betherecert.jpg",
    slug: "be-there-certificate",
  },
  {
    name: "AODA & Ontario Human Rights Code",
    issuer: "Ontario Human Rights Commission",
    date: "Feb 2024",
    description:
      "Explores accessibility laws and human rights principles, focusing on inclusive practices, anti-discrimination policies, and advocating for equitable opportunities.",
    skills: [
      "Disability Accommodation",
      "Anti-Discrimination Advocacy",
      "Legal Compliance",
      "Policy Analysis",
      "Inclusive Communication",
    ],
    link: "https://www3.ohrc.on.ca/en/online-learning/working-together-code-and-aoda",
    image: "/aoda.jpg",
    slug: "aoda-human-rights",
  },
  {
    name: "NHCPS – Save a Life PALS Certification 2024",
    issuer: "The Postgraduate Institute for Medicine",
    date: "Feb 2024",
    description:
      "Advanced certification in pediatric emergency care, emphasizing resuscitation techniques, airway management, and rapid assessment of critically ill or injured children.",
    skills: [
      "Pediatric Emergency Care",
      "Advanced Airway Management",
      "Resuscitation Techniques",
      "Medication Administration",
      "Cardiac Arrest Response",
    ],
    link: "https://nhcps.com/course/pals-pediatric-advanced-life-support-certification-course/?srsltid=AfmBOoptvXp8tglX26fv7EuF2cqW-iQACjgIQA5q1drq5UM9JZ3lShKz",
    image: "/pals.jpg",
    slug: "nhcps-pals-certification",
  },
    {
    name: "Immigrant and Refugee Mental Health Course - Health Service Providers Stream",
    issuer: "Temerty Faculty of Medicine, University of Toronto & Centre for Addiction and Mental Health (CAMH)",
    date: "July 14 – August 25, 2025",
    description: "Evidence-based course on immigrant and refugee mental health, covering social determinants of health, migration trajectory, and equitable access to care. Accredited by CFPC and RCPSC for up to 30 Mainpro+ credits.",
    skills: [
      "Immigrant and refugee mental health",
      "Social determinants of health",
      "Equitable access to care",
      "Interdisciplinary partnerships",
      "Evidence-based clinical practice"
    ],
    link: "",
    image: "/certificates/immigrant-mentalhealth-course.png",
    slug: "immigrant-refugee-mental-health-course"
  },
  {
    name: "Fundamentals of Social Epidemiology Research: An Overview of Current Theories and Methods",
    issuer: "University of British Columbia & University of Toronto",
    date: "July 28, 2025",
    description: "Course on key theories and methods in social epidemiology research, focusing on the intersection of health, equity, and population outcomes.",
    skills: [
      "Social epidemiology",
      "Health equity research",
      "Epidemiological methods",
      "Population health analysis"
    ],
    link: "",
    image: "/certificates/Fundamentals of Social Epidemiology Research.png",
    slug: "fundamentals-social-epidemiology-research"
  },
  {
    name: "Google Data Analytics Professional Certificate (v2)",
    issuer: "Google via Coursera",
    date: "May 2025",
    description: "A comprehensive, hands-on program designed to equip beginners with the skills and tools needed for entry-level data analyst roles. The curriculum includes data cleaning, analysis, visualization, and communication using spreadsheets, SQL, R, and Tableau. The certificate is recognized for approximately 187 learning hours and is endorsed at EQF levels 5 and 6, equivalent to 7 ECTS credits.",
    skills: [
    "Data Cleaning",
    "Data Analysis",
    "Data Visualization",
    "SQL",
    "R Programming",
    "Tableau",
    "Spreadsheets",
    "Data Storytelling",
    "Stakeholder Communication"
    ],
    link: "https://www.coursera.org/professional-certificates/google-data-analytics",
    image: "/certificates/googledatacert.png",
    slug: "google-data-analytics-professional-v2"
  },
  {
    name: "Certificate of Participation – Our Digital World, Our Say",
    issuer: "UN OHCHR · Digital Futures for Children (LSE) · 5Rights Foundation",
    date: "December 1, 2025",
    description:
      "Participated in the global children's consultation 'Our Digital World, Our Say,' sharing experiences with digital technologies, reflecting on online rights, and providing recommendations to policymakers, product designers, and tech companies on protecting children's rights in digital environments.",
    skills: [
      "Children's Digital Rights",
      "Youth Consultation",
      "Digital Safety Advocacy",
      "Policy Recommendations",
      "Online Rights Awareness"
    ],
    link: "https://digital-futures-for-children.net",
    image: "/certificates/our-digital-world-our-say.png",
    slug: "our-digital-world-our-say"
  },
  {
    name: "Certificate of Participation – Project Green Challenge 2025",
    issuer: "Turning Green",
    date: "October 2025",
    description: "Completed Project Green Challenge 2025 by engaging in daily research, creative expression, and impactful environmental actions throughout October. Demonstrated dedication to climate action, public health, and social and environmental justice, positively influencing life, campus, and community while advancing a sustainable future.",
    skills: [
      "Climate Action",
      "Environmental Advocacy",
      "Sustainability",
      "Public Health Awareness",
      "Social Justice"
    ],
    link: "https://turninggreen.org/pgc",
    image: "/certificates/pgcadilmukhi.png",
    slug: "project-green-challenge-2025"
  },
  {
    name: "See Different – Principles of DEI Certificate of Completion",
    issuer: "Canadian Centre for Diversity and Inclusion (CCDI)",
    date: "September 18, 2025",
    description: "Completed Certificate One of CCDI's national youth education initiative, See Different, focused on advancing diversity, equity, and inclusion. More information about the program is available at https://ccdi.ca/learning/see-different.",
    skills: [
      "Diversity, Equity, and Inclusion",
      "Youth Leadership",
      "Cultural Competency",
      "Inclusive Practices"
    ],
    link: "https://ccdi.ca/learning/see-different",
    image: "/certificates/seedifferentcert.png",
    slug: "see-different-principles-dei"
  },
    {
    name: "Difference Maker – Certificate of Recognition 2026",
    issuer: "Rick Hansen Foundation School Program (RHFSP)",
    date: "2026",
    description:
      "Recognized as a 2026 Difference Maker by the Rick Hansen Foundation School Program for making the world a better place by improving access and disability inclusion for people with disabilities.",
    skills: [
      "Accessibility Advocacy",
      "Disability Inclusion",
      "Community Leadership",
      "Youth Advocacy",
      "Social Impact",
    ],
    link: "https://www.rickhansen.com/become-accessible/rick-hansen-foundation-school-program",
    image: "/certificates/rhf-difference-maker-2026.png",
    slug: "rhf-difference-maker-recognition-2026",
  },
  {
    name: "Bronze Certification of Participation",
    issuer: "HOSA Canada",
    date: "2025-2026",
    description:
      "Earned Bronze Certification for attending at least 2 seminars and 1 workshop over the course of the 2025-2026 academic year through the HOSA Canada Health Professions Workshop Program.",
    skills: [
      "Healthcare Leadership",
      "Professional Development",
      "Workshop Participation",
      "Medical Education",
      "Leadership Training",
    ],
    link: "#",
    image: "/certificates/hosa-bronze-participation-2026.png",
    slug: "hosa-bronze-participation-2026",
  },
  {
    name: "Certificate of Distinction – Chem 13 News Exam",
    issuer: "University of Waterloo · Faculty of Science, Department of Chemistry",
    date: "May 7, 2026",
    description:
      "Awarded Distinction as a 2026 recipient of the Chem 13 News Exam administered by the University of Waterloo. Placed third at Glenforest Secondary School and scored high enough to earn distinction in the chemistry competition.",
    skills: [
      "Chemistry",
      "Scientific Problem Solving",
      "Academic Excellence",
      "STEM Knowledge",
      "Competition Achievement",
    ],
    link: "https://uwaterloo.ca/chem13-news-magazine/",
    image: "/certificates/chem13-distinction.png",
    slug: "chem13-news-distinction-2026",
  },
  {
    name: "See Different Sticker Design Contest – Honourable Mention",
    issuer: "See Different",
    date: "September 7, 2025",
    description:
      "Submitted a design to the 'What does belonging mean to you?' contest, receiving an Honourable Mention for the Inclusion Cat artwork.",
    skills: [
      "Creative Expression",
      "Diversity, Equity, and Inclusion",
      "Youth Advocacy",
      "Design Thinking"
    ],
    link: "#",
    image: "/SeeDifferentHonorableMention.png",
    slug: "see-different-honourable-mention"
  },
  {
    name: "Ministry of Labour, Training and Skills Development - Worker Health and Safety Awareness",
    issuer: "Labour, Immigration, Training and Skills Development",
    date: "Jun 2024",
    description:
      "Covers fundamental workplace safety principles, employee rights, hazard identification, and strategies for maintaining a safe and inclusive work environment.",
    skills: [
      "Workplace Hazard Identification",
      "Occupational Safety Standards",
      "Workplace Rights & Responsibilities",
      "Accident Prevention",
      "Risk Assessment",
    ],
    link: "https://www.ontario.ca/page/worker-health-and-safety-awareness-four-steps",
    image: "/healthsafety.jpg",
    slug: "ministry-labour-health-safety",
  },
  {
    name: "Outstanding Youth Award",
    issuer: "Results Canada",
    date: "May 31, 2025",
    description:
      "Recognition for a young advocate demonstrating exceptional passion and dedication. Commitment to advocacy and impactful action have contributed greatly to Results Canada's mission to end extreme poverty.",
    skills: ["Youth Advocacy", "Social Impact", "Poverty Alleviation", "Community Leadership", "Policy Advocacy"],
    link: "#",
    image: "/certificates/results-canada-outstanding-youth.png",
    slug: "results-canada-outstanding-youth",
  },
  {
    name: "Leadership Excellence Merit Badge",
    issuer: "Results Canada",
    date: "December 4, 2025",
    description:
      "Recognition for exceptional dedication to growing the movement and leading by example to push for progress on key global issues. Awarded for outstanding passion and commitment to advocacy in advancing Results Canada's mission to end extreme poverty.",
    skills: ["Leadership Excellence", "Youth Advocacy", "Global Issues", "Movement Building", "Commitment to Action"],
    link: "#",
    image: "/certificates/leadershipbadgeresults.png",
    slug: "results-canada-leadership-excellence",
  },
  {
    name: "MFOTG: Recognize, Respond, Refer and Reflect",
    issuer: "MoreFeetOnTheGround.ca",
    date: "September 14, 2025",
    description: "Successfully completed the 'MFOTG: Recognize, Respond, Refer and Reflect' training, focused on recognizing, responding, and referring individuals experiencing mental health challenges, and reflecting on best practices for support.",
    skills: [
      "Mental Health Awareness",
      "Crisis Response",
      "Support Strategies",
      "Referral Skills",
      "Reflection Practices"
    ],
    link: "https://morefeetontheground.ca/",
    image: "/MoreFeetOnTheGroundcourse.png",
    slug: "mfotg-certification"
  },
  {
    name: "Certificate of Recognition - International Health Leaders Program",
    issuer: "International Health Leaders Program",
    date: "2024",
    description:
      "Recognized for successful completion of the International Health Leaders Program and presentation of a research project of high caliber and scholarly merit.",
    skills: [
      "Global Health Leadership",
      "Research Presentation",
      "International Health",
      "Academic Research",
      "Healthcare Policy",
    ],
    link: "#",
    image: "/certificates/international-health-leaders.png",
    slug: "international-health-leaders-recognition",
  },
  {
    name: "Certificate of Global Perspective Leadership",
    issuer: "MEDLIFE",
    date: "May 13, 2025",
    description:
      "Completed the Global Perspective Leadership Workshop, demonstrating commitment to leadership in global health and development through comprehensive training and coursework.",
    skills: [
      "Global Health Leadership",
      "International Development",
      "Leadership Development",
      "Healthcare Systems",
      "Global Perspective",
    ],
    link: "https://www.medlifemovement.org",
    image: "/certificates/medlife-leadership.png",
    slug: "medlife-global-leadership",
  },
  {
    name: "Certificate of Achievement - Research Program",
    issuer: "Gen Writers x Sunshine 4 Cancer Kids",
    date: "2024",
    description:
      "Successfully completed the 2024 Gen Writers x Sunshine 4 Cancer Kids Research Program and Research Paper, contributing to cancer research and awareness initiatives.",
    skills: ["Medical Research", "Academic Writing", "Cancer Awareness", "Research Methodology", "Healthcare Advocacy"],
    link: "#",
    image: "/certificates/gen-writers-achievement.png",
    slug: "gen-writers-research-achievement",
  },
  {
    name: "Third Place Award - Summer Research Program",
    issuer: "STEMBuddies",
    date: "2025",
    description:
      "Awarded third place for outstanding work and dedication to the 2025 STEMBuddies Summer Research Program, demonstrating excellence in STEM research and innovation.",
    skills: [
      "STEM Research",
      "Scientific Innovation",
      "Research Excellence",
      "Problem Solving",
      "Academic Achievement",
    ],
    link: "#",
    image: "/certificates/stembuddies-third-place.png",
    slug: "stembuddies-third-place",
  },
    {
    name: "Certificate of Completion - Genetics & Beyond",
    issuer: "STEMBuddies",
    date: "October 2025",
    description:
      "Successfully completed the Genetics & Beyond course, gaining knowledge in genetics, building STEM connections, and exploring future career pathways.",
    skills: [
      "Genetics",
      "STEM Education",
      "Critical Thinking",
      "Scientific Learning",
    ],
    link: "#",
    image: "/certificates/Certificate_of_Completion_Adil_Mukhi_Genetics_and_Beyond.png",
    slug: "genetics-and-beyond-completion",
  },
  {
    name: "Your Voice is Power - Runner Up",
    issuer: "TakingITGlobal, UBC, and Amazon Future Engineer",
    date: "September 23, 2025",
    description:
      "Recognized as one of 40 Runner Up awardees out of hundreds of entries across Canada in the 2024-25 Your Voice is Power competition. Submitted a song (code) titled 'Time to change the world'.",
    skills: ["Music Coding", "Creativity", "STEM & Arts Integration", "Innovation", "Youth Empowerment"],
    link: "https://www.yourvoiceispower.ca/winner-and-judges/2025-winners#:~:text=Adil%2C%20Glenforest%20Secondary%20School%20(Mississauga)",
    image: "/certificates/voiceispower.png",
    slug: "your-voice-is-power-runner-up",
  },
  {
    name: "First Place - Mississauga Story Slam: Writing Contest",
    issuer: "Hazel McCallion Central Library (The Library - City of Mississauga)",
    date: "September 13, 2025",
    description:
      "Achieved first place in the Youth Summer Series Story Slam: Writing Contest for Ages 12-18, demonstrating exceptional creativity, voice, and storytelling skills.",
    skills: ["Creative Writing", "Storytelling", "Youth Writing", "Literary Competition", "First Place Achievement"],
    link: "https://www.mississauga.ca/library/",
    image: "/certificates/storyslam.png",
    slug: "library-story-slam-first-place",
  },
  {
    name: "3rd Place - Dites-le en vidéo 2025",
    issuer: "Canadian Parents for French",
    date: "2025",
    description:
      "Achieved 3rd place in the Dites-le en vidéo 2025 competition in the 9e/10e/11e Français de base category, demonstrating French language proficiency, creative video production skills, and effective communication in French.",
    skills: ["French Language", "Video Production", "Creative Communication", "French Proficiency", "Multimedia Storytelling"],
    link: "https://cpf.ca/whats-new/dites-le-en-video-2025-winners/",
    image: "/certificates/cpf-dites-le.png",
    slug: "cpf-dites-le-en-video-third-place",
  },
    {
    name: "1st Place - Global Youth Scholars Essay Competition",
    issuer: "Global Youth Scholars",
    date: "January 10, 2026",
    description:
      "Awarded first place for the essay 'The Impact of Stress on Memory and Cognition,' recognized as the most exceptional writer in the competition for outstanding achievements demonstrating excellence, creativity, and insight in essay writing and thoughtful analysis.",
    skills: ["Academic Writing", "Essay Competition", "Cognitive Science", "Memory Research", "Research Analysis", "First Place Achievement"],
    link: "#",
    image: "/certificates/globalyouthscholarsessaycompitition1st.png",
    slug: "global-youth-scholars-first-place",
  },
  {
    name: "Certificate of Accomplishment - STEMHiss Vice President",
    issuer: "STEMHiss",
    date: "2024",
    description:
      "Recognized for dedicating 47.4 hours of volunteering to the STEMHiss non-profit organization and serving as Vice President, demonstrating leadership and commitment to STEM education.",
    skills: [
      "STEM Leadership",
      "Volunteer Service",
      "Non-profit Management",
      "Vice President Role",
      "Educational Outreach",
    ],
    link: "#",
    image: "/certificates/stemhiss-accomplishment-vp.png",
    slug: "stemhiss-accomplishment-vp",
  },
  {
    name: "Certificate of Accomplishment - STEM History International Scholar Award",
    issuer: "STEMHiss",
    date: "2024",
    description:
      "Recognized for representing the STEMHiss non-profit in achieving the STEM History International Scholar Award in the field of engineering, demonstrating excellence in STEM education and research.",
    skills: [
      "STEM Research",
      "Engineering Excellence",
      "International Recognition",
      "Academic Achievement",
      "STEM Education",
    ],
    link: "#",
    image: "/certificates/stemhiss-accomplishment-scholar.png",
    slug: "stemhiss-stem-history-scholar",
  },
  {
    name: "Certificate of Outstanding Civic Engagement",
    issuer: "Dixie Bloor Neighbourhood Centre",
    date: "2025",
    description:
      "Recognized for exceptional dedication and commitment to the WOW program at Glenforest Secondary School, demonstrating significant contributions and leadership in civic engagement.",
    skills: ["Civic Engagement", "Community Leadership", "Program Development", "Youth Mentorship", "Social Impact"],
    link: "#",
    image: "/certificates/dbnc-civic-engagement.png",
    slug: "dbnc-civic-engagement",
  },
  {
    name: "Semifinalist Certificate - Mitosisphere Exam",
    issuer: "Mitosisphere",
    date: "January 25, 2025",
    description:
      "Achieved semifinalist status in the January 25th, 2025 p + q = 1 exam, demonstrating advanced mathematical and scientific problem-solving abilities.",
    skills: [
      "Mathematical Problem Solving",
      "Scientific Analysis",
      "Competition Excellence",
      "STEM Knowledge",
      "Academic Achievement",
    ],
    link: "#",
    image: "/certificates/mitosisphere-semifinalist.png",
    slug: "mitosisphere-semifinalist",
  },
  {
    name: "Canada Service Corps 120 Hours Certificate",
    issuer: "Dr. Interested x GLOCAL (Canada Service Corps)",
    date: "2026",
    description:
      "Awarded for service completed through Dr. Interested as part of a Dr. Interested x GLOCAL partnership under Canada Service Corps, recognizing 120 hours of community impact and youth service.",
    skills: ["Community Service", "Youth Leadership", "Partnership Collaboration", "Civic Engagement", "Advocacy"],
    link: "#",
    image: "/certificates/Adil Mukhi - Dr. Interested Canada Service Corp GLOCAL 120 Hours Certificate.png",
    slug: "canada-service-corps-glocal-120-hours",
  },

  // ✅ Strong Tier
  {
    name: "Certificate of Participation - DNA Day Essay Contest",
    issuer: "American Society of Human Genetics (ASHG)",
    date: "2025",
    description:
      "Participated in the 2025 DNA Day Essay Contest organized by the American Society of Human Genetics, demonstrating knowledge in genetics and scientific writing.",
    skills: ["Genetics Knowledge", "Scientific Writing", "Essay Competition", "Human Genetics", "Academic Writing"],
    link: "#",
    image: "/certificates/ashg-dna-day-essay.png",
    slug: "ashg-dna-day-essay-participation",
  },
  {
    name: "Certificate of Honor - Cosmic Research Initiative",
    issuer: "Cosmic-Us",
    date: "April 1 - May 31, 2024",
    description:
      "Received Honorable Mention in the 'Cosmic Research Initiative Program' as a researcher from Science Group, demonstrating excellence in space science research and cosmic exploration.",
    skills: ["Space Science Research", "Cosmic Research", "Scientific Research", "Astronomy", "Research Excellence"],
    link: "#",
    image: "/certificates/cosmic-us-honor-mention.png",
    slug: "cosmic-us-honor-mention",
  },
  {
    name: "Certificate of Contribution - Earth Day Competition",
    issuer: "Human Nature Projects Canada",
    date: "2025",
    description:
      "Recognized for reducing carbon footprint using the Commit2Act Platform for HNP Canada's 2025 Earth Day Competition, demonstrating commitment to environmental awareness and sustainability.",
    skills: [
      "Environmental Sustainability",
      "Carbon Footprint Reduction",
      "Climate Action",
      "Environmental Awareness",
      "Sustainability Practices",
    ],
    link: "#",
    image: "/certificates/hnp-contribution.png",
    slug: "hnp-earth-day-contribution",
  },
  {
    name: "Certificate of Recognition - Earth Day Competition Third Place",
    issuer: "Human Nature Projects Ontario",
    date: "June 13-24, 2024",
    description:
      "Achieved 3rd place in the Earth Day competition's Carbon Reduction Challenge sector, demonstrating commitment to environmental sustainability and carbon footprint reduction.",
    skills: [
      "Environmental Sustainability",
      "Carbon Reduction",
      "Climate Action",
      "Competition Achievement",
      "Environmental Awareness",
    ],
    link: "#",
    image: "/certificates/hnp-ontario-third-place.png",
    slug: "hnp-ontario-third-place",
  },
  {
    name: "Biopage Storytelling Writing Contest, 2nd Place (2024) and 3rd Place (2025)",
    issuer: "Biopage",
    date: "Aug 2024 and Jul 2025",
    description:
      "Placed 2nd in 2024 with the story 'The Gift of Giving Back' and 3rd in 2025 with the story 'The Boy Who Collected Sounds' in the Biopage Storytelling Writing Contest.",
    skills: ["Writing", "Storytelling"],
    link: "https://biopage.com",
    image: "/certificates/biopage-appreciation-silver.png",
    images: ["/certificates/biopage-appreciation.png"],
    slug: "biopage-appreciation-silver",
  },
  {
    name: "Certificate of Participation - Immunology Research Competition",
    issuer: "BioMedizone",
    date: "August 29, 2024",
    description:
      "Participated in the Immunology Research Competition organized by BioMedizone, demonstrating knowledge and research skills in immunology and biomedical sciences.",
    skills: [
      "Immunology Research",
      "Biomedical Sciences",
      "Research Competition",
      "Medical Research",
      "Scientific Knowledge",
    ],
    link: "#",
    image: "/certificates/biomedizone-immunology-research.png",
    slug: "biomedizone-immunology-research",
  },
  {
    name: "Medicine4Youth Research Contribution Certificate",
    issuer: "Medicine4Youth",
    date: "2024",
    description:
      "Contributed to the creation of a student-led Research Review Article within Medicine4Youth's 2024 Summer Research Project, advancing medical education for youth.",
    skills: ["Medical Research", "Research Writing", "Literature Review", "Medical Education", "Youth Leadership"],
    link: "#",
    image: "/certificates/medicine4youth-contribution.png",
    slug: "medicine4youth-research-contribution",
  },
  {
    name: "Certificate of Completion - Preventing Dementia Course",
    issuer: "University of Tasmania - Wicking Dementia Research and Education Centre",
    date: "October 2024",
    description:
      "Successfully completed all modules of the 'Preventing Dementia' Massive Open Online Course, gaining comprehensive knowledge about dementia prevention strategies and research.",
    skills: ["Dementia Prevention", "Medical Education", "Online Learning", "Healthcare Research", "Neuroscience"],
    link: "#",
    image: "/certificates/wicking-preventing-dementia.png",
    slug: "wicking-preventing-dementia",
  },
  {
    name: "Maroon Certification of Leadership",
    issuer: "HOSA Canada",
    date: "2024-2025",
    description:
      "Earned Maroon Certification for attending at least 4 seminars and 10 workshops over the course of the 2024-2025 academic year, demonstrating commitment to healthcare leadership.",
    skills: [
      "Healthcare Leadership",
      "Professional Development",
      "Workshop Participation",
      "Medical Education",
      "Leadership Training",
    ],
    link: "#",
    image: "/certificates/hosa-maroon-leadership.png",
    slug: "hosa-maroon-leadership-certification",
  },
  {
    name: "Navy Certification of Leadership",
    issuer: "HOSA Canada",
    date: "2023-2024",
    description:
      "Earned Navy Certification for attending at least 3 seminars and 4 workshops throughout the 2023/2024 HOSA Canada academic year, demonstrating commitment to healthcare leadership development.",
    skills: [
      "Healthcare Leadership",
      "Professional Development",
      "Workshop Participation",
      "Medical Education",
      "Leadership Training",
    ],
    link: "#",
    image: "/certificates/hosa-navy-leadership.png",
    slug: "hosa-navy-leadership",
  },

  // 📘 Medium Tier
  {
    name: "Certificate of Attendance – Global Youth Tech Consultation",
    issuer: "Datasphere Initiative (with UNICEF)",
    date: "Aug 27 · Online",
    description:
      "Certified attendance at the Global Youth Tech Consultation, contributing input that informed UNICEF’s recommendations on data for edtech and fintech.",
    skills: [
      "Youth Tech Policy",
      "Data Governance",
      "EdTech",
      "FinTech",
      "UNICEF Consultation",
    ],
    link: "https://www.datasphereinitiative.org/",
    image: "/certificates/datasphere-unicef-attendance.png",
    slug: "datasphere-unicef-attendance",
  },
  {
    name: "Certificate of Graduation - Young Canadians' Parliament",
    issuer: "Young Canadians' Parliament",
    date: "March 1, 2025",
    description:
      "Successfully graduated from the Young Canadians' Parliament 2024/2025 Sessions, demonstrating commitment to civic engagement and parliamentary procedures.",
    skills: ["Parliamentary Procedures", "Civic Engagement", "Public Speaking", "Policy Development", "Leadership"],
    link: "#",
    image: "/certificates/young-canadians-parliament.png",
    slug: "young-canadians-parliament-graduation",
  },
  {
    name: "2026 Certificate of Participation - UHN STEM Pathways",
    issuer: "University Health Network (UHN)",
    date: "2026",
    description:
      "Recognized for participation in UHN STEM Pathways 2026 and continued commitment to learning in science, technology, engineering, and math through healthcare-focused educational sessions.",
    skills: [
      "STEM Education",
      "Healthcare Innovation",
      "Scientific Learning",
      "Youth Development",
      "University Collaboration",
    ],
    link: "#",
    image: "/certificates/UHN StemPathways - Certificate of Participation 2026 - Adil Mukhi.png",
    slug: "uhn-stem-pathways-participation-2026",
  },
  {
    name: "National Biology Competition — Participation (2026)",
    issuer: "University of Toronto — National Biology Competition",
    date: "2026",
    description:
      "Certificate of Participation for competing in the 2026 National Biology Competition.",
    skills: ["Participation", "Biology Competition"],
    link: "https://bioexplorerchallenge.com/student",
    image: "/certificates/nbc-participation-2026.png",
    slug: "national-biology-competition-2026-participation",
  },
  {
    name: "2025 Certificate of Participation - UHN STEM Pathways",
    issuer: "University Health Network (UHN)",
    date: "2024-2025",
    description:
      "Recognized for dedication to furthering understanding of Science, Technology, Engineering and Math (STEM) and successful participation in sessions with the University Health Network.",
    skills: [
      "STEM Education",
      "Healthcare Technology",
      "Medical Research",
      "Scientific Learning",
      "University Collaboration",
    ],
    link: "#",
    image: "/certificates/uhn-stem-pathways.png",
    slug: "uhn-stem-pathways-participation",
  },
  {
    name: "Certificate of Participation - Youth Employment Workshop",
    issuer: "Dixie Bloor Neighbourhood Centre",
    date: "March 24 - April 14, 2025",
    description:
      "Participated in the Youth Employment Workshop Series, earning 4 community involvement hours for active support in the development of employment skills for students.",
    skills: [
      "Employment Skills",
      "Youth Development",
      "Community Involvement",
      "Career Development",
      "Workshop Facilitation",
    ],
    link: "#",
    image: "/certificates/dixie-bloor-participation.png",
    slug: "dixie-bloor-youth-employment",
  },
  {
    name: "Certificate of Recognition - Liberal Arts Competition",
    issuer: "Human Nature Projects Ontario",
    date: "March 18, 2024",
    description:
      "Received Honourable Creativity Mention for exceptional submission in the 2024 Human Nature Projects Ontario Liberal Arts Competition, demonstrating creative excellence and artistic merit.",
    skills: ["Liberal Arts", "Creative Writing", "Artistic Expression", "Competition Excellence", "Creative Thinking"],
    link: "#",
    image: "/certificates/hnp-ontario-creativity-mention.png",
    slug: "hnp-ontario-creativity-mention",
  },
  {
    name: "Certificate of Participation – Through the Eyes of the Earth: Arts Competition",
    issuer: "Human Nature Projects Canada",
    date: "October 12, 2025",
    description:
      "Created an original piece of art regarding the theme of humanity's dependence on nature, using creative expression to raise awareness about our relationship with the environment and gaining insight into how art can serve as a form of environmental activism and the important role youth play in driving change.",
    skills: [
      "Environmental Activism",
      "Creative Expression",
      "Art & Design",
      "Environmental Awareness",
      "Youth Advocacy"
    ],
    link: "#",
    image: "/certificates/hnpartcomp.png",
    slug: "hnp-through-eyes-of-earth-arts",
  },
  {
    name: "Certificate of Participation - Literary Competition",
    issuer: "Project Scruto",
    date: "2024",
    description:
      "Participated in Project Scruto's virtual literary competition, demonstrating creative writing skills and literary engagement in a competitive academic environment.",
    skills: [
      "Creative Writing",
      "Literary Analysis",
      "Competition Participation",
      "Academic Writing",
      "Literary Engagement",
    ],
    link: "#",
    image: "/certificates/project-scruto-participation.png",
    slug: "project-scruto-literary",
  },
  {
    name: "Certificate of Recognition - Literary Competition Consolation",
    issuer: "Project Scruto",
    date: "2024",
    description:
      "Received consolation position in Project Scruto's literary competition, demonstrating strong creative writing abilities and literary engagement.",
    skills: [
      "Creative Writing",
      "Literary Competition",
      "Writing Excellence",
      "Literary Analysis",
      "Academic Achievement",
    ],
    link: "#",
    image: "/certificates/project-scruto-recognition.png",
    slug: "project-scruto-literary-recognition",
  },
  {
    name: "Certificate of Participation - Cosmic-US Research Initiative",
    issuer: "Cosmic-US",
    date: "June 9, 2024",
    description:
      "Participated in the Cosmic-US Research Initiative 2024, contributing to research programs focused on space science and cosmic exploration.",
    skills: ["Space Science Research", "Scientific Research", "Astronomy", "Research Participation", "STEM Education"],
    link: "#",
    image: "/certificates/cosmic-us-participation.png",
    slug: "cosmic-us-research-participation",
  },
  {
    name: "Introduction to Gender-Based Analysis Plus (GBA Plus)",
    issuer: "Women and Gender Equality Canada, through Dixie Bloor Neighbourhood Centre",
    date: "Jun 2026",
    description:
      "Completed Women and Gender Equality Canada's Introduction to Gender-based Analysis Plus, a course on how to assess the way policies, programs and initiatives affect different groups of people.",
    skills: ["Gender-Based Analysis", "Equity and Inclusion", "Policy Analysis", "Advocacy"],
    link: "",
    image: "/certificates/gba-plus-introduction-2026.png",
    slug: "gba-plus-introduction",
  },
  {
    name: "Introduction to Problem Solving with AI, Certificate of Participation",
    issuer: "Future of Work Institute, University of Waterloo",
    date: "Jun 2026",
    description:
      "Recognized for active involvement and valuable contribution throughout the Introduction to Problem Solving with AI workshop.",
    skills: ["Problem Solving", "Artificial Intelligence", "Critical Thinking"],
    link: "",
    image: "/certificates/waterloo-ai-problem-solving-2026.png",
    slug: "waterloo-intro-problem-solving-with-ai",
  },
  {
    name: "Accelerate Your Job Search with AI",
    issuer: "Google, offered through Coursera",
    date: "Oct 2025",
    description:
      "Completed an online course authorized by Google and offered through Coursera on using AI to accelerate a job search.",
    skills: ["Artificial Intelligence", "Career Readiness", "Job Search Strategy"],
    link: "",
    image: "/certificates/google-job-search-ai-2025.png",
    slug: "google-accelerate-job-search-with-ai",
  },
  {
    name: "CareerFest 2025 Digital Badge, Global Participant",
    issuer: "CareerFest by Succeed",
    date: "2025",
    description:
      "Digital badge recognizing participation as a Global Participant in CareerFest 2025.",
    skills: ["Career Exploration", "Professional Development"],
    link: "",
    image: "/certificates/careerfest-2025-badge.png",
    slug: "careerfest-2025-global-participant",
  },
  {
    name: "Certificate of Advocacy and Achievement, 2025 YLI Program",
    issuer: "NoSo",
    date: "Dec 2025",
    description:
      "Recognized for volunteering to write personal reflections and blogs, hosting community gatherings, and contributing 15+ hours of impact to the 2025 YLI program.",
    skills: ["Advocacy", "Writing", "Community Engagement"],
    link: "",
    image: "/certificates/noso-advocacy-2025.png",
    slug: "noso-advocacy-achievement-2025",
  },
  {
    name: "SDG Accelerator Program, Completion and Social Impact Project",
    issuer: "Children First Canada",
    date: "May 2025",
    description:
      "Completed the SDG Accelerator Program and led a social impact project. Verified certificate of completion signed by the CEO of Children First Canada.",
    skills: ["Sustainable Development Goals", "Project Leadership", "Youth Advocacy"],
    link: "",
    image: "/certificates/sdg-accelerator-completion-2025.png",
    slug: "sdg-accelerator-completion",
  },
  {
    name: "SDG Accelerator Program 2025 Sessions, Certificate of Completion",
    issuer: "Children First Canada",
    date: "Jun 2025",
    description:
      "Recognized as having completed, and as a valuable member of, the SDG Accelerator Program 2025 Sessions with Children First Canada.",
    skills: ["Sustainable Development Goals", "Youth Advocacy", "Leadership"],
    link: "",
    image: "/certificates/sdg-accelerator-sessions-2025.png",
    slug: "sdg-accelerator-2025-sessions",
  },
  {
    name: "Certificate of Graduation, Young Canadians' Parliament 2025/2026",
    issuer: "Young Canadians' Parliament, Children First Canada",
    date: "May 2026",
    description:
      "Graduated from the Young Canadians' Parliament 2025/2026 sessions. The certificate was issued in English and French.",
    skills: ["Parliamentary Procedures", "Civic Engagement", "Public Speaking", "Leadership"],
    link: "",
    image: "/certificates/ycp-graduation-2026-en.png",
    images: ["/certificates/ycp-graduation-2026-fr.png"],
    slug: "young-canadians-parliament-graduation-2026",
  },
  {
    name: "Cambridge Re:think Essay Competition 2025, Certificate of Participation",
    issuer: "Cambridge Centre for International Research",
    date: "May 2025",
    description:
      "Recognized for participation in the Cambridge Re:think 2025 essay competition, themed Discourse, Debate, and Analysis.",
    skills: ["Essay Writing", "Critical Thinking", "Debate"],
    link: "",
    image: "/certificates/cambridge-rethink-2025.png",
    slug: "cambridge-rethink-2025-participation",
  },
  {
    name: "Letter of Participation, Youthful Lawyers 2025 International Legal Essay Competition",
    issuer: "Youthful Lawyers",
    date: "2025",
    description:
      "Letter confirming that an entry was submitted to the Youthful Lawyers 2025 International Legal Essay Competition. The contact details printed on the original letter are hidden on this image.",
    skills: ["Essay Writing", "Critical Thinking"],
    link: "",
    image: "/certificates/youthful-lawyers-2025.png",
    slug: "youthful-lawyers-2025-participation",
  },
  {
    name: "High School Market Simulation Challenge 2024, Certificate of Participation",
    issuer: "Rotman Commerce and the BMO Financial Group Finance Research and Trading Lab, University of Toronto",
    date: "Dec 2024",
    description:
      "Participated in the High School Market Simulation Challenge 2024, a learning experience supported by Rotman Commerce and the BMO Financial Group Finance Research and Trading Lab. Dated December 5, 2024.",
    skills: ["Financial Literacy", "Market Simulation"],
    link: "",
    image: "/certificates/market-simulation-challenge-2024.png",
    slug: "high-school-market-simulation-challenge-2024",
  },
  {
    name: "Financial Literacy Youth Competition, Certificate of Completion",
    issuer: "Investment Industry Association of Canada (IIAC)",
    date: "2024",
    description:
      "Completed the IIAC Financial Literacy Youth Competition at the Junior level as a Grade 10 student.",
    skills: ["Financial Literacy", "Money Management"],
    link: "",
    image: "/certificates/iiac-financial-literacy-2024.png",
    slug: "iiac-financial-literacy-youth-competition",
  },
  {
    name: "Blue Ocean Student Entrepreneurs Mini-Course, Certificate of Completion",
    issuer: "Blue Ocean Competition",
    date: "Sep 2024",
    description:
      "Completed the Blue Ocean Student Entrepreneurs Mini-Course, which teaches the basics of Blue Ocean Strategy and how to develop a blue ocean pitch. The certificate number printed on the original is hidden on this image.",
    skills: ["Entrepreneurship", "Strategy", "Pitching"],
    link: "",
    image: "/certificates/blue-ocean-mini-course-2024.png",
    slug: "blue-ocean-student-entrepreneurs-mini-course",
  },
  {
    name: "Advocates for Change Workshop, Certificate of Participation",
    issuer: "Human Nature Projects British Columbia",
    date: "Oct 2024",
    description:
      "Participated in Human Nature Projects British Columbia's Advocates for Change public workshop on October 20, 2024.",
    skills: ["Advocacy", "Youth Leadership"],
    link: "",
    image: "/certificates/hnp-bc-advocates-for-change-2024.png",
    slug: "hnp-bc-advocates-for-change-workshop",
  },
  {
    name: "Dental Professions Career Mini-Series, Certificate of Participation",
    issuer: "HOSA Future Health Professionals, with the American Dental Education Association",
    date: "Feb 2025",
    description:
      "Completed the virtual session More Than Just Nice Teeth: The Many Benefits of a Dental Professions Career on February 27, 2025, learning about the career pathway, educational requirements, essential skills and networking opportunities in the field.",
    skills: ["Health Careers", "Career Exploration"],
    link: "",
    image: "/certificates/hosa-dental-2025.png",
    slug: "hosa-dental-professions-mini-series",
  },
  {
    name: "Physical Therapy Career Mini-Series, Certificate of Participation",
    issuer: "HOSA Future Health Professionals, with the American Physical Therapy Association",
    date: "Mar 2025",
    description:
      "Completed the virtual session Physical Therapy Moves Me: Helping Society (and you) Maximize the Quality of Life! on March 6, 2025, learning about the career pathway, educational requirements, essential skills and networking opportunities in the field.",
    skills: ["Health Careers", "Career Exploration"],
    link: "",
    image: "/certificates/hosa-physical-therapy-2025.png",
    slug: "hosa-physical-therapy-mini-series",
  },
  {
    name: "2024 International Medical Journalism Olympiad, Certificate of Participation",
    issuer: "International Medical Journalism Olympiad (IMJO)",
    date: "Sep 2024",
    description:
      "Certificate of Participation for the 2024 International Medical Journalism Olympiad, dated September 28, 2024.",
    skills: ["Medical Journalism", "Writing"],
    link: "",
    image: "/certificates/imjo-participation-2024.png",
    slug: "imjo-2024-participation",
  },
  {
    name: "Sketch for Survival Junior 2025, Certificate of Participation",
    issuer: "Explorers Against Extinction",
    date: "2025",
    description:
      "Submitted an original artwork to Sketch for Survival Junior 2025, supporting campaigns to recover key species and restore ecosystems.",
    skills: ["Art", "Conservation Awareness"],
    link: "",
    image: "/certificates/sketch-for-survival-2025.png",
    slug: "sketch-for-survival-junior-2025",
  },
  {
    name: "Healthcare Poster Contest, Certificate of Participation",
    issuer: "Aid4Need",
    date: "Mar 2024",
    description:
      "Participated in Aid4Need's healthcare poster contest by making awareness posters on healthcare related topics.",
    skills: ["Health Awareness", "Visual Communication"],
    link: "",
    image: "/certificates/aid4need-poster-contest.png",
    slug: "aid4need-healthcare-poster-contest",
  },
  {
    name: "Certification of Service, Volunteer and Social Media Ambassador",
    issuer: "Aid4Need",
    date: "",
    description:
      "Recognized for serving as a volunteer and social media ambassador for Aid4Need.",
    skills: ["Volunteering", "Social Media", "Community Outreach"],
    link: "",
    image: "/certificates/aid4need-service.jpg",
    slug: "aid4need-certification-of-service",
  },
  {
    name: "Earth Day Competition 2024, Carbon Reduction Challenge, Certificate of Participation",
    issuer: "Human Nature Projects Ontario",
    date: "Jun 2024",
    description:
      "Participated in the Carbon Reduction Challenge sector of the Earth Day competition held by Human Nature Projects Ontario between June 13, 2024 and June 24, 2024.",
    skills: ["Environmental Action", "Sustainability"],
    link: "",
    image: "/certificates/hnp-ontario-earth-day-participation-2024.png",
    slug: "hnp-ontario-earth-day-participation-2024",
  },
  {
    name: "p + q = 1 Exam, Certificate of Participation",
    issuer: "Mitosisphere",
    date: "Jan 2025",
    description:
      "Participated in the January 25, 2025 p + q = 1 exam run by Mitosisphere.",
    skills: ["Biology", "Competition"],
    link: "",
    image: "/certificates/pq1-participation-2025.png",
    slug: "pq1-exam-participation-2025",
  },
  {
    name: "International Baccalaureate Middle Years Programme Certificate",
    issuer: "International Baccalaureate",
    date: "2025",
    description:
      "Middle Years Programme certificate issued by the International Baccalaureate through Glenforest Secondary School, confirming that all service as action requirements were fully satisfied. The candidate code, QR code, certificate number and results are hidden on this image.",
    skills: ["International Baccalaureate", "Service as Action", "Personal Project"],
    link: "",
    image: "/certificates/ib-myp-certificate-2025.jpg",
    slug: "ib-middle-years-programme-certificate",
  },
  {
    name: "Forest of Reading, Yellow Cedar Award, Certificate of Participation",
    issuer: "Ontario Library Association",
    date: "2024",
    description:
      "Certificate of Participation from the Forest of Reading for reading official selections and being eligible to vote for the Yellow Cedar Award. A handwritten name on the original is hidden on this image.",
    skills: ["Reading", "Literacy"],
    link: "",
    image: "/certificates/forest-of-reading-participation.jpg",
    slug: "forest-of-reading-yellow-cedar-participation",
  },
  {
    name: "The Hour of Code, Certificate of Completion",
    issuer: "Code.org",
    date: "",
    description:
      "Completed The Hour of Code and demonstrated an understanding of the basic concepts of computer science.",
    skills: ["Coding", "Computer Science Basics"],
    link: "",
    image: "/certificates/hour-of-code.jpg",
    slug: "hour-of-code-completion",
  },
  {
    name: "Summer Coding Camp, Certificate of Completion",
    issuer: "Peel District School Board",
    date: "Jul 2022",
    description:
      "Participated in the Peel District School Board Summer Coding Camp, certified July 29, 2022.",
    skills: ["Coding", "Computer Science"],
    link: "",
    image: "/certificates/pdsb-coding-camp-2022.png",
    slug: "pdsb-summer-coding-camp-2022",
  },
  {
    name: "Gauss Mathematics Contest 2022, Certificate of Participation",
    issuer: "Centre for Education in Mathematics and Computing (CEMC), University of Waterloo",
    date: "2022",
    description:
      "Accepted the challenge to write the 2022 Gauss Contest run by the Centre for Education in Mathematics and Computing at the University of Waterloo.",
    skills: ["Mathematics", "Problem Solving"],
    link: "",
    image: "/certificates/gauss-contest-2022.jpg",
    slug: "gauss-contest-2022-participation",
  },
  {
    name: "2026 GLOCAL Essay Contest, Certificate of Participation",
    issuer: "GLOCAL Foundation of Canada",
    date: "Aug 2026",
    description:
      "Participated in the 2026 GLOCAL Essay Contest. Certificate given on August 11, 2026 by the GLOCAL Foundation of Canada.",
    skills: ["Essay Writing", "Global Issues"],
    link: "",
    image: "/certificates/glocal-essay-2026.png",
    slug: "glocal-essay-contest-2026-participation",
  },
  {
    name: "National Biology Competition, Participation (2025)",
    issuer: "University of Toronto, National Biology Competition",
    date: "2025",
    description:
      "Certificate of Participation for competing in the 2025 National Biology Competition as a student of Glenforest Secondary.",
    skills: ["Participation", "Biology Competition"],
    link: "https://bioexplorerchallenge.com/student",
    image: "/certificates/nbc-participation-2025.png",
    slug: "national-biology-competition-2025-participation",
  },
];
