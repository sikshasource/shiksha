import { projectsByDegree as projects } from "../content/projectsByDegree.js";
import ProjectCatalog, { CatalogFilter } from "../components/ProjectCatalog";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function ByDegree() {
  const { userToken } = useAuth();
  const navigate = useNavigate();

  const [degree, setDegree] = useState("");
  const [semester, setSemester] = useState("");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);



  const filteredProjects = projects.filter(
    (project) =>
      (!degree || project.degree === degree) &&
      (!semester || project.semester === semester)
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
🎓 ${project.degree}
📅 Semester: ${project.semester}

Please share details.
`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <ProjectCatalog
      title="Projects by degree"
      description="Find catalogue listings by degree and semester. Compare the scope with your department’s requirements."
      projects={filteredProjects}
      getMetadata={(project) => [project.degree, `Semester ${project.semester}`]}
      onClear={() => { setDegree(""); setSemester(""); }}
      onBuy={handleBuyProject}
    >
      <CatalogFilter label="Degree" value={degree} onChange={setDegree}>
        <option value="">All Degrees</option>
        <option value="B.Tech">B.Tech</option>
        <option value="BCA">BCA</option>
        <option value="MCA">MCA</option>
        <option value="MBA">MBA</option>
      </CatalogFilter>
      <CatalogFilter label="Semester" value={semester} onChange={setSemester}>
        <option value="">All Semesters</option>
        {[2,3,4,5,6,7,8].map(sem => (
          <option key={sem} value={String(sem)}>Semester {sem}</option>
        ))}
      </CatalogFilter>
    </ProjectCatalog>
  );
}
