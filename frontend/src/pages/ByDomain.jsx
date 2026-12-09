import { projectsByDomain as projects } from "../content/projectsByDomain.js";
import ProjectCatalog, { CatalogFilter } from "../components/ProjectCatalog";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ByDomain() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [domain, setDomain] = useState("");
  const [level, setLevel] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);



  const filteredProjects = projects.filter(
    (project) =>
      (!domain || project.domain === domain) &&
      (!level || project.level === level)
  );

  const handleBuyProject = (project) => {
    if (!userToken) {
      navigate("/LogIn");
      return;
    }

    const phoneNumber = "919482384644";
    const message = `
Hello Shiksha Source 👋

I am interested in this project:

📌 ${project.title}
📂 ${project.domain}
📊 Level: ${project.level}

Please share details.
`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <ProjectCatalog
      title="Projects by domain"
      description="Filter the existing catalogue by subject and difficulty. Ask about the scope and guidance available for ideas that interest you."
      projects={filteredProjects}
      getMetadata={(project) => [project.domain, project.level]}
      onClear={() => { setDomain(""); setLevel(""); }}
      onBuy={handleBuyProject}
    >
      <CatalogFilter label="Domain" value={domain} onChange={setDomain}>
        <option value="">All Domains</option>
        <option value="Artificial Intelligence">Artificial Intelligence</option>
        <option value="Web Development">Web Development</option>
        <option value="Cyber Security">Cyber Security</option>
        <option value="Database Systems">Database Systems</option>
      </CatalogFilter>
      <CatalogFilter label="Level" value={level} onChange={setLevel}>
        <option value="">All Levels</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </CatalogFilter>
    </ProjectCatalog>
  );
}
