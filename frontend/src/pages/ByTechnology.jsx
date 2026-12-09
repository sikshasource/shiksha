import { projectsByTechnology as projects } from "../content/projectsByTechnology.js";
import ProjectCatalog, { CatalogFilter } from "../components/ProjectCatalog";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ByTechnology() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [technology, setTechnology] = useState("");
  const [projectType, setProjectType] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);



  const filteredProjects = projects.filter(
    (project) =>
      (!technology || project.technology === technology) &&
      (!projectType || project.type === projectType)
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
💻 Stack: ${project.technology}
📂 Type: ${project.type}

Please share details.
`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <ProjectCatalog
      title="Projects by technology"
      description="Filter project listings by stack or application type, then enquire about the support available for your preferred tools."
      projects={filteredProjects}
      getMetadata={(project) => [project.technology, project.type]}
      onClear={() => { setTechnology(""); setProjectType(""); }}
      onBuy={handleBuyProject}
    >
      <CatalogFilter label="Technology" value={technology} onChange={setTechnology}>
        <option value="">All Technologies</option>
        <option value="MERN">MERN Stack</option>
        <option value="Python">Python</option>
        <option value="Java">Java</option>
        <option value="Node.js">Node.js</option>
      </CatalogFilter>
      <CatalogFilter label="Project type" value={projectType} onChange={setProjectType}>
        <option value="">All Project Types</option>
        <option value="Web Application">Web Application</option>
        <option value="Mobile Application">Mobile Application</option>
        <option value="Desktop Application">Desktop Application</option>
        <option value="Cloud Application">Cloud Application</option>
        <option value="AI/ML">AI / Machine Learning</option>
      </CatalogFilter>
    </ProjectCatalog>
  );
}
