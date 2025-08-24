import { useState } from "react";
import { addUser, updateUser } from "../api";

export default function UserForm({ user, onClose, onSaved }) {
  const isEdit = !!user.id;
  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    gender: user.gender || "Male",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateUser(user.id, form);
      } else {
        await addUser({ ...form, deleted: false });
      }
      onSaved();
      onClose();
    } catch (err) {
      alert("Error saving user", err);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">{isEdit ? "Edit User" : "Add User"}</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Name"
            className="border rounded px-2 py-1"
            required
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border rounded px-2 py-1"
            required
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="border rounded px-2 py-1"
          >
            <option>Male</option>
            <option>Female</option>
          </select>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={onClose} className="px-3 py-1 border rounded">
              Cancel
            </button>
            <button type="submit" className="bg-green-500 text-white px-3 py-1 rounded">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
