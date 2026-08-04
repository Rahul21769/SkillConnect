import Navbar from "../components/Navbar";
import Users from "../components/Users";
import Skills from "../components/Skills";
import Companies from "../components/Companies";
import Projects from "../components/Projects";
import Graph from "../components/Graph";
import Stats from "../components/Stats";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto p-6">

        <Stats />

        <Users />

        <Skills />

        <Companies />

        <Projects />

        <Graph />

      </div>
    </>
  );
}

export default Dashboard;