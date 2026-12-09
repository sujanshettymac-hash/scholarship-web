/**
 * Curated dataset of Scholarships & Government Welfare Schemes.
 * Each scheme defines structured eligibility rules evaluated deterministically
 * by js/matcher.js.
 */

window.SCHEMES_DATA = [
  {
    id: "csss-pm-usp",
    name: "Central Sector Scheme of Scholarship (PM-USP CSSS)",
    provider: "Ministry of Education, Govt. of India",
    type: "Central Government",
    category: "Merit-cum-Means",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 20000,
    benefitDisplay: "₹12,000 – ₹20,000 / year",
    benefitDetails: "₹12,000 per annum for first 3 years of Graduation; ₹20,000 per annum at Postgraduate level (or 4th/5th year of professional courses) via DBT.",
    deadline: "2027-01-15",
    deadlineDisplay: "15 Jan 2027",
    description: "Financial assistance to meritorious students from low-income families pursuing regular degree courses to meet day-to-day expenses.",
    criteria: {
      levels: ["ug", "pg"],
      streams: ["any"],
      maxIncome: 450000,
      minMarks: 80,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Class 12 Marksheet (Top 20th percentile / ≥80%)",
      "Annual Family Income Certificate (≤ ₹4.5 Lakh)",
      "Aadhaar Card linked to Bank Account (NPCI DBT enabled)",
      "Bonafide Student Certificate from Institution",
      "Fee Receipt of Current Academic Year"
    ],
    steps: [
      "Register on the National Scholarship Portal (NSP) with Aadhaar e-KYC.",
      "Complete the OTR (One Time Registration) and select PM-USP CSSS.",
      "Upload marksheet, income certificate, and institute verification form.",
      "Submit and track approval from your Institute Nodal Officer."
    ]
  },
  {
    id: "aicte-pragati",
    name: "AICTE Pragati Scholarship for Girl Students",
    provider: "AICTE, Ministry of Education",
    type: "Central Government",
    category: "Women & Technical",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 50000,
    benefitDisplay: "₹50,000 / year",
    benefitDetails: "Lump-sum ₹50,000 per annum for every year of study (up to 4 years for Degree, 3 years for Diploma) for tuition, books, and equipment.",
    deadline: "2027-01-10",
    deadlineDisplay: "10 Jan 2027",
    description: "Dedicated central scheme empowering female students admitted to AICTE-approved technical diploma or undergraduate degree programmes.",
    criteria: {
      levels: ["diploma", "ug"],
      streams: ["engineering", "vocational"],
      maxIncome: 800000,
      minMarks: 50,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["female"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Class 10 / 12 / ITI Marksheet",
      "Family Income Certificate issued by Tehsildar/Competent Authority (≤ ₹8 Lakh)",
      "AICTE Institution Admission / Bonafide Certificate",
      "Bank Passbook Copy & Aadhaar Card",
      "Parent Declaration (Max 2 girl children per family)"
    ],
    steps: [
      "Verify that your college and programme are AICTE-approved.",
      "Apply online via NSP under AICTE Schemes using OTR ID.",
      "Upload parent declaration and income proof.",
      "Ensure timely institute verification before state/AICTE scrutiny."
    ]
  },
  {
    id: "aicte-saksham",
    name: "AICTE Saksham Scholarship for Differently-Abled",
    provider: "AICTE, Ministry of Education",
    type: "Central Government",
    category: "Disability Welfare",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 50000,
    benefitDisplay: "₹50,000 / year",
    benefitDetails: "₹50,000 per annum towards tuition fees, assistive devices, books, and laptop/software for students with ≥40% disability.",
    deadline: "2027-01-10",
    deadlineDisplay: "10 Jan 2027",
    description: "Encourages and supports specially-abled students to pursue technical education in AICTE-approved degree or diploma institutions.",
    criteria: {
      levels: ["diploma", "ug"],
      streams: ["engineering", "vocational"],
      maxIncome: 800000,
      minMarks: 45,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: true,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "UDID Card / Disability Certificate (≥ 40% benchmark disability)",
      "Annual Family Income Certificate (≤ ₹8 Lakh)",
      "Admission Proof in 1st/2nd Year Lateral Technical Course",
      "Previous Qualifying Exam Marksheet",
      "Aadhaar-seeded Bank Account Details"
    ],
    steps: [
      "Obtain a valid UDID card or Chief Medical Officer disability certificate.",
      "Register on NSP and select AICTE Saksham Scholarship.",
      "Upload required documents and submit for institutional verification."
    ]
  },
  {
    id: "post-matric-sc",
    name: "Post-Matric Scholarship for SC Students (Central)",
    provider: "Ministry of Social Justice & Empowerment",
    type: "Central Government",
    category: "Social Welfare",
    portalName: "NSP / State DBT Portal",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 45000,
    benefitDisplay: "Full Tuition + ₹3,000–₹13,500/yr",
    benefitDetails: "100% non-refundable compulsory tuition & exam fee reimbursement plus academic allowance (higher rate for hostellers).",
    deadline: "2027-02-20",
    deadlineDisplay: "20 Feb 2027",
    description: "Flagship social welfare scheme enabling Scheduled Caste students to complete post-matriculation and higher education without financial barriers.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg", "phd"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 40,
      categories: ["sc"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Valid SC Caste Certificate",
      "Family Income Certificate (≤ ₹2.5 Lakh)",
      "Previous Year Marksheet & Current Fee Receipt",
      "Hostel Certificate (if claiming hosteller allowance)",
      "Aadhaar & Bank Passbook"
    ],
    steps: [
      "Apply on your respective State Scholarship Portal or NSP.",
      "Complete Aadhaar e-KYC and upload caste & income certificates.",
      "Institute forwards verified application for Central + State DBT share."
    ]
  },
  {
    id: "post-matric-st",
    name: "Post-Matric Scholarship for ST Students",
    provider: "Ministry of Tribal Affairs",
    type: "Central Government",
    category: "Social Welfare",
    portalName: "NSP / State Tribal Portal",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 42000,
    benefitDisplay: "Full Fees + Maintenance Allowance",
    benefitDetails: "Covers compulsory institute fees, study tour charges, thesis typing, and monthly maintenance allowance (₹550–₹1,200/month).",
    deadline: "2027-02-28",
    deadlineDisplay: "28 Feb 2027",
    description: "Supports Scheduled Tribe students enrolled in Class 11 through PhD to pursue recognized post-matric courses across India.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg", "phd"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 40,
      categories: ["st"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Scheduled Tribe (ST) Certificate",
      "Income Certificate (≤ ₹2.5 Lakh)",
      "Previous Academic Marksheet",
      "Bonafide & Fee Structure Certificate"
    ],
    steps: [
      "Register on NSP or State Tribal Welfare Portal.",
      "Submit ST caste validity and family income details.",
      "Receive Direct Benefit Transfer directly into student's bank account."
    ]
  },
  {
    id: "pm-yasasvi-obc",
    name: "PM-YASASVI Post-Matric Scholarship (OBC / EBC / DNT)",
    provider: "Ministry of Social Justice & Empowerment",
    type: "Central Government",
    category: "Social Welfare",
    portalName: "NSP / State Scholarship Portal",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 20000,
    benefitDisplay: "₹5,000 – ₹20,000 / year",
    benefitDetails: "Consolidated academic allowance + tuition support up to ₹20,000/yr for professional courses; ₹5,000–₹10,000/yr for Class 11–12 & general UG.",
    deadline: "2027-01-31",
    deadlineDisplay: "31 Jan 2027",
    description: "Provides post-matric financial aid to OBC, Economically Backward Class (EBC), and Denotified Tribe students.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 50,
      categories: ["obc", "ews"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "OBC (Non-Creamy Layer) / EBC Certificate",
      "Income Certificate (≤ ₹2.5 Lakh)",
      "Previous Exam Marksheet",
      "Institute Fee Receipt & Aadhaar"
    ],
    steps: [
      "Log in to NSP or State OBC Welfare Portal.",
      "Select PM-YASASVI Post-Matric scheme and enter academic details.",
      "Complete institute-level verification."
    ]
  },
  {
    id: "nmmss-school",
    name: "National Means-cum-Merit Scholarship (NMMSS)",
    provider: "Ministry of Education, Govt. of India",
    type: "Central Government",
    category: "Merit-cum-Means",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 12000,
    benefitDisplay: "₹12,000 / year (₹1,000/mo)",
    benefitDetails: "₹12,000 per annum from Class 9 to Class 12 to prevent school dropouts among meritorious students from economically weaker sections.",
    deadline: "2026-12-30",
    deadlineDisplay: "30 Dec 2026",
    description: "Awarded to Class 9–12 students studying in Government, Government-aided, and Local Body schools after clearing the state NMMSS exam.",
    criteria: {
      levels: ["class9_10", "class11_12"],
      streams: ["any"],
      maxIncome: 350000,
      minMarks: 55,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "NMMSS State Selection Exam Scorecard",
      "Class 7/8/9/10 Marksheet (≥55%, 50% for SC/ST)",
      "Income Certificate (≤ ₹3.5 Lakh)",
      "Govt/Aided School Bonafide Certificate"
    ],
    steps: [
      "Appear and qualify in the State-level NMMSS screening test in Class 8.",
      "Apply fresh/renewal on NSP during Class 9 through Class 12.",
      "Verify school attendance and minimum promotion marks each year."
    ]
  },
  {
    id: "inspire-she",
    name: "INSPIRE Scholarship for Higher Education (SHE)",
    provider: "Dept. of Science & Technology (DST)",
    type: "Central Government",
    category: "Technical & STEM",
    portalName: "INSPIRE Online Portal",
    portalUrl: "https://online-inspire.gov.in/",
    benefitAmount: 80000,
    benefitDisplay: "₹80,000 / year",
    benefitDetails: "₹60,000 annual cash scholarship + ₹20,000 mentorship/summer research attachment grant per year for up to 5 years (B.Sc./M.Sc.).",
    deadline: "2027-01-20",
    deadlineDisplay: "20 Jan 2027",
    description: "Attracts top 1% Class 12 meritorious youth into pursuing undergraduate and postgraduate degrees in Natural and Basic Sciences.",
    criteria: {
      levels: ["ug", "pg"],
      streams: ["science"],
      maxIncome: 99999999,
      minMarks: 90,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Class 12 Marksheet & Advisory Note (Top 1% Board Cut-off) or JEE/NEET Top 10,000 Rank",
      "Endorsement Certificate from College Principal/Registrar",
      "Class 10 Marksheet (for DOB proof)",
      "SBI Bank Account Details"
    ],
    steps: [
      "Check if your Class 12 score falls within your Board's Top 1% cut-off.",
      "Register on online-inspire.gov.in and upload Endorsement Form.",
      "Submit annual performance reports for yearly continuation."
    ]
  },
  {
    id: "ugc-single-girl-pg",
    name: "UGC PG Indira Gandhi Scholarship for Single Girl Child",
    provider: "University Grants Commission (UGC)",
    type: "Central Government",
    category: "Women & Technical",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 36200,
    benefitDisplay: "₹36,200 / year",
    benefitDetails: "₹3,100 per month for 10 months/year (₹36,200/yr) for a 2-year full-time non-professional Master's degree.",
    deadline: "2027-01-15",
    deadlineDisplay: "15 Jan 2027",
    description: "Compensates direct costs of girl education at postgraduate level for families with a single girl child (no income cap).",
    criteria: {
      levels: ["pg"],
      streams: ["science", "arts", "any"],
      maxIncome: 99999999,
      minMarks: 55,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["female"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: true,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Affidavit on ₹50 Stamp Paper confirming Single Girl Child status (attested by Magistrate)",
      "UG Degree Marksheet & PG 1st Year Admission Proof",
      "Joining Report certified by University Head",
      "Aadhaar & Bank Account"
    ],
    steps: [
      "Prepare notarized Single Girl Child affidavit from parents.",
      "Apply under UGC Schemes on NSP in your first year of PG.",
      "Get online verification from your University/College."
    ]
  },
  {
    id: "minority-mcm",
    name: "Merit-cum-Means Scholarship for Professional Courses (Minorities)",
    provider: "Ministry of Minority Affairs",
    type: "Central Government",
    category: "Minority Welfare",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 30000,
    benefitDisplay: "Up to ₹30,000 / year",
    benefitDetails: "₹20,000/yr course fee reimbursement (full fee for listed premier institutes) + ₹10,000/yr maintenance for hostellers (₹5,000 day scholars).",
    deadline: "2027-01-25",
    deadlineDisplay: "25 Jan 2027",
    description: "Supports students belonging to notified minority communities pursuing technical and professional UG/PG courses.",
    criteria: {
      levels: ["ug", "pg"],
      streams: ["engineering", "medical", "vocational"],
      maxIncome: 250000,
      minMarks: 50,
      categories: ["minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Self-Declaration / Minority Community Certificate",
      "Income Certificate (≤ ₹2.5 Lakh)",
      "Previous Exam Marksheet (≥50%)",
      "Course Fee Receipt & Hostel Proof"
    ],
    steps: [
      "Register on NSP under Ministry of Minority Affairs.",
      "Upload minority self-declaration, income proof, and fee receipt.",
      "Verify through Institute Nodal Officer."
    ]
  },
  {
    id: "begum-hazrat-mahal",
    name: "Begum Hazrat Mahal National Scholarship (Minority Girls)",
    provider: "Maulana Azad Education Foundation",
    type: "Central Government",
    category: "Minority Welfare",
    portalName: "NSP / MAEF Portal",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 6000,
    benefitDisplay: "₹5,000 – ₹6,000 / year",
    benefitDetails: "₹5,000 per annum for Class 9–10 and ₹6,000 per annum for Class 11–12 towards school fees, books, and stationery.",
    deadline: "2026-12-28",
    deadlineDisplay: "28 Dec 2026",
    description: "Encourages meritorious girl students belonging to six notified minority communities to continue secondary & senior secondary schooling.",
    criteria: {
      levels: ["class9_10", "class11_12"],
      streams: ["any"],
      maxIncome: 200000,
      minMarks: 50,
      categories: ["minority"],
      genders: ["female"],
      states: ["all"],
      institutionTypes: ["govt", "private"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Minority Community Declaration",
      "Family Income Certificate (≤ ₹2 Lakh)",
      "Previous Class Marksheet (≥50%)",
      "School Verification Form attested by Principal"
    ],
    steps: [
      "Fill application on NSP/MAEF portal.",
      "Download School Verification Form and obtain Principal signature.",
      "Upload signed form and bank passbook copy."
    ]
  },
  {
    id: "depwd-scholarship",
    name: "Post-Matric Scholarship for Students with Disabilities (DEPwD)",
    provider: "Dept. of Empowerment of Persons with Disabilities",
    type: "Central Government",
    category: "Disability Welfare",
    portalName: "National Scholarship Portal (NSP)",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 28000,
    benefitDisplay: "Tuition + ₹19,200/yr Allowance",
    benefitDetails: "Compulsory tuition fee reimbursement + monthly maintenance (₹1,600/mo hostellers, ₹750/mo day scholars) + disability & book allowance.",
    deadline: "2027-01-31",
    deadlineDisplay: "31 Jan 2027",
    description: "Comprehensive central welfare scholarship covering all post-matric streams (Class 11 through PG/Diploma) for students with ≥40% disability.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 40,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: true,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "UDID Card / Disability Certificate (≥ 40%)",
      "Family Income Certificate (≤ ₹2.5 Lakh)",
      "Tuition Fee Receipt & Previous Marksheet",
      "Aadhaar-linked Bank Account"
    ],
    steps: [
      "Ensure you have an active UDID number from swavlambancard.gov.in.",
      "Apply under DEPwD section on NSP.",
      "Complete institute and state PwD verification."
    ]
  },
  {
    id: "pm-vidyalaxmi-csis",
    name: "PM-Vidyalaxmi / CSIS Education Loan Interest Subsidy",
    provider: "Ministry of Education & Dept. of Financial Services",
    type: "Welfare & Financial Aid",
    category: "Merit-cum-Means",
    portalName: "PM-Vidyalaxmi Portal",
    portalUrl: "https://pmvidyalaxmi.co.in/",
    benefitAmount: 45000,
    benefitDisplay: "100% Interest Subsidy (Moratorium)",
    benefitDetails: "Full interest subsidy during moratorium period (course duration + 1 year) on education loans up to ₹10 Lakh for professional/technical courses.",
    deadline: "2027-03-31",
    deadlineDisplay: "Rolling (31 Mar 2027)",
    description: "Relieves interest burden on collateral-free education loans for students from EWS/low-income families admitted to QHEIs and technical institutions.",
    criteria: {
      levels: ["diploma", "ug", "pg"],
      streams: ["engineering", "medical", "science", "arts", "vocational"],
      maxIncome: 450000,
      minMarks: 50,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Income Certificate issued by State Authorized Officer (≤ ₹4.5 Lakh)",
      "Admission Letter & Fee Schedule from QHEI/Technical Institute",
      "Education Loan Sanction Letter from Scheduled Bank",
      "Aadhaar & PAN Card"
    ],
    steps: [
      "Apply for an education loan via the PM-Vidyalaxmi unified portal.",
      "Submit your valid Family Income Certificate to the lending bank branch.",
      "Bank claims annual interest subsidy directly into your loan account."
    ]
  },
  {
    id: "pmrf-phd",
    name: "Prime Minister's Research Fellowship (PMRF) / National JRF",
    provider: "Ministry of Education, Govt. of India",
    type: "Central Government",
    category: "Technical & STEM",
    portalName: "PMRF Official Portal",
    portalUrl: "https://www.pmrf.in/",
    benefitAmount: 960000,
    benefitDisplay: "₹70,000–₹80,000/mo + ₹2L Grant",
    benefitDetails: "Monthly fellowship of ₹70,000 (Yr 1–2), ₹75,000 (Yr 3), ₹80,000 (Yr 4–5) plus ₹2,00,000/yr research contingency grant.",
    deadline: "2027-02-15",
    deadlineDisplay: "15 Feb 2027",
    description: "Premier doctoral fellowship supporting top-performing researchers pursuing PhD in STEM disciplines at IITs, IISc, NITs, and Central Universities.",
    criteria: {
      levels: ["phd"],
      streams: ["engineering", "science", "medical"],
      maxIncome: 99999999,
      minMarks: 80,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["premier", "govt"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "CGPA ≥ 8.0/10 (or ≥80%) + Valid GATE Score / Premier Institute Admission",
      "Research Proposal & Recommendation Letters",
      "PhD Registration / Joining Certificate"
    ],
    steps: [
      "Secure PhD admission or nomination through a PMRF-granting institution.",
      "Submit research proposal and academic transcripts via institute coordinator.",
      "Clear national discipline-panel interview."
    ]
  },
  {
    id: "bocw-worker-education",
    name: "BOCW & Agricultural Worker Ward Education Welfare Scheme",
    provider: "Ministry of Labour & State Welfare Boards",
    type: "Welfare & Financial Aid",
    category: "Worker & Farmer Welfare",
    portalName: "State Labour / e-Shram Welfare Portal",
    portalUrl: "https://eshram.gov.in/",
    benefitAmount: 25000,
    benefitDisplay: "₹5,000 – ₹25,000 / year",
    benefitDetails: "Annual education assistance: ₹5,000 (Class 9–10), ₹10,000 (Class 11–12/ITI), ₹20,000–₹25,000 (UG/Professional Degree) + cycle/books grant.",
    deadline: "2027-03-15",
    deadlineDisplay: "15 Mar 2027",
    description: "Dedicated welfare benefit for children of registered building/construction workers, unorganized labourers, and small/marginal farmers.",
    criteria: {
      levels: ["class9_10", "class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 300000,
      minMarks: 40,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: true
    },
    documents: [
      "Parent's Active BOCW Labour Card / e-Shram / Farmer Registration ID",
      "Student's School/College Bonafide Certificate",
      "Previous Class Passing Marksheet",
      "Aadhaar & Bank Passbook"
    ],
    steps: [
      "Ensure parent's Labour Board / Farmer Welfare registration is renewed.",
      "Apply online via your State Labour Welfare Board portal.",
      "Attach school/college bonafide and receive funds via DBT."
    ]
  },
  {
    id: "mahadbt-ebc-shahu",
    name: "MahaDBT Rajarshi Shahu Maharaj Shikshan Shulkh Shishyavrutti (EBC)",
    provider: "Govt. of Maharashtra (Directorate of Higher & Tech Edu)",
    type: "State Government",
    category: "State Welfare",
    portalName: "MahaDBT Portal",
    portalUrl: "https://mahadbt.maharashtra.gov.in/",
    benefitAmount: 50000,
    benefitDisplay: "50% Tuition + 50% Exam Fee",
    benefitDetails: "Reimburses 50% of CAP-round tuition fees and 50% of exam fees for General/EWS/SEBC students admitted through centralized admission.",
    deadline: "2027-03-31",
    deadlineDisplay: "31 Mar 2027",
    description: "Maharashtra state flagship fee reimbursement scheme for economically backward students enrolled in professional and non-professional higher education.",
    criteria: {
      levels: ["diploma", "ug", "pg"],
      streams: ["engineering", "medical", "science", "arts", "vocational"],
      maxIncome: 800000,
      minMarks: 50,
      categories: ["general", "ews", "obc"],
      genders: ["any"],
      states: ["Maharashtra"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "Maharashtra Domicile Certificate",
      "Income Certificate issued by Tahsildar (≤ ₹8 Lakh)",
      "CAP Allotment Letter & Current Fee Receipt",
      "Aadhaar linked to Bank (NPCI Mapped)"
    ],
    steps: [
      "Create profile on MahaDBT using Aadhaar authentication.",
      "Select Directorate of Technical/Higher Education EBC scheme.",
      "Upload CAP allotment and income proof; redeem voucher at college."
    ]
  },
  {
    id: "mahadbt-panjabrao-hostel",
    name: "Dr. Panjabrao Deshmukh Vasatigruh Nirvah Bhatta (Hostel Allowance)",
    provider: "Govt. of Maharashtra",
    type: "State Government",
    category: "Hostel & Living Support",
    portalName: "MahaDBT Portal",
    portalUrl: "https://mahadbt.maharashtra.gov.in/",
    benefitAmount: 30000,
    benefitDisplay: "₹20,000 – ₹30,000 / year",
    benefitDetails: "Provides ₹30,000/yr in Mumbai/Pune/Nagpur/Aurangabad (₹20,000/yr elsewhere) towards hostel & mess expenses for registered hostellers.",
    deadline: "2027-03-31",
    deadlineDisplay: "31 Mar 2027",
    description: "Hostel subsistence allowance for Maharashtra domiciled students living away from home to pursue professional/technical courses.",
    criteria: {
      levels: ["diploma", "ug", "pg"],
      streams: ["engineering", "medical", "vocational"],
      maxIncome: 800000,
      minMarks: 50,
      categories: ["general", "ews", "obc"],
      genders: ["any"],
      states: ["Maharashtra"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: true,
      requireWorkerParent: false
    },
    documents: [
      "Registered Hostel Certificate / Rent Agreement",
      "Maharashtra Domicile & Income Certificate (≤ ₹8 Lakh)",
      "CAP Admission Allotment Letter"
    ],
    steps: [
      "Apply alongside EBC scholarship on MahaDBT portal.",
      "Upload official hostel rector certificate or registered PG agreement.",
      "Receive living allowance directly in two instalments."
    ]
  },
  {
    id: "karnataka-vidyasiri",
    name: "Karnataka Vidyasiri (Food & Accommodation Assistance)",
    provider: "Dept. of Backward Classes Welfare, Govt. of Karnataka",
    type: "State Government",
    category: "Hostel & Living Support",
    portalName: "Karnataka State Scholarship Portal (SSP)",
    portalUrl: "https://ssp.postmatric.karnataka.gov.in/",
    benefitAmount: 15000,
    benefitDisplay: "₹15,000 / year (₹1,500/mo)",
    benefitDetails: "₹1,500 per month for 10 academic months towards food and accommodation for students who did not get government hostel seats.",
    deadline: "2027-02-28",
    deadlineDisplay: "28 Feb 2027",
    description: "Supports rural & hosteller students in Karnataka pursuing post-matric education outside their hometowns.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 50,
      categories: ["obc", "sc", "st", "minority", "ews"],
      genders: ["any"],
      states: ["Karnataka"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: true,
      requireWorkerParent: false
    },
    documents: [
      "Karnataka Caste & Income Certificate (RD Number)",
      "SATS / University Registration Number",
      "Hostel / Distance Certificate (>5 km from hometown)"
    ],
    steps: [
      "Create SSP account using Kutumba/Aadhaar ID.",
      "Link RD number of Caste/Income certificate and select Vidyasiri.",
      "Complete college e-attestation."
    ]
  },
  {
    id: "tn-pudhumai-penn",
    name: "Pudhumai Penn (Higher Education Assurance Scheme)",
    provider: "Govt. of Tamil Nadu",
    type: "State Government",
    category: "Women & Technical",
    portalName: "Tamil Nadu Higher Education Portal",
    portalUrl: "https://www.pudhumaipenn.tn.gov.in/",
    benefitAmount: 12000,
    benefitDisplay: "₹12,000 / year (₹1,000/mo)",
    benefitDetails: "Monthly financial assistance of ₹1,000 directly deposited into the student's bank account throughout the entire UG/Diploma/ITI duration.",
    deadline: "2027-02-15",
    deadlineDisplay: "15 Feb 2027",
    description: "Empowering girl students in Tamil Nadu who studied in Government schools (Class 6–12) to pursue higher education without financial pressure.",
    criteria: {
      levels: ["diploma", "ug"],
      streams: ["any"],
      maxIncome: 99999999,
      minMarks: 35,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["female"],
      states: ["Tamil Nadu"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "EMIS Number (Class 6–12 Govt/Govt-Aided School proof)",
      "College Bonafide Certificate",
      "Aadhaar Card & Bank Account Passbook"
    ],
    steps: [
      "Contact your college Nodal Officer with your school EMIS ID.",
      "Verify Class 6–12 government school record on the portal.",
      "Receive ₹1,000 monthly DBT."
    ]
  },
  {
    id: "wb-svmcm",
    name: "Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)",
    provider: "Govt. of West Bengal",
    type: "State Government",
    category: "Merit-cum-Means",
    portalName: "SVMCM Portal (WB)",
    portalUrl: "https://svmcm.wbhed.gov.in/",
    benefitAmount: 60000,
    benefitDisplay: "₹12,000 – ₹60,000 / year",
    benefitDetails: "₹1,000/mo (Class 11–12 & Arts/Commerce UG), ₹1,500/mo (Science UG), ₹2,500/mo (PG), and ₹5,000/mo (Engineering/Medical).",
    deadline: "2027-02-10",
    deadlineDisplay: "10 Feb 2027",
    description: "Assisting meritorious students domiciled in West Bengal from economically modest families to pursue higher studies.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 250000,
      minMarks: 60,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["West Bengal"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "West Bengal Domicile Certificate",
      "Family Income Certificate (≤ ₹2.5 Lakh)",
      "Previous Board/University Marksheet (≥60%)",
      "Admission Receipt & Bank Passbook"
    ],
    steps: [
      "Register on svmcm.wbhed.gov.in with Banglar Shiksha/Academic ID.",
      "Upload marksheets, income certificate, and admission receipt.",
      "Submit to Head of Institution for verification."
    ]
  },
  {
    id: "up-post-matric",
    name: "UP Post-Matric Scholarship & Fee Reimbursement Scheme",
    provider: "Social Welfare Dept., Govt. of Uttar Pradesh",
    type: "State Government",
    category: "State Welfare",
    portalName: "UP Scholarship & Fee Reimbursement Portal",
    portalUrl: "https://scholarship.up.gov.in/",
    benefitAmount: 35000,
    benefitDisplay: "Fee Reimbursement + Maintenance",
    benefitDetails: "Reimbursement of non-refundable institutional tuition fees + monthly maintenance stipend directly into Aadhaar-seeded account.",
    deadline: "2027-01-10",
    deadlineDisplay: "10 Jan 2027",
    description: "Comprehensive state welfare scholarship covering General, OBC, SC, ST, and Minority students domiciled in Uttar Pradesh.",
    criteria: {
      levels: ["class11_12", "diploma", "ug", "pg"],
      streams: ["any"],
      maxIncome: 200000,
      minMarks: 45,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["Uttar Pradesh"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: false,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "UP Domicile / Residence Certificate",
      "Online Tehsil Income Certificate (≤ ₹2L Gen/OBC, ≤ ₹2.5L SC/ST)",
      "Caste Certificate (if applicable)",
      "Fee Receipt & DigiLocker Aadhaar Verification"
    ],
    steps: [
      "Register on scholarship.up.gov.in by selecting your social category.",
      "Complete DigiLocker & NPCI bank seeding checks.",
      "Submit hard copy with enclosures to your college office."
    ]
  },
  {
    id: "first-gen-graduate-grant",
    name: "First-Generation Graduate Tuition & Book Support Grant",
    provider: "State & Higher Education Welfare Consortium",
    type: "Welfare & Financial Aid",
    category: "Social Welfare",
    portalName: "State Higher Education Portal",
    portalUrl: "https://scholarships.gov.in/",
    benefitAmount: 25000,
    benefitDisplay: "Up to ₹25,000 / year Waiver",
    benefitDetails: "Annual tuition fee concession up to ₹25,000 plus one-time ₹3,000 book & digital device grant for first-in-family college entrants.",
    deadline: "2027-02-20",
    deadlineDisplay: "20 Feb 2027",
    description: "Encourages upward educational mobility by supporting students whose parents/siblings have never completed a university degree.",
    criteria: {
      levels: ["diploma", "ug"],
      streams: ["any"],
      maxIncome: 500000,
      minMarks: 50,
      categories: ["general", "obc", "sc", "st", "ews", "minority"],
      genders: ["any"],
      states: ["all"],
      institutionTypes: ["govt", "private", "premier"],
      requirePwd: false,
      requireSingleGirl: false,
      requireFirstGen: true,
      requireHosteller: false,
      requireWorkerParent: false
    },
    documents: [
      "First-Generation Graduate Certificate from Revenue Officer/Tehsildar",
      "Family Ration Card / Affidavit of Parent Education",
      "Income Certificate (≤ ₹5 Lakh)",
      "UG Admission Letter"
    ],
    steps: [
      "Obtain First Graduate Certificate via your local e-Seva / Tehsil portal.",
      "Submit certificate at college scholarship desk during admission.",
      "Fee concession is adjusted directly or transferred via DBT."
    ]
  }
];
