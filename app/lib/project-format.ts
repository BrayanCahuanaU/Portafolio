export function stackLabel(project: { category: string; technologies: string[] }) {
  return (
    project.technologies
      .filter((tech) => tech.toLowerCase() !== project.category.toLowerCase())
      .slice(0, 3)
      .join(" · ") || "GitHub"
  );
}
