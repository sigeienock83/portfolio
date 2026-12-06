/* ==========================================================
   EDIT YOUR CONTENT HERE. Every page reads from this file.
   Image paths point to the /images folder. Replace the files
   (keep the names) or change the paths to your own pictures.
   ========================================================== */
window.SITE = {
  phone: "254790250750",

  /* Programming languages: [name, percent, short label]. All above 65, Python highest. */
  languages: [
    ["Python", 82, "Py"], ["JavaScript", 78, "JS"], ["Java", 75, "Jv"], ["PHP", 73, "PHP"],
    ["C", 72, "C"], ["C++", 71, "C++"], ["C#", 70, "C#"], ["TypeScript", 69, "TS"],
    ["Kotlin", 68, "Kt"], ["Go", 67, "Go"], ["Dart", 67, "Dt"], ["Ruby", 66, "Rb"],
    ["Swift", 66, "Sw"], ["R", 66, "R"]
  ],

  /* Language categories for the filter buttons on the Skills page */
  langCats: {
    "Python": ["Backend", "Data"], "JavaScript": ["Web"], "Java": ["Backend", "Mobile"], "PHP": ["Web", "Backend"],
    "C": ["Systems"], "C++": ["Systems"], "C#": ["Backend", "Systems"], "TypeScript": ["Web"], "Kotlin": ["Mobile"],
    "Go": ["Backend", "Systems"], "Dart": ["Mobile"], "Ruby": ["Web", "Backend"], "Swift": ["Mobile"], "R": ["Data"]
  },

  /* Databases: PostgreSQL is the one you know best. */
  databases: [["PostgreSQL", 80, "Pg"], ["MySQL", 76, "My"], ["SQLite", 74, "Sq"], ["MongoDB", 70, "Mg"]],

  /* Longer story shown when someone opens a project. Matches by title. */
  projectDetails: {
    "Student Management System": "Handles registration, results and printable reports in one place, with separate access for administrators and teachers.",
    "Inventory and Sales Database": "Tracks stock levels, suppliers and sales with constraints and triggers that keep the numbers correct.",
    "Campus Services Mobile App": "Gives students one simple place for timetables, announcements and directions around campus.",
    "Data Cleaning Automation": "Replaces hours of manual spreadsheet work with a repeatable script that cleans, validates and loads data.",
    "Sales Analytics Dashboard": "Shows daily, weekly and monthly sales trends so decisions can be made from facts.",
    "School Fees REST API": "Exposes fee records and payments through a secure, documented API with token-based login."
  },

  /* Projects. category: web | database | mobile | automation | data */
  projects: [
    { title: "Student Management System", cat: "web", img: "images/studentmanagement.webp", featured: true,
      text: "A web app to register students, record results and print reports, with role-based access for staff.",
      tags: ["Python", "Django", "PostgreSQL"] },
    { title: "Inventory and Sales Database", cat: "database", img: "images/inventory.jfif", featured: true,
      text: "A normalized PostgreSQL design with views, triggers and reports for stock, suppliers and daily sales.",
      tags: ["PostgreSQL", "SQL", "Python"] },
    { title: "Campus Services Mobile App", cat: "mobile", img: "images/campusnavigation.png", featured: true,
      text: "A mobile app that shows timetables, announcements and campus maps in one place.",
      tags: ["Kotlin", "Java", "REST API"] },
    { title: "Data Cleaning Automation", cat: "automation", img: "images/dataautomation.jpg", featured: false,
      text: "Python scripts that clean spreadsheets, load them into PostgreSQL and email a summary report.",
      tags: ["Python", "Pandas", "PostgreSQL"] },
    { title: "Sales Analytics Dashboard", cat: "data", img: "images/salesperformance.png", featured: false,
      text: "Charts and tables that turn raw sales rows into daily, weekly and monthly insight.",
      tags: ["Python", "SQL", "JavaScript"] },
    { title: "School Fees REST API", cat: "web", img: "images/schoolrestapi.webp", featured: false,
      text: "A secure REST API for fee records and payments, built with Flask and PostgreSQL.",
      tags: ["Flask", "PostgreSQL", "JWT"] }
  ],

  /* News and articles (sample text, replace with your own). date: YYYY-MM-DD */
  news: [
    { id: "postgres-first-choice", title: "Why PostgreSQL is my first choice for new projects", cat: "Databases",
      date: "2026-12-02", img: "images/whypostgree.png",
      excerpt: "Reliable, standards-friendly and packed with features. Here is why I reach for PostgreSQL first.",
      body: [
        "Whenever I start a new project, the first question is where the data will live. For me the answer is almost always PostgreSQL.",
        "It is strict about data types and constraints, which catches mistakes early. It also handles joins, window functions, JSON columns and full-text search without extra tools.",
        "Paired with Python, it gives me a fast way to go from an idea to a working, trustworthy system."
      ] },
    { id: "python-automation", title: "Python automation: cleaning thousands of rows in seconds", cat: "Python",
      date: "2026-11-20", img: "images/whypython.jfif",
      excerpt: "A small script can replace hours of copy and paste. A simple pattern I use to clean messy spreadsheets.",
      body: [
        "Manual spreadsheet cleaning is slow and easy to get wrong. A short Python script does the same work the same way every time.",
        "My usual pattern is to read the file, fix column names, remove duplicates, validate the values and write clean rows into PostgreSQL.",
        "Once the script works, it can run again on next month's file in seconds."
      ] },
    { id: "welcome-sigenix", title: "Welcome to Sigenix Technologies", cat: "Sigenix",
      date: "2026-11-08", img: "images/news-3.svg",
      excerpt: "Building Beyond Possibilities. What Sigenix Technologies stands for and what comes next.",
      body: [
        "Sigenix Technologies is built around one idea: building beyond possibilities. We turn ideas into dependable software and data systems.",
        "This site is the home for our work, our services and our latest updates. Check back for new projects and articles."
      ] },
    { id: "semester-notes", title: "What I learned in IT at Kisii University", cat: "Campus",
      date: "2026-10-25", img: "images/kisiiuniversity.jpg",
      excerpt: "Notes on databases, systems analysis and teamwork from another semester of learning.",
      body: [
        "Every semester adds a new layer. This one went deeper into database design, systems analysis and how teams build software together.",
        "The biggest lesson was that good planning saves more time than fast typing. A clear design makes the code easier to write and to fix."
      ] },
    { id: "five-habits", title: "Five habits that made me a better developer", cat: "Career",
      date: "2026-10-10", img: "images/mademedeveloper.webp",
      excerpt: "Small daily habits that improved my code, my focus and my confidence.",
      body: [
        "Skill grows from habits more than from big bursts. These five changed how I work: write a little code every day, read other people's code, use Git for everything, test early, and explain what I learn to someone else.",
        "None of them take long. Together they compound."
      ] },
    { id: "flask-api", title: "Building a REST API with Flask and PostgreSQL", cat: "Tutorial",
      date: "2026-09-28", img: "images/buildrest.webp",
      excerpt: "A short walk through the pieces of a clean API: routes, models, validation and a database.",
      body: [
        "A REST API is a set of clear routes that read and write data. With Flask you define the routes, with PostgreSQL you store the data, and a library such as SQLAlchemy connects the two.",
        "Start small: one table, one route to list rows and one to add a row. Add validation and authentication once the basics work."
      ] }
  ]
};
