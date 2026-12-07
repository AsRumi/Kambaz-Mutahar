"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/AccountContext";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (uid) {
      client.findUserById(uid).then((user) => {
        setUser(user);
        setName(`${user.firstName} ${user.lastName}`);
      });
    }
  }, [uid]);
  if (!uid) return null;

  const saveUser = async () => {
    const [firstName, lastName] = name.split(" ");
    const updatedUser = { ...user, firstName, lastName };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const deleteUser = async (uid: string) => {
    await client.deleteUser(uid);
    onClose();
  };

  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow-lg">
      <button onClick={onClose} type="button" className="wd-close-details absolute end-0 top-0 m-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="mx-auto text-8xl text-neutral-500" />
      </div>
      <hr />
      <div className="text-lg text-red-700">
        {!editing && (
          <FaPencil onClick={() => setEditing(true)} className="wd-edit float-end cursor-pointer text-lg" />
        )}
        {editing && (
          <FaCheck onClick={() => saveUser()} className="wd-save float-end cursor-pointer text-lg" />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name cursor-pointer">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input
            className="wd-edit-name w-3/4 rounded border px-2 py-1"
            defaultValue={`${user.firstName} ${user.lastName}`}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveUser();
            }}
          />
        )}
      </div>
      {editing && (
        <div className="my-2">
          <input
            type="email"
            value={user.email ?? ""}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="wd-edit-email mb-2 w-full rounded border px-2 py-1"
          />
          <select
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
            className="wd-edit-role w-full rounded border px-2 py-1"
          >
            <option value="STUDENT">Students</option>
            <option value="TA">Assistants</option>
            <option value="FACULTY">Faculty</option>
            <option value="ADMIN">Administrators</option>
          </select>
        </div>
      )}
      <b>Roles:</b> <span className="wd-roles">{user.role}</span>
      <br />
      <b>Email:</b> <span className="wd-email">{user.email}</span>
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      <button onClick={() => deleteUser(uid)} type="button" className="wd-delete float-end rounded bg-red-600 px-3 py-1.5 text-white">
        Delete
      </button>
      <button onClick={onClose} type="button" className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1.5">
        Cancel
      </button>
    </div>
  );
}
