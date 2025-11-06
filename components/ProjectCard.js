export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
      {project.excerpt && (
        <div
          className="text-gray-600 mb-4"
          dangerouslySetInnerHTML={{ __html: project.excerpt }}
        />
      )}
      <div className="text-sm text-gray-500">
        <p><strong>Клиент:</strong> {project.projectDetails?.clientName}</p>
        <p><strong>Год:</strong> {project.projectDetails?.projectYear}</p>
      </div>
      {project.projectDetails?.projectUrl && (
        <a
          href={project.projectDetails.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-blue-600 hover:underline"
        >
          Смотреть проект →
        </a>
      )}
    </div>
  );
}