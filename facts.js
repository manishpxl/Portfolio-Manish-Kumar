const projects=[
['PrepNexa AI','AI · MERN','Practise answering interview questions aloud. PrepNexa uses your résumé to generate questions and gives feedback on your answers.','https://github.com/manishpxl/prepnexa-ai'],
['Pandal Hoppers','Web · Local discovery','Find Durga Puja pandals in West Bengal, check recent crowd reports and plan a route in Google Maps.','https://pandalhoppers.in/'],
['TechRozgaar','MERN · Job portal','Developers can filter openings by skill, location and experience, then track their applications. Recruiters can post jobs, review candidates and update hiring decisions.','https://github.com/manishpxl/Job-Portal-Mern-TechRozgaar'],
['Green Garden','MERN · E-commerce','Browse plants, filter the catalogue and manage a shopping cart in a MERN store built for plant retailers.','https://github.com/manishpxl/green-garden-mern'],
['Inventory Management','JavaFX · MySQL','I built this multi-user desktop app for an RDBMS course. A JavaFX dashboard helps users track inventory, and role-based permissions control access to sales, rentals and accounts.','https://github.com/manishpxl/Inventory-System'],
['E-Learning Tech Sphere','Frontend development · Bootstrap 5','I focused on the frontend, building a responsive course catalogue with HTML5, CSS3, Bootstrap 5 and JavaScript. Learners can browse courses on desktop and mobile.','https://e-learning-tech-sphere.netlify.app/'],
['Dinosaur Game','Web · JavaScript','Jump over obstacles and try to beat your score in this JavaScript browser game.','https://github.com/manishpxl/Dinosaur-Game']]
const destinations=[
 ['https://prepnexa-ai-client.onrender.com/',projects[0][3]],
 [projects[1][3],null],
 [null,projects[2][3]],
 ['https://green-garden-mern.vercel.app/',projects[3][3]],
 [null,projects[4][3]],
 [projects[5][3],'https://github.com/manishpxl/E-Learning-Website'],
 ['https://dinosaur-game-by-manish.netlify.app/',projects[6][3]]
]
const clients=[['Pandal Hoppers','pandalhoppers.in'],['Sweet Bloom Bakery','sweetbloombakery.shop'],['Dreamm Land Realty','www.dreammlandrealty.com'],['KGB Crest Wave','www.kgbcrestwave.com'],['Do Kulhad','']]
const answers=[
[/contact|email|hire|available|reach|salary|notice|connect/,'Manish is available to join immediately. Email him at manish19464@gmail.com to discuss a role, availability or compensation.'],
[/freelanc|client|bakery|realty|crest/, 'Freelance websites include '+clients.filter(c=>c[1]).map(c=>c.join(' — ')).join(', ')+'. Do Kulhad is a dating website for adults, currently in progress.'],
[/experience|apprentice|trainee|intern|training|ltimindtree|celebal|worked/,'Manish was a Graduate Apprentice – MERN Stack Trainee at LTIMindtree in Kalinga, Bhubaneswar (Dec 2025 – Mar 2026). He built REST APIs, integrated React with backend services and implemented JWT authentication. As a remote SQL Intern at Celebal Technologies (May – Jul 2024), he optimised queries, added indexes and helped design relational schemas.'],
[/college|education|degree|cgpa|studied/,'Manish earned a B.Tech in Information Technology at Asansol Engineering College in 2025 (CGPA 8.15/10).'],
[/skills?|stack|languages?|tools|technolog|react|node|sql|backend|frontend/,'Manish’s stack includes Java, JavaScript, TypeScript, C, React.js, HTML5, CSS3, Tailwind CSS, Node.js, Express.js, MongoDB and SQL/MySQL. He also lists REST APIs, JWT authentication, responsive design, data structures and algorithms, RAG and LLMs. His tools include Git, GitHub, VS Code, Eclipse and IntelliJ IDEA.'],
[/project|portfolio|built|best/,'Explore PrepNexa AI for interview practice, TechRozgaar for full-stack hiring workflows and E-Learning Tech Sphere for responsive frontend work. Ask about any project by name.'],
[/github|repo/,'Explore https://github.com/manishpxl'],
[/resume|résumé|cv\b/,'View or download the PDF in Résumé & experience.'],
[/who|about|location|based|where|manish|intro|fit|summary/,'Manish Kumar is an entry-level software engineer based in Kolkata, India. He builds React and Node.js apps, including PrepNexa AI, and develops websites for freelance clients.']]
const highlights={"certificates": [["AWS Essential Training for Developers", "LinkedIn Learning Community", "Jun 2026"], ["Certified Generative AI Architect with Knowledge Graphs", "Udemy", "Apr 2026"], ["HTML, CSS, Java, & JavaScript: Full Stack Programming Course", "Udemy", "Nov 2025"], ["Data Structures and Algorithms Using Java", "Infosys Springboard", "Apr 2024"], ["Programming Using Java – Special Batches", "Infosys Springboard", "Feb 2024"], ["SQL (Intermediate)", "HackerRank", "Aug 2023"]], "skills": {"Languages": ["Java", "JavaScript", "TypeScript", "SQL", "C"], "Frontend": ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap 5", "Responsive design", "Vite", "React Router"], "Backend": ["Node.js", "Express.js", "REST APIs", "JWT authentication", "Socket.IO", "Mongoose"], "Databases": ["MongoDB", "MySQL", "SQL queries", "Database design"], "Cloud & hosting": ["AWS", "Netlify", "Vercel", "Render", "Firebase", "Cloudinary"], "Developer tools": ["Git", "GitHub", "Postman", "VS Code", "Eclipse IDE", "IntelliJ IDEA"], "AI & integrations": ["Large language models (LLMs)", "Retrieval-augmented generation (RAG)", "OpenAI API", "Razorpay", "Firebase Authentication"], "AI tools": ["ChatGPT", "Claude", "Cursor", "GitHub Copilot"], "Core concepts": ["Object-oriented programming", "Database management systems", "Data structures & algorithms", "MVC architecture", "CRUD operations", "Software development life cycle"]}, "achievements": "Manish maintained a 150+ day LeetCode streak and ranked 2,294th among 150,000+ CodeKaze participants. He takes part in hackathons and applies what he learns from courses and certifications to AI and web projects."}
if(typeof module!=='undefined')module.exports={projects,destinations,clients,answers,highlights}
