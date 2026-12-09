import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import AboutUs from "../pages/AboutUs";
import AtsResume from "../pages/AtsResume";
import ByDegree from "../pages/ByDegree";
import ByDomain from "../pages/ByDomain";
import ByTechnology from "../pages/ByTechnology";
import CheatSheet from "../pages/CheatSheet";
import Homepage from "../pages/Homepage";
import LearningHub from "../pages/LearningHub";
import { hub } from "../features/learning-hub/catalog";
import PublicPage, { NotFound } from "../pages/PublicPage";
import { getHead, nonIndexablePaths } from "../content/siteRoutes";
import { HeadTags } from "./RouteMetadata";

const legacy = new Map([
  ["/", Homepage], ["/aboutus", AboutUs], ["/by-degree", ByDegree], ["/by-domain", ByDomain],
  ["/by-technology", ByTechnology], ["/cheatsheet", CheatSheet], ["/ats-resume", AtsResume],
]);

export function renderPage(page, origin) {
  const head = renderToStaticMarkup(<HeadTags head={getHead(page, origin)} />);
  if (nonIndexablePaths.includes(page.path)) return { head, body: "" };

  const hubPage = page.path === hub || page.path.startsWith(`${hub}/`);
  const View = page.path === "/404" ? NotFound : hubPage ? LearningHub : legacy.get(page.path) ?? PublicPage;
  return {
    head,
    body: renderToString(
      <StaticRouter location={page.path}><AuthProvider><View /></AuthProvider></StaticRouter>,
    ),
  };
}
