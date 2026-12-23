export type Award = {
  title: string
  issuer: string
  year: string
  description: string
  image: string | string[]
  skills: string[]
  link: string
  // CSS object-position for cropped thumbnails, so the people in a photo stay in frame
  focus?: string
  // "nomination" entries render in a separate Nominations group after the awards
  group?: "nomination"
}

export const honorsAwards: Award[] = [
  {
    title: "Ontario Medal for Young Volunteers",
    issuer: "Province of Ontario",
    year: "2026",
    description:
      "Named a 2026 recipient of the Ontario Medal for Young Volunteers, the Province of Ontario's highest honour for youth aged 15 to 24, recognizing large-scale youth leadership, health and mental health education, and inclusive volunteer advocacy. Presented by the Lieutenant Governor of Ontario at Queen's Park on October 19, 2026.",
    image: [
      "/ontario-medal-young-volunteers-2026.jpg",
      "/pictures/adil-mukhi-ontario-medal-portrait.jpg",
      "/pictures/adil-mukhi-ontario-medal-ceremony-group.jpg",
    ],
    focus: "50% 72%",
    skills: ["Volunteerism", "Community Engagement", "Youth Leadership"],
    link: "https://news.ontario.ca/en/backgrounder/1007941/ontario-medal-for-young-volunteers",
  },
  {
    title: "Top 20 Under 18 in Canada",
    issuer: "Children First Canada",
    year: "2026",
    description:
      "Named one of the Top 20 youth under 18 in Canada by Children First Canada as a finalist for The Future is NOW! Awards 2026, recognizing leadership in making Canada the best place for kids to grow up.",
    image: "/top-20-under-18-2026.jpg",
    skills: ["Youth Leadership", "Child Advocacy"],
    link: "",
  },
  {
    title: "National Biology Scholar with Distinction",
    issuer: "University of Toronto — National Biology Competition",
    year: "2026",
    description:
      "Designated National Biology Scholar with Distinction for placing in the top 0.4% nationally in the 2026 National Biology Competition. Also tied for 5th place nationally on the Canadian Honour Roll out of 2,220 contestants.",
    image: "/certificates/nbc-distinction.png",
    skills: ["Biology", "Exam Excellence", "Scientific Knowledge"],
    link: "https://bioexplorerchallenge.com/student",
  },
  {
    title: "Canadian Biology Olympiad, Silver",
    issuer: "Canadian Biology Olympiad",
    year: "2026",
    description: "Silver in 2026, after a Bronze in 2025. Also tied 5th nationally and placed in the top 0.4% at the 2026 National Biology Competition.",
    image: "/certificates/cbo-silver.png",
    skills: ["Biology", "Exam Excellence"],
    link: "",
  },
  {
    title: "Rick Hansen Difference Maker",
    issuer: "Rick Hansen Foundation",
    year: "2026",
    description: "Named a 2026 Difference Maker by the Rick Hansen Foundation.",
    image: "/certificates/rhf-difference-maker-2026.png",
    skills: ["Accessibility", "Youth Leadership"],
    link: "",
  },
  {
    title: "Canadian Choice Award 2026, Winner, Non-Profit Organizations (Mississauga)",
    issuer: "Canadian Choice Awards",
    year: "2026",
    description:
      "Dr. Interested, founded and led by Adil Mukhi, won the 2026 Canadian Choice Award in the Non-Profit Organizations category for Mississauga.",
    image: "/canadian-choice-award-2026.png",
    skills: ["Non-Profit", "Leadership", "Dr. Interested"],
    link: "",
  },
  {
    title: "Top 50 Youth across Canada",
    issuer: "Children First Canada",
    year: "2025",
    description:
      "Selected as one of the top 50 exceptional youth across Canada by Children First Canada, a national charitable organization dedicated to making Canada the best place in the world for kids to grow up. This prestigious recognition honors young leaders who demonstrate outstanding commitment to child advocacy, community impact, and positive social change. Selected from thousands of youth nationwide, this distinction celebrates dedication to improving the lives of children and youth across the country through innovative leadership, meaningful advocacy, and transformative community engagement.",
    image: "/adilmukhitop50u18.jpg",
    skills: ["Youth Leadership", "Child Advocacy", "Community Impact", "Social Change", "National Recognition"],
    link: "https://www.instagram.com/p/DQhjpqbgOnz/?img_index=1",
  },
  {
    title: "Ontario Volunteer Service Award (x3)",
    issuer: "Province of Ontario",
    year: "Aug 2025 and May 2026",
    description:
      "Recipient of three Ontario Volunteer Service Awards for two to four years of service. One was awarded for volunteer service with the Ismaili Council for Mississauga Jamatkhana and recognized at a ceremony on September 1, 2025. Two were awarded for service with Dr. Interested and Results Canada and recognized at a ceremony on May 19, 2026. Each was presented with a certificate and lapel pin.",
    image: [
      "/ovsa.png",
      "/ovsa-2026-dr-interested.jpg",
      "/ovsa-2026-results-canada.jpg",
    ],
    skills: ["Volunteerism", "Community Engagement"],
    link: "https://www.instagram.com/p/DOkH6cQAKV5/",
  },
  {
    title: "City of Mississauga Civic Awards",
    issuer: "City of Mississauga",
    year: "Nov 2025 and Jul 2026",
    description:
      "Two-time recipient of a City of Mississauga Civic Award. In November 2025, received the Civic Award of Recognition for Youth Community and Civic Engagement. On July 7, 2026, received a second Civic Award alongside six other Dr. Interested members, recognizing youth community and civic engagement.",
    image: [
      "/certificates/mississauga-civic-award-2025.jpg",
      "/mississauga-civic-award-2026.jpg",
    ],
    skills: ["Civic Leadership", "Community Engagement"],
    link: "",
  },
  {
    title: "Award of Distinction — Peel District School Board",
    issuer: "Peel District School Board",
    year: "May 2026",
    description:
      "Received an Award of Distinction from the Peel District School Board, after being nominated by my Vice Principal for Excellence in Innovation in Education.",
    image: "/certificates/award of distintion (1).png",
    skills: ["Education Leadership", "Community Contribution", "Recognition"],
    link: "https://www.peelschools.org",
  },
  {
    title: "Global Youth Awards Finalist – Empowerment Category",
    issuer: "Legacy Project",
    year: "Jul 2025",
    description:
      "Named one of nine finalists in the Empowerment category and one of three finalists in the Change sub-category for the Global Youth Awards 2025, selected from over 400 nominations from more than 90 countries. The Global Youth Awards celebrate inspiring young leaders making positive social impact worldwide. The awards ceremony was held on November 8, 2025, at PRYZM Kingston, London, and livestreamed globally.",
    image: "/GYA-finalists.png",
    skills: ["Leadership", "Global Citizenship", "Youth Advocacy", "Innovation", "Community Impact"],
    link: "https://www.instagram.com/p/DQElQUvk7Nh/",
  },
  {
    title: "Canada Service Corps, 120 hour certificate",
    issuer: "Canada Service Corps",
    year: "Mar 2026",
    description: "Completed the Canada Service Corps 120 hour certificate.",
    image: "/certificates/Adil Mukhi - Dr. Interested Canada Service Corp GLOCAL 120 Hours Certificate.png",
    skills: ["Service", "Community Engagement"],
    link: "",
  },
  {
    title: "Results Canada Merit Badge 2026",
    issuer: "Results Canada",
    year: "2026",
    description:
      "Earned the 2026 merit badge from Results Canada, alongside the 2025 Leadership Excellence Merit Badge and the 2025 Outstanding Youth Award. National High School Group Co-Lead with Results Canada since September 2023, with 11 letters to the editor and 2 op eds published.",
    image: "/certificates/results-merit-badge-2026.png",
    skills: ["Advocacy", "Writing", "Leadership"],
    link: "",
  },
  {
    title: "The Dream Team Award, Ink for Impact Challenge",
    issuer: "Results Canada",
    year: "2026",
    description:
      "Certificate of Achievement presented to the High School Advocacy Group for being the group with the most letters to the editor submissions in the Ink for Impact Challenge with Results Canada. Dated September 3, 2026.",
    image: "/certificates/results-dream-team-award-2026.png",
    skills: ["Advocacy", "Writing", "Teamwork"],
    link: "",
  },
  {
    title: "Certificate of Achievement — National Biology Competition (Glenforest Secondary)",
    issuer: "University of Toronto — National Biology Competition",
    year: "April 8, 2026",
    description:
      "Awarded Certificate of Achievement for obtaining the highest score in the 2026 National Biology Competition among participating students from Glenforest Secondary.",
    image: "/certificates/nbc-achevement.png",
    skills: ["Exam Excellence", "School Achievement", "Biology Knowledge"],
    link: "https://bioexplorerchallenge.com/student",
  },
  {
    title: "Distinction – Beaver Computing Challenge (Perfect Score)",
    issuer: "University of Waterloo, Centre for Education in Mathematics and Computing (CEMC)",
    year: "Nov 2024",
    description:
      "Achieved a perfect score of 90/90 in the Beaver Computing Challenge, a rare accomplishment shared by only four students at Glenforest Secondary School.",
    image: "/beaver.jpg",
    skills: [
      "Computational Thinking",
      "Logical Reasoning",
      "Pattern Recognition",
      "Algorithm Design",
      "Attention to Detail",
    ],
    link: "https://cemc.uwaterloo.ca/sites/default/files/documents/2024/2024BCCResults.pdf",
  },
  {
    title: "Distinction – Canadian Computing Competition (Junior Division)",
    issuer: "University of Waterloo – Centre for Education in Mathematics and Computing (CEMC)",
    year: "2025",
    description:
      "Earned a Distinction in the Canadian Computing Competition (CCC) – Junior Division, placing 2nd overall at Glenforest Secondary School. The CCC challenges students to solve complex algorithmic problems using programming and logical thinking.",
    image: "/ccc.jpg",
    skills: ["Problem Solving", "Algorithmic Thinking", "Programming", "Computational Logic", "Time Management"],
    link: "https://www.cemc.uwaterloo.ca/contests/computing.html",
  },
  {
    title: "Chem 13 News Competition, distinction",
    issuer: "University of Waterloo",
    year: "2026",
    description: "Distinction in the Chem 13 News Competition.",
    image: "/certificates/chem13-distinction.png",
    skills: ["Chemistry", "Exam Excellence"],
    link: "",
  },
  {
    title: "Cam's Kids High School Ambassador of the Month",
    issuer: "Cam's Kids",
    year: "Jan 2026",
    description: "Named High School Ambassador of the Month for January.",
    image: "",
    skills: ["Community Engagement", "Youth Leadership"],
    link: "",
  },
  {
    title: "Published Author – Polar Expressions Youth Anthologies",
    issuer: "Polar Expressions Publishing",
    year: "May 2025",
    description:
      "Selected for publication in two national youth anthologies: the poetry anthology Born of Embers (ISBN: 978-1-990243-38-7) and the story collection Echoes of the Deep (ISBN: 978-1-990243-42-4). Both books are archived in the Library and Archives Canada, recognizing excellence in youth literary expression across Canada.",
    image: "/polar_expressions.png",
    skills: ["Creative Writing", "Poetry", "Literary Expression", "Youth Advocacy", "Publication"],
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7326016820383993856/",
  },
  {
    title: "Silver Medal – Canadian Biology Olympiad",
    issuer: "Canadian Biology Olympiad Committee",
    year: "2026",
    description:
      "Awarded the Silver Medal in the 2026 Canadian Biology Olympiad (CBO). Improved on last year's Bronze result.",
    image: "/certificates/cbo-silver.png",
    skills: ["Biology", "Competition Excellence", "Analytical Reasoning", "Experimental Design"],
    link: "https://www.canadianbiologyolympiad.ca/CBO2026_Results-levels.pdf",
  },
  {
    title: "Semifinalist – High School Health Research Challenge",
    issuer: "High School Health Research Forum",
    year: "Mar 2025",
    description:
      "Selected as a semifinalist in the 2025 High School Health Research Challenge, a prestigious competition recognizing outstanding high school research in health sciences. My research project was recognized among the top 10 submissions out of nearly 100 applicants for its creativity, feasibility, and impact in addressing a critical health issue.",
    image: "/HSHRF.png",
    skills: ["Research", "Health Sciences", "Innovation", "Scientific Communication", "Critical Thinking"],
    link: "https://www.instagram.com/p/DHP0sZeOkC1/",
  },
  {
    title: "SemiFinalist – (p + q = 1) Exam",
    issuer: "Mitosisphere",
    year: "Jan 2025",
    description:
      "Awarded for placing among the top 22 out of 180+ competitors worldwide in the highly competitive 1/25 (p + q = 1) exam. This achievement recognizes excellence in problem-solving and analytical skills in a rigorous academic competition.",
    image: "/pq1.jpg",
    skills: [
      "Problem-Solving",
      "Analytical Thinking",
      "Time Management",
      "Mathematical Reasoning",
      "Competitive Spirit",
    ],
    link: "https://www.linkedin.com/posts/adil-mukhi-6aba27246_stem-competition-biology-activity-7293441881592471553-Me9S",
  },
  {
    title: "Lights, Camera, Careers, Second Place",
    issuer: "Dixie Bloor Neighbourhood Centre and CareerCrate",
    year: "2026",
    description:
      "Second place Certificate of Achievement for the outstanding career video in the DBNC and CareerCrate Career Video Course, chosen from all the student films for its storytelling, camera work and editing, and for sharing a career with real insight and heart. Presented at the Film Showcase on December 15, 2026, along with the course Certificate of Completion and a City of Mississauga Ward 3 Certificate of Recognition for success in the Lights, Camera, Career Showcase.",
    image: [
      "/certificates/lights-camera-careers-second-place.jpg",
      "/certificates/career-video-course-completion.jpg",
      "/certificates/mississauga-lights-camera-career-recognition.jpg",
    ],
    skills: ["Video Production", "Storytelling", "Career Exploration"],
    link: "",
  },
  {
    title: "Bronze Medal – Canadian Biology Olympiad",
    issuer: "Canadian Biology Olympiad Committee",
    year: "2025",
    description:
      "Awarded the Bronze Medal in the Canadian Biology Olympiad, placing within the top 60% of all youth across Canada in the highest-level national biology competition for high school students. The competition tested knowledge in subjects including cell biology, molecular genetics, physiology, and ecology, recognizing top performers for their academic excellence and critical thinking skills.",
    image: "/CBO.png",
    skills: ["Biology", "Critical Thinking", "Problem Solving", "Academic Excellence", "Research"],
    link: "https://www.canadianbiologyolympiad.ca/Medal%20Winners%202025.pdf",
  },
  {
    title: "Honourable Mention – International Medical Journalism Olympiad",
    issuer: "Journalism Society & Olympiads",
    year: "2024",
    description:
      "Awarded Honourable Mention in the 2024 International Medical Journalism Olympiad, an online examination held on September 29th, 2024 from 1:00-3:00 PM. This prestigious competition recognizes excellence in medical journalism and communication skills among students worldwide.",
    image: "/IMJO-cert.png",
    skills: ["Medical Journalism", "Writing", "Communication", "Research", "Critical Analysis"],
    link: "https://journalismsociety.org/medical-journalism-olympiad",
  },
  {
    title: "Congress of Future Medical Leaders Nomination",
    issuer: "National Academy of Future Physicians and Medical Scientists",
    year: "Apr 2025",
    description:
      "Nominated to attend the Congress of Future Medical Leaders for academic excellence, leadership potential, and dedication to the medical field. The Congress is a prestigious honors program where top high school students learn from Nobel Laureates, medical school deans, and leaders in healthcare innovation.",
    image: "/Congress Medical Leaders.png",
    skills: ["Leadership", "Academic Excellence", "Medical Knowledge", "Networking", "Professional Development"],
    link: "https://www.futuredocs.com/m0625-wl-lug?utm_source=AdaptiveMailer&utm_medium=email&utm_campaign=M0625%20Web%20Leads%20LUG",
  },
  {
    title: "Honors, Academic Distinction (Science, IB Design, Gym)",
    issuer: "Glenforest Secondary School",
    year: "Oct 2024",
    description:
      "Earned the highest mark in Science, IB Design, and Physical Education during the grade 9 (2023-2024) academic year.",
    image: "/distinction.jpg",
    skills: ["Scientific Knowledge", "Design Thinking", "Physical Fitness", "Time Management", "Academic Excellence"],
    link: "https://glenforest.peelschools.org/",
  },
  {
    title: "Exemplary Contribution to Athletics Award",
    issuer: "Glenforest Secondary School",
    year: "2024 to 2025",
    description:
      "Received the Exemplary Contribution to Athletics Award medal from Glenforest Secondary School for the 2024 to 2025 school year.",
    image: [
      "/certificates/athletics-medal-back.jpg",
      "/certificates/athletics-medal-front.jpg",
    ],
    skills: ["Athletics", "School Involvement"],
    link: "",
  },
  {
    title: "Academic Excellence and Subject Certificates, Grade 11",
    issuer: "Glenforest Secondary School, Peel District School Board",
    year: "2025 to 2026",
    description:
      "Awarded the Certificate of Academic Excellence for achieving an overall average of 80% or better in the 2025 to 2026 school year, along with Certificates of Achievement for academic performance in IB HL Biology, IB SL Chemistry and IB HL Psychology. Dated June 26, 2026.",
    image: [
      "/certificates/academic-excellence-grade-11.jpg",
      "/certificates/grade-11-ib-hl-biology.jpg",
      "/certificates/grade-11-ib-sl-chemistry.jpg",
      "/certificates/grade-11-ib-hl-psychology.jpg",
    ],
    skills: ["Academic Excellence", "Biology", "Chemistry", "Psychology"],
    link: "",
  },
  {
    title: "Certificates of Achievement, Grade 10",
    issuer: "Glenforest Secondary School",
    year: "2024 to 2025",
    description:
      "Awarded Certificates of Achievement for academic performance in IB Functions, Grade 10 MYP Leadership and Peer Support, Grade 10 MYP Mathematics, Grade 10 MYP Canadian History and Grade 10 MYP Science for the 2024 to 2025 school year. Dated June 26, 2025.",
    image: [
      "/certificates/grade-10-ib-functions.jpg",
      "/certificates/grade-10-leadership-peer-support.jpg",
      "/certificates/grade-10-myp-mathematics.jpg",
      "/certificates/grade-10-myp-canadian-history.jpg",
      "/certificates/grade-10-myp-science.jpg",
    ],
    skills: ["Academic Excellence", "Mathematics", "Science", "Leadership"],
    link: "",
  },
  {
    title: "Certificate of Academic Excellence, Grade 9",
    issuer: "Glenforest Secondary School, Peel District School Board",
    year: "2023 to 2024",
    description:
      "Awarded the Certificate of Academic Excellence for achieving an overall average of 80% or better in the 2023 to 2024 school year.",
    image: "/certificates/academic-excellence-grade-9.jpg",
    skills: ["Academic Excellence"],
    link: "",
  },
  {
    title: "Quarter-Finalist – ROPSSAA Tennis",
    issuer: "Glenforest Secondary School",
    year: "Oct 2024",
    description: "Quarter-Finalist in the ROPSSAA Boys Doubles Junior Tennis South East Qualifier 2024.",
    image: "/tennis.jpg",
    skills: ["Tennis Skills", "Teamwork", "Sportsmanship", "Physical Endurance", "Strategic Thinking"],
    link: "https://www.ropssaa.org/blog/wp-content/uploads/2024/10/Jr-South-East-Qualifying-Draws.pdf",
  },
  {
    title: "Valedictorian – Middle School Graduation",
    issuer: "The Valleys",
    year: "2023",
    description: "Delivered a graduation speech to the 2023 graduating grade 8 class, their parents, and school staff.",
    image: "/valleys-grad.png",
    skills: ["Public Speaking", "Leadership", "Writing Skills", "Emotional Intelligence", "Audience Engagement"],
    link: "https://thevalleys.peelschools.org/",
  },
  {
    title: "Queen Elizabeth II Ontario Medal for Good Citizenship, nominee",
    issuer: "Province of Ontario",
    year: "Nov 2025",
    description:
      "Nominated for the Queen Elizabeth II Ontario Medal for Good Citizenship.",
    image: "",
    skills: ["Citizenship", "Community Engagement"],
    link: "",
    group: "nomination",
  },
  {
    title: "Diana Award nominee",
    issuer: "The Diana Award",
    year: "Oct 2025",
    description:
      "Nominated for the Diana Award, which recognizes young people making a lasting difference in their communities.",
    image: "",
    skills: ["Youth Leadership", "Service"],
    link: "",
    group: "nomination",
  },
  {
    title: "Commonwealth Youth Awards for Excellence in Development Work, nominee",
    issuer: "The Commonwealth",
    year: "Sep 2025",
    description:
      "Nominated for the Commonwealth Youth Awards for Excellence in Development Work.",
    image: "",
    skills: ["Development", "Youth Leadership"],
    link: "",
    group: "nomination",
  },

]
