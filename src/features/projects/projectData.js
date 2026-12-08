import rawProjects from '../../data/projects.json';

// Latest year mentioned in the date, e.g. "2025" -> 2025, "2025 - 2026" -> 2026.
const projectYear = (project) => {
    const years = String(project.fields.date ?? '').match(/\d{4}/g);
    return years ? Math.max(...years.map(Number)) : 0;
};

// All projects, newest first. Projects from the same year keep their order in projects.json.
const projects = [...rawProjects].sort((a, b) => projectYear(b) - projectYear(a));

export default projects;
