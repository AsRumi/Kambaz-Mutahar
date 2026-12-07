"use client";

import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import PeopleTable from "../../courses/[cid]/people/Table";
import * as client from "../client";
import type { User } from "../AccountContext";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };

  useEffect(() => {
    client.findAllUsers().then(setUsers);
  }, []);

  const filterUsersByRole = async (role: string) => {
    setRole(role);
    if (role) {
      setUsers(await client.findUsersByRole(role));
    } else {
      fetchUsers();
    }
  };

  const filterUsersByName = async (name: string) => {
    setName(name);
    if (name) {
      setUsers(await client.findUsersByPartialName(name));
    } else {
      fetchUsers();
    }
  };

  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  return (
    <div id="wd-account-users">
      <button
        onClick={createUser}
        type="button"
        className="wd-add-people float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white"
      >
        <FaPlus className="me-2 inline" />
        Users
      </button>
      <h3>Users</h3>
      <input
        onChange={(e) => filterUsersByName(e.target.value)}
        value={name}
        placeholder="Search people"
        className="wd-filter-by-name me-2 w-1/4 rounded border px-2 py-1"
      />
      <select
        value={role}
        onChange={(e) => filterUsersByRole(e.target.value)}
        className="wd-select-role w-1/4 rounded border px-2 py-1"
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <PeopleTable users={users} fetchUsers={fetchUsers} />
    </div>
  );
}
