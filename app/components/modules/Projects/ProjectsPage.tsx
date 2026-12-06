import type { ProjectData, TagData } from '~/routes/project';
import ProjectList from './ProjectList';

interface ProjectsPageProps {
  projects: ProjectData[];
  tags: TagData[];
}

/** Projects page body. The route loads the data; this only renders it. */
const ProjectsPage = ({ projects, tags }: ProjectsPageProps) => (
  <div className="content">
    <h1>Projects</h1>
    <ProjectList projects={projects} tags={tags} />
  </div>
);

export default ProjectsPage;
