import { Link } from 'react-router-dom';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import './RecentProjects.css';
import projects, { projectYear } from './projectData';
import { liveSiteUrl, projectLinks, projectThemeVars } from './projectUtils';
import DeviceViewer from '../../components/DeviceViewer';
import NewTabIcon from '../../components/NewTabIcon';

// Featured projects from the most recent year that have a live site to preview.
const latestYear = Math.max(0, ...projects.map(projectYear));
export const recentProjects = projects.filter(
    (project) => project.fields.featured && projectYear(project) === latestYear && liveSiteUrl(project),
);

const RecentProject = ({ project }) => {
    const { title, shortDescription, technologies = [], date } = project.fields;
    const highlights = project.fields.fields?.sectionTitle ?? [];
    const siteUrl = liveSiteUrl(project);
    const githubUrl = projectLinks(project).find((l) => /github/i.test(l.label))?.href;
    const headingId = `recent-${project.slug}`;

    return (
        <article className="recent-project row g-4 align-items-start" style={projectThemeVars(project)} aria-labelledby={headingId}>
            <div className="col-12 col-lg-4">
                <div className="panel recent-project-panel">
                    <span className="recent-project-year">{date}</span>
                    <h3 id={headingId} className="recent-project-title">{title}</h3>
                    <p>{shortDescription}</p>
                    {highlights.length > 0 && (
                        <ul className="recent-project-highlights">
                            {highlights.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    )}
                    <ul className="tag-list" aria-label="Technologies">
                        {technologies.slice(0, 5).map((tech) => <li key={tech} className="tag">{tech}</li>)}
                    </ul>
                    <div className="btn-row mt-3">
                        <a href={siteUrl} target="_blank" rel="noopener noreferrer" className="btn-accent">
                            <FaExternalLinkAlt /> Live site
                        </a>
                        {githubUrl && (
                            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-accent">
                                <FaGithub /> GitHub <NewTabIcon />
                            </a>
                        )}
                        <Link to={`/projects/${project.slug}`} className="btn-outline-accent">
                            Project details
                        </Link>
                    </div>
                </div>
            </div>
            <div className="col-12 col-lg-8">
                <DeviceViewer site={siteUrl} title={title} />
            </div>
        </article>
    );
};

const RecentProjects = () => {
    if (recentProjects.length === 0) return null;

    return (
        <section className="section" aria-labelledby="recent-heading">
            <h2 id="recent-heading" className="section-heading">Latest Work</h2>
            <p className="recent-intro">Live previews of my most recent sites. Switch between desktop, tablet and mobile, or scroll around inside them.</p>
            <div className="recent-list">
                {recentProjects.map((project) => <RecentProject key={project.slug} project={project} />)}
            </div>
        </section>
    );
};

export default RecentProjects;
