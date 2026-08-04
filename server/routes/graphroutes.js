import express from "express";
import { getUsers,getSkills, getCompanies,getProjects,getGraph} from "../controllers/graphController.js";

const router = express.Router();

router.get("/users", getUsers);
router.get("/skills", getSkills);
router.get("/companies", getCompanies);
router.get("/projects", getProjects);
router.get("/graph", getGraph);
export default router;