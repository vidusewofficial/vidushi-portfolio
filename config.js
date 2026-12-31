// PORTFOLIO CONTENT
// This is the only file you need to edit to update the website.
//
// Tips
// - Keep text inside "quotes" and put a comma after each item.
// - Anything left as "" or [ ] stays hidden on the website, including its
//   menu link. Fill it in and it appears.
// - Save this file, then refresh the website to see the change.

window.PORTFOLIO = {

  // ---------------------------------------------------------------
  // PROFILE
  // ---------------------------------------------------------------
  profile: {
    name: "Vidushi Sewmika",
    photo: "assets/img/profile.jpg",
    // Typed one after another on the home screen, after "I'm". Do not use commas.
    typed: ["an aspiring Data Scientist", "a Data Science undergraduate", "passionate about Machine Learning", "a Python developer"],
    email: "vidusewofficial@gmail.com",
    phone: "",
    location: "Colombo, Sri Lanka",
    social: {
      linkedin: "https://www.linkedin.com/in/vidushi-sewmika-6a9350255",
      github: "https://github.com/vidusewofficial",
      kaggle: "",
      twitter: "",
      facebook: "",
      instagram: ""
    }
  },

  // ---------------------------------------------------------------
  // ABOUT
  // ---------------------------------------------------------------
  about: {
    heading: "Data Science undergraduate and aspiring Data Scientist",
    intro: "I'm an undergraduate at SLIIT studying for a BSc (Hons) in Information Technology, specialising in Data Science. I'm passionate about coding, machine learning and Artificial Intelligence.",
    text: [
      "I'm building my skills in programming, data analysis and AI through my studies, online courses and hands-on projects, from Python scripts to data analysis with libraries like pandas.",
      "My goal is to grow into a skilled machine learning engineer and contribute to AI solutions that solve real-world problems. I'm a quick learner, highly motivated, and always looking for opportunities to collaborate and grow."
    ],
    facts: [
      { label: "Degree", value: "BSc (Hons) in IT, specialising in Data Science (in progress)" },
      { label: "University", value: "SLIIT" },
      { label: "Location", value: "Colombo, Sri Lanka" },
      { label: "Email", value: "vidusewofficial@gmail.com" },
      { label: "Birthday", value: "" },
      { label: "Website", value: "" },
      { label: "Open to", value: "" }   // for example "Internships"
    ]
  },

  // ---------------------------------------------------------------
  // STATS (hidden while empty). Use real numbers only. Example:
  //   { icon: "bi-journal-richtext", number: 3, label: "Projects on GitHub" },
  // Icon names: https://icons.getbootstrap.com
  // ---------------------------------------------------------------
  stats: [
  ],

  // ---------------------------------------------------------------
  // SKILLS
  // Write a skill as "Python". To show a progress bar instead, write
  //   { name: "Python", level: 60 }
  // "next" is for things you plan to learn.
  // ---------------------------------------------------------------
  skills: [
    { category: "Programming Languages", items: ["Python", "Java", "JavaScript", "SQL"], next: [] },
    { category: "Data Analysis", items: ["pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter Notebook", "Excel"], next: [] },
    { category: "Databases", items: ["MySQL"], next: [] },
    { category: "Web Development", items: ["React", "Spring Boot", "REST APIs", "HTML", "CSS"], next: [] },
    { category: "Tools", items: ["Git", "GitHub", "Postman", "Maven", "Vite", "Anaconda"], next: [] }
  ],

  // ---------------------------------------------------------------
  // RESUME: EDUCATION (newest first)
  // ---------------------------------------------------------------
  education: [
    {
      title: "BSc (Hons) in Information Technology, specialising in Data Science",
      period: "March 2025 - Present",
      place: "SLIIT, Faculty of Computing",
      text: "",                                      // for example "Year 2, Semester 1"
      points: ["Built WebTourGuide, a tour guide platform, as part of a university group project."]
    },
    {
      title: "G.C.E. Advanced Level",
      period: "January 2020 - February 2023",
      place: "Mo/Malwattawala National College",
      text: "",
      points: []
    },
    {
      title: "G.C.E. Ordinary Level",
      period: "January 2018 - December 2019",
      place: "Mo/Malwattawala National College",
      text: "",
      points: []
    }
  ],

  // ---------------------------------------------------------------
  // RESUME: EXPERIENCE (hidden while empty, newest first). Example:
  //   {
  //     title: "Data Science Intern",
  //     period: "June 2027 - August 2027",
  //     place: "Company, City",
  //     text: "",
  //     points: ["What you did", "What you achieved"]
  //   },
  // ---------------------------------------------------------------
  experience: [
    {
      title: "Assistant",
      period: "May 2024 - November 2024",
      place: "People's Bank Sri Lanka, Wellawaya",
      text: "",
      points: []
    }
  ],

  // ---------------------------------------------------------------
  // CV / RESUME FILE
  // 1. Save your CV in the "cv" folder as Vidushi-Sewmika-CV.pdf
  // 2. Change "available" from false to true.
  // ---------------------------------------------------------------
  cv: {
    available: false,
    file: "cv/Vidushi-Sewmika-CV.pdf"
  },

  // ---------------------------------------------------------------
  // PROJECTS
  // "id" is used in the web address: small letters and dashes only.
  // "category" creates the filter buttons.
  // Images: save them in assets/img/portfolio. The first is the cover,
  // and all of them appear on the project's details page.
  // ---------------------------------------------------------------
  projects: [
    {
      id: "restaurant-sales-analysis",
      title: "Restaurant Sales Analysis",
      category: "Data Science",
      type: "Data cleaning, sales analysis and dashboard",
      date: "",
      summary: "An analysis of two years of synthetic restaurant sales, from messy raw data to a tested cleaning pipeline and an interactive Streamlit dashboard.",
      description: [
        "An end-to-end data analysis project on a synthetic dataset that I generated and documented: 27,370 orders from three restaurant branches over 24 months, with realistic errors added on purpose. A Python pipeline removes 572 duplicates and repairs names, dates, prices, quantities and missing values. Because the correct values are known, tests can compare the cleaned data with the originals.",
        "In this dataset, revenue grew 14.2% from 2025 to 2026, reaching $285,414, while gross margin slipped from 62.8% to 62.0%. Pizza is the top category with 39.7% of revenue, 6PM-9PM brings in 39% of revenue, and Saturday is the busiest day. Discounts worth $6,216 showed no clear increase in order size.",
        "The Streamlit dashboard shows sales trends, menu items, branches, payment methods and busy times. Filters for date, branch, category and customer type update the Plotly charts, the written insights and the recommendations, and the filtered data can be downloaded. The project includes a Jupyter notebook and automated pytest tests. Its limits are documented: the findings describe synthetic data, not a real restaurant, and gross profit deducts ingredient cost only."
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "Data Cleaning", "pytest"],
      code: "https://github.com/vidusewofficial/restaurant-sales-analysis",
      demo: "https://restaurant-sales-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/restaurant-sales-1.jpg", alt: "Restaurant Sales Analytics dashboard with revenue, orders, items sold, order value, daily revenue and gross profit cards, a monthly sales trend and the top selling menu items" },
        { file: "assets/img/portfolio/restaurant-sales-2.jpg", alt: "Detailed analysis page with a weekly revenue and gross profit chart for 2026" },
        { file: "assets/img/portfolio/restaurant-sales-3.jpg", alt: "Insights page with key findings, recommendations and a note that the data is synthetic" }
      ]
    },
    {
      id: "customer-purchase-analysis",
      title: "Customer Purchase Analysis",
      category: "Data Science",
      type: "Customer segmentation, retention analysis and dashboard",
      date: "",
      summary: "A study of who buys, how often and who comes back, with RFM segments, cohort retention and an eight-page Streamlit dashboard.",
      description: [
        "A customer-focused analysis of the UCI Online Retail dataset: 541,909 rows from a UK online gift shop (December 2010 to December 2011). It uses the same public data as my E-Commerce Sales Analysis, but asks a different question: which customers are valuable, and how many come back? Cancelled units, including partial returns, are subtracted from the purchase they reverse, so revenue is net.",
        "The cleaned data holds £9.76M of net revenue from 19,639 orders and 4,324 known customers. RFM (recency, frequency, monetary) scoring groups them into six segments: Champions are 18% of customers and bring in 63% of customer revenue. 65% of customers ordered more than once, and half of repeat purchases come within 28 days. In an average month, 39% of that month's customers buy again the next month.",
        "The Streamlit dashboard has eight pages, including segmentation, retention and geography. Filters for date, country, product and customer segment update the Plotly charts, the written insights and the recommendations. The project includes five Jupyter notebooks and 68 pytest tests. Its limits are documented: one year of data cannot confirm a yearly season, and the findings are patterns, not proof of cause."
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "RFM Analysis", "Cohort Analysis", "pytest"],
      code: "https://github.com/vidusewofficial/customer-purchase-analysis",
      demo: "https://customer-purchase-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/customer-purchase-1.jpg", alt: "Customer Purchase Analysis overview with revenue, orders, customers and average order value cards, monthly revenue and orders, and the top 10 best-selling products" },
        { file: "assets/img/portfolio/customer-purchase-2.jpg", alt: "Customer segmentation page with customers by RFM segment, each segment's share of customers and revenue, and purchasing behaviour by segment" },
        { file: "assets/img/portfolio/customer-purchase-3.jpg", alt: "Customer retention page with repeat purchase rate cards and a monthly cohort retention heatmap" }
      ]
    },
    {
      id: "ecommerce-sales-analysis",
      title: "E-Commerce Sales Analysis",
      category: "Data Science",
      type: "Data analysis, customer segmentation and dashboard",
      date: "",
      summary: "An analysis of 541,909 online retail transactions with RFM customer segmentation and a six-page Streamlit dashboard.",
      description: [
        "An end-to-end data analysis project on the UCI Online Retail dataset: 541,909 transaction rows from a UK-based online store (December 2010 to December 2011). A Python pipeline downloads, checks and cleans the data. It also matches cancellations to their original sales, so an order that was later cancelled does not count as revenue.",
        "The cleaned data holds £9.82M of revenue from 19,648 orders. The analysis found that the UK brings in 84.7% of revenue, November 2011 was the strongest month, and the top 10% of known customers generate 60% of known-customer revenue. RFM (recency, frequency, monetary) scoring groups customers into five segments and highlights 551 At Risk customers who have spent £801.9K.",
        "The Streamlit dashboard has six pages: executive overview, sales, products, customers, geography and business insights. Date, country and product filters, plus a customer segment filter, update the figures and Plotly charts, and the filtered data can be downloaded. The project includes 26 pytest tests, and its limits are documented: the data covers about one year and has no costs, so it describes revenue, not profit."
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "RFM Analysis", "pytest"],
      code: "https://github.com/vidusewofficial/-ecommerce-sales-analysis",
      demo: "https://ecommerce-sales-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/ecommerce-sales-1.jpg", alt: "E-Commerce Sales Analysis overview with revenue, orders, customers and average order value cards, a monthly revenue trend and the top 10 products" },
        { file: "assets/img/portfolio/ecommerce-sales-2.jpg", alt: "Customer analysis page with repeat customer cards, customers by RFM segment and each segment's share of customers and revenue" },
        { file: "assets/img/portfolio/ecommerce-sales-3.jpg", alt: "Geographic analysis page with market cards and a world map of revenue by country" }
      ]
    },
    {
      id: "youtube-channel-analysis",
      title: "YouTube Channel Analysis",
      category: "Data Science",
      type: "Analytics platform, machine learning and dashboard",
      date: "",
      summary: "A ten-page Streamlit analytics app that analyses any public YouTube channel through the YouTube Data API v3 or an uploaded CSV.",
      description: [
        "A YouTube channel analytics platform built with Python and Streamlit. It fetches a channel's public statistics and its videos (titles, descriptions, publish dates, durations, views, likes and comments) through the YouTube Data API v3, or reads an uploaded CSV that is validated against a documented schema, including YouTube Studio exports. The API key is kept in Streamlit Secrets and never stored in the code.",
        "Ten dashboard pages cover channel overview, video performance, engagement, subscribers, publishing patterns, content types, view trends, video and channel comparison, machine learning insights, and downloadable HTML, Markdown and CSV reports. The analysis uses engagement rates, Shorts detection, Spearman correlations, Mann-Whitney U and Kruskal-Wallis tests. Public statistics are kept separate from private YouTube Analytics metrics, and subscriber history is built only from real snapshots, never invented.",
        "K-Means clusters videos by performance, and Linear Regression, a Decision Tree and a Random Forest are compared against a baseline using only information known before publication, to avoid data leakage. The app reports honestly that these models explain only a small share of the variation in views. The dark-theme Plotly dashboard is checked by 122 pytest tests, and the screenshots use a clearly labelled synthetic demo channel."
      ],
      tags: ["Python", "pandas", "NumPy", "YouTube Data API", "scikit-learn", "SciPy", "Plotly", "Streamlit", "pytest"],
      code: "https://github.com/vidusewofficial/youtube-channel-analysis",
      demo: "https://youtube-channel-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/youtube-channel-1.jpg", alt: "YouTube Channel Analytics overview with views, subscribers, videos and engagement rate cards, a monthly performance chart, content distribution and the top video" },
        { file: "assets/img/portfolio/youtube-channel-2.jpg", alt: "Engagement analysis page with engagement rate cards, engagement rate by publish month and a reach versus engagement scatter plot" },
        { file: "assets/img/portfolio/youtube-channel-3.jpg", alt: "Machine learning page with K-Means video clusters on a PCA projection and an elbow and silhouette chart for choosing k" }
      ]
    },
    {
      id: "spotify-music-analytics",
      title: "Spotify Music Analytics",
      category: "Data Science",
      type: "Analysis, machine learning and dashboard",
      date: "",
      summary: "An end-to-end analysis of 28,352 tracks with SQL, a popularity classifier and an eight-page Streamlit dashboard.",
      description: [
        "An end-to-end data science project on the public TidyTuesday Spotify Songs dataset (28,352 tracks by 10,692 artists across six genres and 24 sub-genres, collected in January 2020). A single command downloads, validates and cleans the data, exports CSVs and builds a normalised SQLite database with 10 parameterised analytical queries.",
        "Pop has the highest mean popularity (45.9) and EDM the lowest (34.1). Releases peak in 2019, energy and loudness are strongly correlated (r = 0.68), and no single audio feature predicts popularity well: every Spearman correlation is below 0.2 in absolute value.",
        "A random forest classifies whether a track is popular, with leakage controls: an artist-grouped train/test split and a threshold computed on the training set only. It reaches a ROC-AUC of 0.748 against a 0.5 baseline. The dark-theme Streamlit and Plotly dashboard has eight pages, global filters and a what-if predictor, and 49 pytest tests run in CI with GitHub Actions."
      ],
      tags: ["Python", "pandas", "NumPy", "SQL", "SQLite", "scikit-learn", "Plotly", "Streamlit"],
      code: "https://github.com/vidusewofficial/spotify-music-analytics-",
      demo: "https://spotify-music-analytics-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/spotify-music-1.jpg", alt: "Spotify Music Analytics overview with track, artist and album totals, releases over time, top artists, genre distribution and song characteristics" },
        { file: "assets/img/portfolio/spotify-music-2.jpg", alt: "Genre analytics page with tracks per genre, share of tracks, mean popularity by genre and popularity spread" },
        { file: "assets/img/portfolio/spotify-music-3.jpg", alt: "Machine learning page with model metrics, a model comparison table, confusion matrix and ROC curves" }
      ]
    },
    {
      id: "netflix-content-analysis",
      title: "Netflix Content Analysis",
      category: "Data Science",
      type: "Exploratory analysis and dashboard",
      date: "",
      summary: "An analysis of 8,806 Netflix movies and TV shows with a seven-section Streamlit dashboard.",
      description: [
        "An end-to-end data science project on the public Kaggle Netflix titles dataset (8,806 movies and TV shows, added from 2008 to September 2021). It looks at what the catalogue contains, where the content comes from, how it is rated and how it grew.",
        "The catalogue is 69.6% movies and 30.4% TV shows. Additions peaked at 2,015 titles in 2019. The United States appears on 46.3% of titles with a known country, followed by India and the UK. South Korea and Japan lean towards TV, while India is almost all film. TV-MA and TV-14 cover 61% of titles, and 67% of TV shows have a single season.",
        "A tested Python pipeline cleans the data and builds 22 new features. Four Jupyter notebooks answer 23 analytical questions with 33 charts, using chi-square, Kruskal-Wallis, Mann-Whitney U and Spearman tests reported with effect sizes. The Netflix-styled Streamlit and Plotly dashboard has seven sections, including a world map, global filters, title search and CSV download."
      ],
      tags: ["Python", "pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn", "Plotly", "Streamlit"],
      code: "https://github.com/vidusewofficial/netflix-content-analysis",
      demo: "https://netflix-content-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/netflix-content-1.jpg", alt: "Netflix Content Insights overview with title totals, movie and TV split, yearly additions, top countries, genres and ratings" },
        { file: "assets/img/portfolio/netflix-content-2.jpg", alt: "Geographical insights page with a world map of titles per country, top producing countries and a country comparison" },
        { file: "assets/img/portfolio/netflix-content-3.jpg", alt: "Genre analysis page with the most popular genres, a genre treemap and movie versus TV genre comparison" }
      ]
    },
    {
      id: "supermarket-sales-analysis",
      title: "Supermarket Sales Analysis",
      category: "Data Science",
      type: "Business intelligence and dashboard",
      date: "",
      summary: "An analysis of 1,000 supermarket transactions with a six-page Streamlit dashboard.",
      description: [
        "An end-to-end data analysis and business intelligence project on 1,000 real supermarket transactions from three branches in Myanmar (January to March 2019, Kaggle Supermarket Sales dataset), with an interactive dashboard and business recommendations.",
        "Total revenue was $322,967. Branch C (Naypyitaw) earned the most, Food and beverages was the top product line, Saturday was the busiest day and 19:00 the peak hour, and members brought in 50.8% of revenue. Because the dataset has no cost data, the analysis focuses on revenue rather than profit.",
        "The data was cleaned and explored in Python and Jupyter with pandas, NumPy, Matplotlib and Seaborn. The dashboard, built with Streamlit and Plotly, has six pages with filters and CSV and Markdown downloads, and the project is checked by 84 pytest tests."
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "pytest"],
      code: "https://github.com/vidusewofficial/supermarket-sales-analysis",
      demo: "https://supermarket-sales-analysis-vidusew.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/supermarket-sales-1.jpg", alt: "Supermarket Sales dashboard with revenue totals, weekly sales, sales by product category, branch and payment method" },
        { file: "assets/img/portfolio/supermarket-sales-2.jpg", alt: "Sales trends page with revenue per week, revenue by weekday and hour, and a weekday by hour heatmap" },
        { file: "assets/img/portfolio/supermarket-sales-3.jpg", alt: "Products page with revenue and items sold by product line, a product line by branch heatmap and average ratings" }
      ]
    },
    {
      id: "student-performance-analysis",
      title: "Student Performance Analysis",
      category: "Data Science",
      type: "Data analysis and dashboard",
      date: "",
      summary: "An analysis of 1,044 student records with an interactive Streamlit dashboard.",
      description: [
        "An analysis of 1,044 real student records from the UCI Student Performance dataset, with an interactive dashboard that shows which factors are associated with final grades and which records may point to a need for academic support.",
        "78% of records passed. Past failures had the strongest link with lower final grades, and a simple rule using the first two grades, past failures and absences flagged most failures early: of the 150 records at the high support level, 77% did not pass.",
        "The analysis was done in Jupyter notebooks with pandas, NumPy, SciPy, Matplotlib and Seaborn, the dashboard was built with Streamlit and Plotly, and the code is checked with pytest."
      ],
      tags: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn", "SciPy", "Plotly", "Streamlit", "pytest"],
      code: "https://github.com/vidusewofficial/student-performance-analysis",
      demo: "https://vidusew-student-performanc.streamlit.app/",
      images: [
        { file: "assets/img/portfolio/student-performance-1.jpg", alt: "Student Performance Dashboard with grade distribution, pass rate and absences charts" },
        { file: "assets/img/portfolio/student-performance-2.jpg", alt: "Correlation heatmap of student factors and grades" },
        { file: "assets/img/portfolio/student-performance-3.jpg", alt: "Scatter plot of absences against final grades" }
      ]
    },
    {
      id: "webtourguide",
      title: "WebTourGuide",
      category: "Web Development",
      type: "University group project",
      date: "",
      summary: "A platform for managing tourist destinations, tour packages, guides and bookings in Sri Lanka.",
      description: [
        "WebTourGuide is a full-stack web application for managing tourist destinations, tour packages, tour guides and bookings in Sri Lanka. It was built as a university group project.",
        "The backend uses Java and Spring Boot with a MySQL database, and the frontend uses React."
      ],
      tags: ["Java", "Spring Boot", "MySQL", "React", "Vite"],
      code: "https://github.com/vidusewofficial/WebTourGuide",
      demo: "",
      images: [
        { file: "assets/img/portfolio/webtourguide-1.jpg", alt: "Illustration of a travel route through hills" },
        { file: "assets/img/portfolio/webtourguide-2.jpg", alt: "Illustration of an island map with stops" },
        { file: "assets/img/portfolio/webtourguide-3.jpg", alt: "Illustration of a confirmed booking ticket" }
      ]
    },
    {
      id: "numpy-practice",
      title: "NumPy Practice",
      category: "Data Science",
      type: "Learning notebooks",
      date: "",
      summary: "Notebooks and a cheat sheet covering arrays, indexing, masking and operations.",
      description: [
        "A set of Jupyter notebooks and a beginner-friendly cheat sheet for NumPy.",
        "It covers creating arrays, indexing and selection, Boolean masking, mathematical operations and axis logic, with exercises and solutions."
      ],
      tags: ["Python", "NumPy", "Jupyter Notebook"],
      code: "https://github.com/vidusewofficial/NumPy-Practice",
      demo: "",
      images: [
        { file: "assets/img/portfolio/numpy-1.jpg", alt: "Illustration of a number array as 3D blocks" },
        { file: "assets/img/portfolio/numpy-2.jpg", alt: "Illustration of a heatmap" },
        { file: "assets/img/portfolio/numpy-3.jpg", alt: "Illustration of sine and cosine curves" }
      ]
    },
    {
      id: "python-practice",
      title: "Python Practice",
      category: "Data Science",
      type: "Learning notebooks",
      date: "",
      summary: "Notebooks on data types, control flow, functions and crash course exercises.",
      description: [
        "Jupyter notebooks that record my progress with Python as a foundation for Data Science.",
        "They cover data types, conditional statements and loops, functions and methods, lambda expressions, and crash course exercise solutions."
      ],
      tags: ["Python", "Jupyter Notebook", "Anaconda"],
      code: "https://github.com/vidusewofficial/Python-Practice",
      demo: "",
      images: [
        { file: "assets/img/portfolio/python-1.jpg", alt: "Illustration of Python code in an editor window" },
        { file: "assets/img/portfolio/python-2.jpg", alt: "Illustration of a loop" },
        { file: "assets/img/portfolio/python-3.jpg", alt: "Illustration of nested data structures" }
      ]
    }
  ],

  // ---------------------------------------------------------------
  // CERTIFICATIONS (hidden while empty, newest first)
  // Save the images in assets/img/certificates. Example:
  //   {
  //     title: "Name on the certificate",
  //     issuer: "Issuing organization",
  //     date: "December 2026",
  //     image: "assets/img/certificates/my-certificate.jpg",
  //     verify: "https://link-to-verify"
  //   },
  // ---------------------------------------------------------------
  // Add issuer, date, image and verify link when you have them.
  certifications: [
    { title: "GitHub Foundations", issuer: "DataCamp", date: "December 2026", image: "assets/img/certificates/datacamp-github-foundations.jpg", verify: "https://www.datacamp.com/completed/statement-of-accomplishment/track/b6ed560f058113fb68fc05cbe95e69233dc30ad0" },
    { title: "Intermediate GitHub Concepts", issuer: "DataCamp", date: "December 2026", image: "assets/img/certificates/datacamp-intermediate-github-concepts.jpg", verify: "https://www.datacamp.com/completed/statement-of-accomplishment/course/c2f87975a2cf02dfc827aebce0b298cf0d3c5e61" },
    { title: "Introduction to GitHub Concepts", issuer: "DataCamp", date: "December 2026", image: "assets/img/certificates/datacamp-intro-github-concepts.jpg", verify: "https://www.datacamp.com/completed/statement-of-accomplishment/course/fb7fc540a5b8d08f5696967c5644dacc6113c90c" },
    { title: "Intermediate Git", issuer: "DataCamp", date: "December 2026", image: "assets/img/certificates/datacamp-intermediate-git.jpg", verify: "https://www.datacamp.com/completed/statement-of-accomplishment/course/6fa16ad86c1b7c3e5dbc130eac80d6cae87011b5" },
    { title: "Introduction to Git", issuer: "DataCamp", date: "December 2026", image: "assets/img/certificates/datacamp-intro-git.jpg", verify: "https://www.datacamp.com/completed/statement-of-accomplishment/course/829c3198578d7dd260295fc910668ca1b9216137" },
    { title: "Programming for Everybody (Getting Started with Python)", issuer: "University of Michigan, through Coursera", date: "December 2026", image: "assets/img/certificates/coursera-programming-for-everybody.jpg", verify: "https://www.coursera.org/account/accomplishments/verify/OOKCFCAUMNBV" },
    { title: "Grammar Matters (Statement of participation)", issuer: "", date: "", image: "", verify: "" },
    { title: "Data Analysis: Visualisations in Excel", issuer: "", date: "", image: "", verify: "" }
  ],

  // ---------------------------------------------------------------
  // SERVICES (hidden while empty). Example:
  //   {
  //     id: "data-cleaning",
  //     icon: "bi-bar-chart",
  //     title: "Data cleaning",
  //     summary: "One sentence about the service.",
  //     description: ["Longer text for the details page. Leave [ ] for no page."],
  //     points: ["What is included"],
  //     image: ""
  //   },
  // ---------------------------------------------------------------
  services: [
  ],

  // ---------------------------------------------------------------
  // TESTIMONIALS (hidden while empty)
  // Only add real words from real people, with their permission. Example:
  //   { quote: "What they said.", name: "Their name", role: "Their role", photo: "" },
  // ---------------------------------------------------------------
  testimonials: [
  ],

  // ---------------------------------------------------------------
  // CONTACT
  // With formEndpoint empty, the form opens the visitor's email app with the
  // message filled in. To receive messages directly, create a free form at a
  // service such as formspree.io and paste its address here.
  // mapEmbed: the address inside src="..." from Google Maps > Share > Embed.
  // ---------------------------------------------------------------
  contact: {
    text: "Have a project, an opportunity or a question? I'd be glad to hear from you.",
    formEndpoint: "",
    mapEmbed: ""
  }
};
