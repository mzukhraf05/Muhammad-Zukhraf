/* All the words and project details live here. Edit freely, then commit and push. */
window.PORTFOLIO = {
  name: "Muhammad Zukhraf",
  email: "mzukhraf2005@gmail.com",
  linkedin: "https://www.linkedin.com/in/mzukhraf",
  interests: ["Making creative things", "Community projects", "Trying something new", "Filming and editing short videos"],

  education: [
    { title: "Bachelor of Business and Commerce", place: "Monash University Malaysia", period: "2025 to 2026", note: "Majors in Business Analytics and Digital Marketing. Finished." },
    { title: "Diploma of Business and Commerce", place: "Jakarta International College, Indonesia", period: "2024 to 2025", note: "Where I got my business foundations and my first marketing internship." }
  ],

  experience: [
    { role: "Marketing Intern", place: "Jakarta International College, Indonesia", period: "2025", type: "Internship",
      description: "I researched the market and the competition then worked out who the prospective students and their parents really were. I pitched Gen Z content ideas and helped promote the diploma programs and events. I also wrote “JIC Field Trip 2025: Where Learning Meets Adventure” which went up on the college website.",
      tags: ["Market research", "Audience insights", "Published writing"] },
    { role: "Volunteer Group Leader", place: "Global Environment Centre, Malaysia", period: "2026", type: "Volunteering",
      description: "I led 30 university students at the Taman Aman Park Lake Restoration Project for World Lake Day and Hari Cuci Malaysia 2026. My job was handing out tasks and keeping the group moving so everyone finished what they were assigned.",
      tags: ["30 students", "Team coordination", "Environment"], proof: "award-gec", proofLabel: "See the volunteering certificate" },
    { role: "Flood Relief and Outreach Volunteer", place: "Behtar Kal, Pakistan", period: "2025", type: "Volunteering",
      description: "This was a student led fundraiser for flood relief. I designed the materials that spread the word about the campaign and I came away with a Certificate of Excellence in Leadership.",
      tags: ["Fundraising", "Campaign materials", "Outreach"], proof: "award-behtar", proofLabel: "See the leadership award" },
    { role: "Marketing and Logistics Volunteer", place: "Reis Flavours, Indonesia", period: "2024 to 2025", type: "Volunteering",
      description: "I helped a small food business with its online promotion. I also kept an eye on inventory and logistics.",
      tags: ["Promotion", "Logistics", "Inventory"] },
    { role: "Academic Tutor", place: "Independent tutoring", period: "2022 to 2023", type: "Part time work",
      description: "I tutored secondary students in Mathematics, Business, Economics and Science. I wrote lesson plans for each student and made exam prep materials.",
      tags: ["Teaching", "Planning", "Communication"] },
    { role: "Operations and Service Assistant", place: "Choices Lounge, Pakistan", period: "2021 to 2022", type: "Part time work",
      description: "I worked the till and reconciled the cash at the end of the day. I also tracked inventory and daily revenue.",
      tags: ["Cash handling", "Revenue tracking", "Operations"] }
  ],

  skillGroups: [
    { id: "analytics", label: "Data and analytics", intro: "SAS and R are what I reach for when I want to see what is really going on inside a dataset.",
      skills: ["SAS Visual Analytics", "SAS Model Studio", "R", "Quarto", "Microsoft Excel", "Exploratory data analysis", "Regression", "Predictive modelling", "K-means clustering", "Data visualisation"],
      projects: ["fraud", "segments", "ai-jobs"] },
    { id: "marketing", label: "Marketing and research", intro: "Before I decide what to say I try to work out who I am saying it to.",
      skills: ["Consumer research", "SEO and SEM", "Keyword research", "Competitor analysis", "Social media strategy", "Campaign KPIs", "Audience segmentation", "Content marketing"],
      projects: ["kettle", "ordinary", "cocacola"] },
    { id: "creative", label: "Creative and content", intro: "Planning content is fun. Filming and editing it is even more fun.",
      skills: ["Canva", "Video editing", "TikTok and short form video", "Campaign creative", "Storytelling", "Brand concepts"],
      projects: ["mizu", "kettle"] },
    { id: "business", label: "Business and people", intro: "Frameworks are handy until a real company refuses to fit one. Then I go and ask people.",
      skills: ["Business strategy", "Stakeholder research", "SWOT", "Porter’s Five Forces", "VRIO", "Project planning", "Team coordination", "Community outreach"],
      projects: ["pasar", "ningbo", "cocacola"] }
  ],

  /* To hide a project without deleting it add draft:true. Projects with no real images are hidden for now. */
  projects: [
    { id: "fraud", title: "Spotting the suspicious", subtitle: "Financial Fraud Detection", course: "ETW3482", role: "Academic modelling project", year: "2026",
      areas: ["Analytics"], thumb: "assets/project-thumbnails/fraud.webp", tags: ["SAS Model Studio", "Classification", "Data cleaning", "Model evaluation"],
      hook: "A model can score high on accuracy and still miss the fraud.",
      question: "Fraud hides well because shady transactions rarely look shady. I had a synthetic set of 1,000 transactions and I tried to find patterns that separate the suspicious ones from the normal ones.",
      did: "I cleaned and explored the data in SAS Visual Analytics then built models in SAS Model Studio. I checked for missing values and outliers and compared four approaches: Logistic Regression, Random Forest, Gradient Boosting and Decision Trees.",
      found: "Transaction type and amount were the most useful clues. The bigger lesson was about accuracy. When fraud is the rare case a model can look great by guessing “not fraud” almost every time so I had to look at more than one number.",
      learned: "Prepping the data took longer than the modelling and it mattered more. This was the project where I realised I enjoy the part behind the result.",
      highlights: ["Compared four classification approaches", "Worked with a synthetic and imbalanced dataset", "Looked beyond accuracy when judging the models"],
      gallery: [
        { src: "assets/project-work/fraud-model-pipeline.webp", alt: "SAS Model Studio pipeline with several classification model branches", caption: "The SAS Model Studio pipeline from my model report" },
        { src: "assets/project-work/fraud-model-comparison.webp", alt: "Table comparing the performance of the classification models", caption: "How the four models compared in my report" }
      ] },
    { id: "segments", title: "Not every customer is the same", subtitle: "Customer Segmentation Using SAS", course: "MKM3400", role: "Group academic project", year: "2026",
      areas: ["Analytics"], thumb: "assets/project-thumbnails/segments.webp", tags: ["SAS Visual Analytics", "K-means", "Segmentation", "Customer insights"],
      hook: "Two people can shop at the same store for completely different reasons.",
      question: "Could grouping shoppers by behaviour show a retailer something it would otherwise miss? My teammate and I wanted to find out.",
      did: "We ran K-means clustering in SAS Visual Analytics on the ORGANICS_VISTAT retail dataset. We tried three clusters and then five using age and affluence and spending and loyalty card data.",
      found: "Five clusters gave us sharper profiles. One group had a 55.5% organic purchase rate which made it the obvious audience for a targeted campaign.",
      learned: "Clustering stopped feeling like a stats exercise once I could picture a brand treating each group differently.",
      highlights: ["Compared three and five clusters", "Turned clusters into customer profiles", "Suggested a different marketing angle for each audience"],
      gallery: [
        { src: "assets/project-work/segments-kmeans-comparison.webp", alt: "Customer clustering charts and a comparison table", caption: "Cluster comparison from our segmentation report" },
        { src: "assets/project-work/segments-five-cluster-profile.webp", alt: "Table of organic purchase rates for the five clusters", caption: "The five cluster profiles with organic purchase rates" }
      ] },
    { id: "kettle", title: "Malaysia in a bag", subtitle: "The Kettle Gourmet Social Media Campaign", course: "MKM3450", role: "Group campaign proposal and video production", year: "2026",
      areas: ["Marketing", "Creative"], thumb: "assets/project-thumbnails/kettle.webp", tags: ["TikTok", "Instagram", "Strategy", "Video production"],
      hook: "Popcorn with Malaysian flavours deserves more than being found by people who already know the brand.",
      question: "The client brief said most marketplace sales came from people already searching for The Kettle Gourmet. So the real problem was discovery. How do you get new people to notice a popcorn brand?",
      did: "Our group planned a six month TikTok and Instagram campaign called Malaysia in a Bag. We studied competitors and Malaysian Gen Z and tried to make the flavours the star. I also filmed and edited a promo TikTok with a fellow student.",
      found: "We leaned on playful short videos and local humour and flavour reveals and creators. The plan came with a proposed budget of RM4,900 a month and KPIs to measure it. All of this is a proposal and none of it ran for real.",
      learned: "Planning a campaign is the easy part. Standing in front of a camera and getting a decent take is harder than it looks.",
      highlights: ["Six month campaign proposal", "Filmed and edited a promo TikTok myself", "Planned content pillars and measurable KPIs"],
      link: { label: "Watch the TikTok I made", url: "https://vt.tiktok.com/ZSgHpoEfG/" },
      gallery: [
        { src: "assets/project-work/kettle-tiktok-example.webp", alt: "TikTok creative example from the Kettle Gourmet campaign report", caption: "A TikTok idea from our campaign report. The engagement numbers on it are made up for illustration and are not real results." },
        { src: "assets/project-work/kettle-10.webp", alt: "Competitor and social media analysis for Kettle Gourmet", caption: "Our competitor and social media analysis" }
      ] },
    { id: "pasar", title: "Keep it simple, keep it useful", subtitle: "Pasar Pintu Digital Commerce", course: "MKM3600", role: "Group academic proposal", year: "2026",
      areas: ["Strategy"], thumb: "assets/project-thumbnails/pasar.webp", tags: ["WhatsApp Business", "Digital inclusion", "Social commerce", "Pilot planning"],
      hook: "Sometimes the best tech is the app someone already uses.",
      question: "Telling a fresh produce trader to just sell online is not real advice. Many of these traders have little tech experience. We wanted something women traders could actually use to reach customers in their own neighbourhood.",
      did: "I pitched a WhatsApp ordering idea and worked with my group on the wider Pasar Pintu plan. We sketched simple catalogues and voice-first messages and community promotion and a 12 week pilot with five traders.",
      found: "WhatsApp made more sense than a brand new platform because people already know it. We set pilot targets around trader earnings and less waste and easier order handling. Those are targets we proposed and not results we achieved.",
      learned: "A clever solution is not always a complicated one. Good design starts with what people can already use.",
      highlights: ["WhatsApp led social commerce idea", "12 week pilot with five traders", "Impact targets (proposed and not achieved)"],
      gallery: [
        { src: "assets/project-work/pasar-03.webp", alt: "Page 3 of the Pasar Pintu pitch", caption: "Page 3 of our Pasar Pintu pitch" },
        { src: "assets/project-work/pasar-04.webp", alt: "Page 4 of the Pasar Pintu pitch", caption: "Page 4 of our Pasar Pintu pitch" }
      ] },
    { id: "mizu", title: "Focus anywhere", subtitle: "MiZu Headphone Advertising Campaign", course: "MKM3500", role: "Creative advertising project", year: "2026",
      areas: ["Creative", "Marketing"], thumb: "assets/project-thumbnails/mizu.webp", tags: ["Canva", "Advertising", "Creative direction", "Video"],
      hook: "Noise everywhere. Focus nowhere. That is where I started.",
      question: "Students and young adults struggle to concentrate in busy places. I wanted to see how a headphone brand could speak to them.",
      did: "I invented MiZu a noise cancelling headphone brand and built its Focus Anywhere campaign. I designed a magazine ad and Instagram ads and made a 30 second promo video. I played with AI generated imagery and finished the layouts in Canva.",
      found: "One clear message across print and social and video made it feel like one brand without copy pasting the same design three times.",
      learned: "I could try an idea and scrap it and try again. I enjoyed the visuals as much as the message.",
      highlights: ["Fictional brand and campaign", "Magazine and Instagram ads", "30 second promo video"],
      gallery: [
        { src: "assets/project-work/mizu-01.webp", alt: "Page 1 of the MiZu campaign assignment", caption: "Page 1 of the MiZu assignment" },
        { src: "assets/project-work/mizu-02.webp", alt: "Page 2 of the MiZu campaign assignment", caption: "Page 2 of the MiZu assignment" }
      ] },
    { id: "ordinary", title: "What are people searching for?", subtitle: "The Ordinary Search Engine Marketing", course: "MKM2400", role: "Group SEO and SEM analysis", year: "2026",
      areas: ["Marketing"], thumb: "assets/project-thumbnails/ordinary.webp", tags: ["SEO", "Keyword research", "Ahrefs", "Search intent"],
      hook: "A famous brand can still be invisible to people who have never typed its name.",
      question: "We looked at how The Ordinary could reach Malaysian skincare shoppers who search for a product or a concern and not for the brand.",
      did: "Our group reviewed search visibility and keyword gaps and competitors for both branded and non-branded searches. We used Ahrefs data and asked what content and ads would suit each kind of search intent.",
      found: "There was room in non-branded keywords and in matching content to what people were really looking for. These were recommendations and not a live campaign.",
      learned: "I cannot unsee it now. A very ordinary Google search has a lot of planning behind it.",
      highlights: ["Competitor and keyword research", "Search intent for Malaysian shoppers", "SEO and SEM recommendations"],
      gallery: [
        { src: "assets/project-work/ordinary-keyword-search.webp", alt: "Keyword ranking table for The Ordinary", caption: "Keyword coverage and ranking from our SEO and SEM report" },
        { src: "assets/project-work/ordinary-05.webp", alt: "Search visibility analysis for The Ordinary", caption: "Search visibility evidence from our submission" },
        { src: "assets/project-work/ordinary-09.webp", alt: "Paid search keyword strategy for The Ordinary", caption: "Our proposed paid search keywords" }
      ] },
    { id: "ai-jobs", title: "AI-exposed, left behind?", subtitle: "Youth Employment and Generative AI", course: "ETW3483", role: "Statistical research project", year: "2026",
      areas: ["Analytics"], thumb: "assets/project-thumbnails/ai-jobs.webp", tags: ["R", "Quarto", "Regression", "Employment research"],
      hook: "Sometimes good research is being able to say “we cannot conclude that” and explaining why.",
      question: "Everyone has a take on AI and jobs. I wanted to see what the numbers said. I tested whether jobs with higher exposure to generative AI went with weaker youth employment growth in three Southeast Asian economies.",
      did: "I used R and Quarto to analyse occupational AI exposure and youth employment data. I compared exposure groups and ran regressions and kept the small sample in mind the whole time.",
      found: "The data did not show a clear negative relationship. That does not mean AI has no effect on jobs. It means this data and this design cannot say.",
      learned: "No headline result was still a result. I liked that the honest answer was the interesting one.",
      highlights: ["Regression with uncertainty in mind", "Compared three economies", "Careful about what the results can and cannot claim"],
      gallery: [
        { src: "assets/project-work/ai-jobs-03.webp", alt: "Page 3 of the AI exposure research report", caption: "Page 3 of the research report" },
        { src: "assets/project-work/ai-jobs-05.webp", alt: "Page 5 of the AI exposure research report", caption: "Page 5 of the research report" },
        { src: "assets/project-work/ai-jobs-07.webp", alt: "Page 7 of the AI exposure research report", caption: "Page 7 of the research report" }
      ] },
    { id: "cocacola", title: "A spicy brand decision", subtitle: "Coca-Cola Spiced Marketing Analysis", course: "Marketing environment analysis", role: "Group academic case study", year: "2025 to 2026",
      areas: ["Marketing"], thumb: "assets/project-thumbnails/cocacola.webp", tags: ["Brand analysis", "Consumer segments", "Marketing environment"],
      hook: "Even the most famous brands have to try new things.",
      question: "We looked at the market around Coca-Cola Spiced and asked how shifting tastes and competition shape a new product launch.",
      did: "Our group combined consumer segmentation with a micro and macro environment analysis to talk about positioning and promotion. One of our slides describes the soft drink market as an oligopoly.",
      found: "The work centred on competition and on how a huge brand introduces something unfamiliar to people who already have strong expectations.",
      learned: "Familiar brands make good case studies because everyone already has an opinion.",
      highlights: ["Consumer segmentation", "Micro and macro environment", "Brand strategy discussion"],
      gallery: [
        { src: "assets/project-work/cocacola-04.webp", alt: "Slide about the micro environment of Coca-Cola", caption: "A slide from our micro environment analysis" },
        { src: "assets/project-work/cocacola-10.webp", alt: "Slide about consumer segments for Coca-Cola Spiced", caption: "A slide from our consumer segment work" }
      ] },
    { id: "ningbo", title: "Rethinking the next move", subtitle: "Ningbo Today Food Strategic Case", course: "Strategic Management", role: "Academic strategy project", year: "2025 to 2026",
      areas: ["Strategy"], thumb: "assets/project-thumbnails/ningbo.webp", tags: ["Strategic planning", "Market research", "Product positioning"],
      hook: "Sometimes the next stage of growth means changing how people see you.",
      question: "We studied a large seafood processor that faced changing consumer tastes and tougher competition.",
      did: "I used strategy frameworks to dig into its market challenges and think about how it could reposition itself. One page of our work looked at the technology factor including limited refrigeration and reliance on foreign partners.",
      found: "Our recommendations covered product innovation and a more distinct approach to the domestic market.",
      learned: "Strategy is rarely one clever idea. It is deciding what a company can realistically change.",
      highlights: ["Strategy frameworks", "Industry context", "Repositioning recommendations"],
      gallery: [
        { src: "assets/project-work/ningbo-03.webp", alt: "Slide about the technological factor affecting Today Food", caption: "The technology factor page from our case" }
      ] },
    { id: "akhamees", draft: true, title: "Strategy beyond the textbook", subtitle: "Al Khamees Glass Business Strategy", course: "Strategic Management", role: "Group live-client case study", year: "2026", areas: ["Strategy"], tags: [], hook: "", question: "", did: "", found: "", learned: "", highlights: [], gallery: [] },
    { id: "turnaround", draft: true, title: "Data for a comeback", subtitle: "Data-Driven Business Turnaround", course: "Business analytics", role: "Academic data analysis project", year: "2025 to 2026", areas: ["Analytics"], tags: [], hook: "", question: "", did: "", found: "", learned: "", highlights: [], gallery: [] },
    { id: "asos", draft: true, title: "Why customers leave", subtitle: "ASOS Customer Retention Analysis", course: "Business analysis", role: "Academic case study", year: "2025 to 2026", areas: ["Strategy"], tags: [], hook: "", question: "", did: "", found: "", learned: "", highlights: [], gallery: [] }
  ],

  awards: [
    { id: "award-gec", name: "Certificate of Appreciation", group: "Awards", issuer: "Global Environment Centre", file: "assets/awards/gec-volunteering-2026.jpg", preview: "assets/awards/gec-volunteering-2026.jpg", verify: "" },
    { id: "award-behtar", name: "Certificate of Excellence in Leadership", group: "Awards", issuer: "Behtar Kal", file: "assets/awards/behtar-kal-leadership.pdf", preview: "assets/awards/behtar-kal-leadership.jpg", verify: "" }
  ]
};
