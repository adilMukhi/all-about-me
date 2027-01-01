export interface MediaItem {
  title: string
  publication: string
  date: string
  link: string
  quote: string
  type: "article" | "interview" | "feature" | "spotlight"
}

export const mediaItems: MediaItem[] = [
  {
    title: "Adil Mukhi: Indo-Canadian teen making healthcare careers more accessible through Dr. Interested",
    publication: "The Global Indian",
    date: "November 8, 2026",
    link: "https://www.globalindian.com/youth/adil-mukhi-dr-interested-helping-youth-explore-healthcare-careers/",
    quote:
      "When Adil Mukhi was in Grade 9 at Glenforest Secondary School in Mississauga, Ontario, he noticed that several of his classmates wanted to become doctors but were unsure how to get started. ... What began with a small group of students meeting online has since grown into an international community. \"Dr. Interested now has 2,100 members, 900 volunteers and 367 executive leaders across 106 countries,\" Adil shares with The Global Indian.",
    type: "feature",
  },
  {
    title: "Ontario Honours Achievements of 20 Exceptional Young People",
    publication: "OMNI News Punjabi",
    date: "October 19, 2026",
    link: "https://www.youtube.com/watch?v=n3epqtr3ywM",
    quote:
      "There are so many equity deserving youth that have never had an opportunity to talk with someone in a field they want to go into, that have never met their elected official, that have never had a chance to talk with a doctor outside of regular visits. ... We could reach out to doctors and politicians in our local communities, and we were able to get 160,000 youth access to educational programs.",
    type: "interview",
  },
  {
    title: "Ontario Medal for Young Volunteers",
    publication: "Government of Ontario",
    date: "August 26, 2026",
    link: "https://news.ontario.ca/en/backgrounder/1007941/ontario-medal-for-young-volunteers",
    quote:
      "Adil Mukhi contributes to community well-being through large-scale youth leadership initiatives, health and mental-health education and inclusive volunteer advocacy. His work focuses on building accessible programs that empower young people to learn, serve and lead while strengthening community connection across Ontario.",
    type: "spotlight",
  },
  {
    title: "How to help your teen with post-summer social media withdrawal",
    publication: "CBC",
    date: "September 4, 2026",
    link: "https://www.cbc.ca/radio/social-media-withdrawal-9.7324642",
    quote:
      "At 16, Adil Mukhi knows how hard it is to quit social media. Last year, the Mississauga, Ont., high schooler decided to cut out social media for a month, part of the No Social Media November challenge. Around him, everyone seemed to be glued to their devices. \"They're sitting right beside each other and they're playing the same game or they're scrolling on their phones,\" he said. \"They could have been talking or spending that time actually building their friendship.\"",
    type: "article",
  },
  {
    title: "Mississauga teen starts global organization helping students explore healthcare careers",
    publication: "inSauga",
    date: "August 12, 2026",
    link: "https://www.insauga.com/mississauga-teen-starts-global-organization-helping-students-explore-healthcare-careers/",
    quote:
      "The organization, Dr. Interested, now reaches 106 countries and has impacted over 160,000 people, said its founder ... Adil Mukhi. ... Mukhi started Dr. Interested when he was 13 years old and in Grade 9. When he was in Grade 7 and 8, Adil felt career education was limited due to pandemic lockdowns. ... This weekend, Dr. Interested is holding its inaugural [MedExplore] Conference on Aug. 16 at the University of Toronto Mississauga.",
    type: "feature",
  },
  {
    title: "Ministrations of a Boy Wonder",
    publication: "Desi News",
    date: "January 2027",
    link: "https://www.e-desinews.com/january-2027/desi-changemaker-ministrations-of-a-boy-wonder",
    quote:
      "Seventeen-year-old Adil Mukhi is the Founder and Executive Director of Dr Interested, a global youth health network he started at 13. It has reached 389,000 youth across 129 countries including Canada, US, India, Pakistan, Sri Lanka, China and France, helping them explore healthcare careers, from medicine and research to public health, law and policy, get a voice in the rooms where health decisions are made, and find a community that feels like theirs. ... \"Kids my age missed career education. Even those who received some, it wasn't nearly enough, they weren't exposed to every career. And yet, students across the world are expected to decide their prerequisites before they start university.\"",
    type: "feature",
  },
  {
    title: "Adil Mukhi: An Indo-Canadian teen championing youth health education",
    publication: "The Global Indian",
    date: "August 14, 2025",
    link: "https://www.globalindian.com/youth/story/cover-story/adil-mukhi-an-indo-canadian-teen-championing-youth-health-education/",
    quote:
      "Adil has found another way to make an impact — through his words. Public health is a recurring theme in his writing, and he has used op-eds and letters to the editor to spark conversations on issues that matter to young people. In 2025, Results Canada presented him with its Outstanding Youth Award, recognising his dedication to advocacy. For him, advocacy is not just about raising awareness — it's about building the skills to communicate clearly, connect with diverse audiences, and inspire action.",
    type: "article",
  },
  {
    title: "Children want to shape their rights in the digital world",
    publication: "United Nations Office of the High Commissioner for Human Rights",
    date: "November 20, 2025",
    link: "https://www.ohchr.org/en/stories/2025/11/children-want-shape-their-rights-digital-world",
    quote:
      "Adil, a 16-year-old Canadian Youth Ambassador for 5Rights Foundation, shared his views on the matter. His time is shared between schooling and working with youth initiatives where he mentors peers and speaks publicly about education, equity and health. Online platforms, he said, help him to amplify his engagement in these initiatives. \“Digital platforms offer incredible opportunities, but children’s rights are not always fully protected online. Privacy and safety are major concerns, and content moderation often leaves gaps that can expose young people to risks,” Adil said. “Even when tools are meant to be safe, young users rarely have enough control or understanding of how their data is used. For a truly equitable digital world, children need clear protections, transparency, and meaningful ways to participate safely.\”",
    type: "article",
  },
  {
    title: "Empowering Peel students through global leadership and opportunity",
    publication: "Peel District School Board - Share the Smile",
    date: "March 11, 2026",
    link: "https://www.sharethesmile.ca/news/empowering-peel-students-through-global-leadership-and-opportunity-20260311202706",
    quote:
      "Founded by Executive Director Adil Mukhi, Dr. Interested was created to address a structural problem. While talent exists in every classroom, exposure to professional networks and mentorship is not always equally available. \"We focus on equity deserving youth because talent is everywhere, but opportunity is not,\" said Mukhi.",
    type: "feature",
  },
  {
    title: "Inspiring Conversations with Adil Mukhi of Dr. Interested",
    publication: "VoyageDallas",
    date: "April 1, 2026",
    link: "https://voyagedallas.com/inspiring-conversations-with-adil-mukhi-of-dr-interested/",
    quote:
      "My journey has really been about turning curiosity into impact, and creating the kind of opportunities I wish I had when I was just getting started.",
    type: "feature",
  },
  {
    title: "Meet Adil Mukhi",
    publication: "Bold Journey Magazine",
    date: "April 23, 2026",
    link: "https://boldjourney.com/meet-adil-mukhi/",
    quote: "As a high school student trying to build a global healthcare community, I faced plenty of skeptics who thought a teenager couldn’t lead a team of over 300 people or reach millions of youth ... Persistence is a habit born from the knowledge that the work you're doing is bigger than the doubts of the people around you.",
    type: "feature",
  },
  {
    title: "Elevate E48: How Curiosity is Shaping Canada's Next Generation of Changemakers",
    publication: "Dixie Bloor Neighbourhood Centre",
    date: "June 30, 2026",
    link: "https://www.youtube.com/watch?v=5la_lzi05nQ",
    quote:
      "In this inspiring episode of Elevate: DBNC Leadership Podcast, we sit down with youth advocate, public speaker, researcher, and founder Adil Mukhi to explore how curiosity, resilience, and purpose can transform ideas into action. While balancing the demands of the IB program, Adil has already mentored thousands of young people, contributed to national policy conversations, led youth initiatives, and built platforms that empower the next generation of leaders. We explore why curiosity is one of the greatest leadership skills, how sports build resilience and community, the connection between mental health and advocacy, and why young people do not have to wait to make an impact.",
    type: "interview",
  },
  {
    title: "Why Adil Mukhi Is Canada's Rising Youth Advocate! The TEDx Youth Leader and Founder Inspiring Change",
    publication: "The World Is Your Bowl Of Noodles",
    date: "November 23, 2025",
    link: "https://www.youtube.com/watch?v=J0WMiFPdAX8",
    quote:
      "Adil Mukhi is a passionate youth advocate, public speaker, and changemaker based in Toronto, Canada. As the Founder & Executive Director of @dr.interested, Adil is on a mission to empower young people and amplify their voices. He's also a TEDx speaker, inspiring audiences to take action and create meaningful change. In this video, we dive into Adil's journey, his vision for youth empowerment, and why he believes 'a change has to be...'. Whether you're a young person looking for inspiration or someone passionate about social impact, Adil's story will motivate you to step up and make a difference.",
    type: "interview",
  },
  {
    title: "Season 4 Ep 4 | Follow your Youth Passion ft. Adil Mukhi",
    publication: "Lian's Corner Podcast",
    date: "December 19, 2025",
    link: "https://www.youtube.com/watch?v=QS6bjSg9AuM",
    quote:
      "Season 4 is a quiet reminder for those on their academic journey: not to rush or compare, but to keep moving forward steadily and with purpose. Progress is often invisible, yet consistency never lies. Showing up is already growth.",
    type: "interview",
  },
  {
    title: "Professor Kev is joined by Adil Mukhi from Dr. Interested",
    publication: "The Professor Kev Show",
    date: "2025",
    link: "https://youtu.be/oOdXM5fxsR4",
    quote:
      "The Professor Kev Show features student entrepreneurs, youth leaders, and changemakers transforming their communities and the world. And today Professor Kev is joined by Adil Mukhi from Dr. Interested.",
    type: "interview",
  },
  {
    title: "Recombinant Therapies For Athletes w/Adil Mukhi, Founder of Dr. Interested",
    publication: "Beyond the Helix Podcast",
    date: "August 4, 2025",
    link: "https://open.spotify.com/episode/20ESwxF3bDElb7I7r6Y93s",
    quote:
      "In this episode of Beyond the Helix we dive into the future of athletic performance from cutting-edge protein engineering to real-world recovery strategies. Join us as Adil Mukhi unpacks the potential of recombinant therapies to revolutionize sports medicine, injury repair, and human endurance. Whether you're a biotech enthusiast or a sports science geek, this episode is one you don't want to miss.",
    type: "interview",
  },
  {
    title: "Rising Phenom: Adil Mukhi",
    publication: "Rising Phenom Magazine",
    date: "October 2024",
    link: "https://rising-phenom-magazine-4.webnode.page/rising-phenoms/#:~:text=Meet%20Adil%20Mukhi,venture%2C%20medical%20research.",
    quote:
      "Adil has accomplished remarkable things with his research in medicine, neuroplasticity, and stress hormones. He recently completed a research project on the impact of stress hormones on memory, which he collaborated on with a mentor from an esteemed university. This study examines the impact of stress hormones on memory and aims to provide insights for better mental health interventions.",
    type: "feature",
  },
  {
    title: "Youth Service America - featured for the resilient minds webinar",
    publication: "Youth Service America",
    date: "April 27, 2025",
    link: "https://www.instagram.com/stories/highlights/18082846702711206/",
    quote:
      "Featuring innovative young leaders who are making a difference in mental health advocacy and community resilience through their groundbreaking initiatives.",
    type: "feature",
  },
  {
    title: "Youth Skills Day: celebrating our rising stars in advocacy",
    publication: "Results Canada",
    date: "July 12, 2024",
    link: "https://resultscanada.ca/youth-skills-day-celebrating-our-rising-stars-in-advocacy/",
    quote:
      "Their passion for change, whether it's for youth participation in global summits, life-saving immunization, or access to education in humanitarian crises settings, informs their advocacy. Paired with the advocacy tools they acquire through their volunteer training, they become powerful advocates changing the world for the better!",
    type: "article",
  },
  {
    title: "This World #YouthSkillsDay, advocate like Adil 🙌",
    publication: "Results Canada",
    date: "July 15, 2025",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7351056093902528512/",
    quote:
      "Adil is one of hundreds of incredible volunteers advocating with us to generate the political will to end extreme poverty 🌍 Through advocacy, he is growing his storytelling skills and speaking up about global issues, in the media and beyond 🌟",
    type: "spotlight",
  },
  {
    title: "Student Sync's Student Spotlight",
    publication: "Student Sync",
    date: "July 20, 2025",
    link: "https://www.instagram.com/p/DMV7GUPTsE2/?img_index=1",
    quote:
      "Meet Adil Mukhi, a high school student from Ontario, Canada and the founder of Dr. Interested, a virtual student-run initiative that helps youth discover their passions through interactive workshops, research programs, and career-focused events. They have garnered over 350,000+ [now 11M+] views and impacted over 55,000 [now 389,000+] youth, aiming to increase access to mentorship and opportunity to more equitable access across Canada and beyond.",
    type: "spotlight",
  },
  {
    title: "How Youth Advocate Adil Mukhi Makes an Impact",
    publication: "Toronto Climate Week",
    date: "February 2026",
    link: "https://open.substack.com/pub/tocw/p/how-youth-advocate-adil-mukhi-makes",
    quote:
      "This week, we’re sitting down with Adil Mukhi, a Grade 11 student and youth climate advocate, to talk about what it takes to create change as a young person. Adil’s journey shows us that meaningful action starts small — and that leadership and education can happen anywhere.",
    type: "feature",
  },
  {
    title: "Artist Adil Mukhi on Systems Thinking, Innovation, and Environmental Art",
    publication: "Feeling Creative",
    date: "2026",
    link: "https://feeling-creations.com/articles/artist-adil-mukhi-on-innovation-and-environmental-art",
    quote:
      "Youth advocate and artist Adil Mukhi explores the tension between human ambition and environmental consequence through his mixed-media watercolor piece, Veins of Progress.",
    type: "feature",
  },
  {
    title: "Spotlights for Health – Youth Leadership in Action: Adil Mukhi on Health Advocacy & Impact",
    publication: "72 Dragons Health",
    date: "2026",
    link: "https://health72.com/Individual_Video/youth-leadership-in-action-adil-mukhi-on-health-advocacy--impact-6a2bbbfa385f2",
    quote:
      "Interviewed by Dr. Pietro Aparicio, MD, MPH, as part of 72 Dragons Health's Spotlights for Health series, Adil Mukhi shares his journey in youth-led health advocacy and the impact of empowering young people to lead change in their communities.",
    type: "interview",
  },
]
