export default function ProjectInfo() {
  return (
    <div id="wd-project-info">
      <h1 className="mb-3 text-2xl font-semibold">Kambaz Quizzes Project</h1>
      <h2 className="mb-1 text-lg font-semibold">Project Members</h2>
      <ul className="mb-4 list-disc pl-6">
        <li>Mohammed Mutahar - mutahar.mo@northeastern.edu</li>
        <li>Daoud Sherkawi - sherkawi.d@northeastern.edu</li>
      </ul>
      <h2 className="mb-1 text-lg font-semibold">GitHub Repositories</h2>
      <ul className="list-disc pl-6">
        <li>
          Front end:{" "}
          <a
            href="https://github.com/AsRumi/Kambaz-Mutahar/tree/project-quizzes"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline"
          >
            https://github.com/AsRumi/Kambaz-Mutahar/tree/project-quizzes
          </a>
        </li>
        <li>
          Server:{" "}
          <a
            href="https://github.com/AsRumi/webdev-server/tree/project-quizzes"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline"
          >
            https://github.com/AsRumi/webdev-server/tree/project-quizzes
          </a>
        </li>
      </ul>
    </div>
  );
}
