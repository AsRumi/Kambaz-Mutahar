import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h3>Mohammed Mutahar - CS5610 Section 09</h3>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
      <a
        href="https://github.com/AsRumi/Kambaz-Mutahar"
        id="wd-github"
        target="_blank"
        rel="noreferrer"
      >
        GitHub repository
      </a>
      <br />
      <a
        href="https://github.com/AsRumi/webdev-server"
        id="wd-server-github"
        target="_blank"
        rel="noreferrer"
        className="text-blue-700 underline"
      >
        Server GitHub repository
      </a>
      <br />
      <a
        href={process.env.NEXT_PUBLIC_HTTP_SERVER}
        id="wd-server-url"
        target="_blank"
        rel="noreferrer"
        className="text-blue-700 underline"
      >
        Deployed server (Render)
      </a>
    </div>
  );
}
