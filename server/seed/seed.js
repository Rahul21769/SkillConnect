import driver from "../config/db.js";

async function seedDatabase() {

    const session = driver.session();

    try {

   const users = [
  {
    name: "Rahul",
    email: "rahul@example.com",
    location: "Mumbai",
    experience: 3,
  },
  {
    name: "Amit",
    email: "amit@example.com",
    location: "Pune",
    experience: 5,
  },
  {
    name: "Neha",
    email: "neha@example.com",
    location: "Bangalore",
    experience: 2,
  },
];

const skills = [
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "JavaScript", category: "Programming" },
  { name: "TypeScript", category: "Programming" },
  { name: "Git", category: "Version Control" },
  { name: "Docker", category: "DevOps" },
  { name: "AWS", category: "Cloud" },
  { name: "Python", category: "Programming" }
];

const companies = [
  {
    name: "Wexa AI",
    location: "Bangalore",
    industry: "Artificial Intelligence",
  },
  {
    name: "Infosys",
    location: "Pune",
    industry: "IT Services",
  },
  {
    name: "TCS",
    location: "Mumbai",
    industry: "IT Services",
  },
  {
    name: "Accenture",
    location: "Hyderabad",
    industry: "Consulting",
  },
  {
    name: "Cognizant",
    location: "Chennai",
    industry: "IT Services",
  },
];

const projects = [
  {
    title: "SkillConnect",
    level: "Intermediate",
  },
  {
    title: "AI Resume Analyzer",
    level: "Advanced",
  },
  {
    title: "Job Portal",
    level: "Intermediate",
  },
  {
    title: "CRM Dashboard",
    level: "Advanced",
  },
  {
    title: "Inventory System",
    level: "Beginner",
  },
  {
    title: "Learning Platform",
    level: "Intermediate",
  },
];

const createUserQuery = `
CREATE (u:User {
    name: $name,
    email: $email,
    location: $location,
    experience: $experience
})
`;

const createSkillQuery = `
CREATE (s:Skill {
    name: $name,
    category: $category
})
`;

const createCompanyQuery = `
CREATE (c:Company {
    name: $name,
    location: $location,
    industry: $industry
})
`;

const createProjectQuery = `
CREATE (p:Project {
    title: $title,
    level: $level
})
`;

for (const user of users) {
  await session.run(createUserQuery, user);
}

for (const skill of skills) {
  await session.run(createSkillQuery, skill);
}

for (const company of companies) {
  await session.run(createCompanyQuery, company);
}

for (const project of projects) {
  await session.run(createProjectQuery, project);
}

const relationships = [
  {
    user: "Rahul",
    skill: "React",
    company: "Wexa AI",
    project: "SkillConnect",
  },
  {
    user: "Amit",
    skill: "Node.js",
    company: "Infosys",
    project: "Job Portal",
  },
  {
    user: "Neha",
    skill: "Python",
    company: "Accenture",
    project: "AI Resume Analyzer",
  },
];

const projectSkills = [
  {
    project: "SkillConnect",
    skill: "React",
  },
  {
    project: "Job Portal",
    skill: "Node.js",
  },
  {
    project: "AI Resume Analyzer",
    skill: "Python",
  },
];

const projectSkillQuery = `
MATCH (p:Project {title:$project})
MATCH (s:Skill {name:$skill})

MERGE (p)-[:USES]->(s)

RETURN p
`;
const relationshipQuery = `
MATCH (u:User {name:$user})
MATCH (s:Skill {name:$skill})
MATCH (c:Company {name:$company})
MATCH (p:Project {title:$project})

MERGE (u)-[:HAS_SKILL]->(s)
MERGE (u)-[:WORKS_AT]->(c)
MERGE (u)-[:WORKED_ON]->(p)

RETURN u
`;

for (const relation of relationships) {
  await session.run(relationshipQuery, relation);
}

for (const item of projectSkills) {
  await session.run(projectSkillQuery, item);
}
    } catch (error) {

        console.error(error);

    }
    finally {

        await session.close();

    }

}

seedDatabase()
.then(() => {
    console.log("🌱 Database seeded successfully");
  driver.close();
  })
  .catch((error) => {
    console.error(error);
    driver.close();
  });