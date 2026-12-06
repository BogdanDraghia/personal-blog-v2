import projectsRawData from '@content/projects/data.json';
import ProjectsPage from '~/components/modules/Projects/ProjectsPage';

export interface TagData {
  name: string;
  color: string;
}

interface ProjectLink {
  label: string;
  url: string;
  target?: '_blank' | '_self';
}

export interface ProjectData {
  title: string;
  thumbnail: string;
  content: string;
  tags: string[];
  links: ProjectLink[];
}

export interface ProjectsCollection {
  tags: TagData[];
  projects: ProjectData[];
}

const data = projectsRawData as ProjectsCollection;

const Projects = () => <ProjectsPage projects={data.projects} tags={data.tags} />;
export default Projects;
