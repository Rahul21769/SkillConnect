import driver from "../config/db.js";

export const getUsers = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (u:User)
      RETURN u
    `);

    const users = result.records.map((record) => record.get("u").properties);

    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch users",
    });
  } finally {
    await session.close();
  }
};

export const getSkills = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (s:Skill)
      RETURN s
    `);

    const skills = result.records.map(
      (record) => record.get("s").properties
    );

    res.status(200).json(skills);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch skills",
    });
  } finally {
    await session.close();
  }
};

export const getCompanies = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (c:Company)
      RETURN c
    `);

    const companies = result.records.map(
      (record) => record.get("c").properties
    );

    res.status(200).json(companies);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch companies",
    });
  } finally {
    await session.close();
  }
};

export const getProjects = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (p:Project)
      RETURN p
    `);

    const projects = result.records.map(
      (record) => record.get("p").properties
    );

    res.status(200).json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch projects",
    });
  } finally {
    await session.close();
  }
};
export const getGraph = async (req, res) => {
  const session = driver.session();

  try {
    const result = await session.run(`
      MATCH (u:User)-[:WORKED_ON]->(p:Project)-[:USES]->(s:Skill)
      RETURN
        u.name AS user,
        p.title AS project,
        s.name AS skill
    `);

    const graph = result.records.map((record) => ({
      user: record.get("user"),
      project: record.get("project"),
      skill: record.get("skill"),
    }));

    res.status(200).json(graph);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch graph data",
    });
  } finally {
    await session.close();
  }
};