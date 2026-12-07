"use client";

import { useState } from "react";
import * as client from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");

  const readStatus = async () => {
    const data = await client.fetchStatus();
    setStatus(JSON.stringify(data));
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <button type="button" onClick={readStatus} className="rounded border px-3 py-1">
        Read connection status
      </button>
      <pre>{status}</pre>
      <hr />
    </div>
  );
}
