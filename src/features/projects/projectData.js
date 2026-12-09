import rawProjects from '../../data/projects.json';

// Newest year mentioned in a project's date, e.g. "2021 - 2022" -> 2022.
export const projectYear = (project) => {
    const years = String(project.fields.date ?? '').match(/\d{4}/g);
    return years ? Math.max(...years.map(Number)) : 0;
};

// All projects, newest first.
const projects = [...rawProjects].sort((a, b) => projectYear(b) - projectYear(a));

export default projects;
