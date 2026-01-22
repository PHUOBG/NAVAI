import React, { useState } from 'react';

interface Member {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Member';
}

const initialMembers: Member[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Member' },
];

const Team: React.FC = () => {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Admin' | 'Member'>('Member');

  const addMember = () => {
    if (!name || !email) return;
    setMembers([...members, { id: Date.now(), name, email, role }]);
    setName('');
    setEmail('');
    setRole('Member');
  };

  const removeMember = (id: number) => {
    setMembers(members.filter(m => m.id !== id));
  };

  const changeRole = (id: number, newRole: 'Admin' | 'Member') => {
    setMembers(members.map(m => m.id === id ? { ...m, role: newRole } : m));
  };

  return (
    <div className="max-w-3xl mx-auto py-12 space-y-8">
      <h1 className="text-4xl font-extrabold text-center mb-6">Quản lý nhóm</h1>
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow">
        <h2 className="text-xl font-bold mb-4">Thành viên</h2>
        <table className="w-full mb-4">
          <thead>
            <tr className="text-left">
              <th className="py-2">Tên</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {members.map(m => (
              <tr key={m.id} className="border-t border-slate-100 dark:border-slate-800">
                <td className="py-2">{m.name}</td>
                <td>{m.email}</td>
                <td>
                  <select value={m.role} onChange={e => changeRole(m.id, e.target.value as any)} className="rounded p-1">
                    <option value="Admin">Admin</option>
                    <option value="Member">Member</option>
                  </select>
                </td>
                <td>
                  <button onClick={() => removeMember(m.id)} className="text-red-500 hover:underline">Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex flex-col md:flex-row gap-2 items-end">
          <input
            className="p-2 rounded border flex-1"
            placeholder="Tên thành viên"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <input
            className="p-2 rounded border flex-1"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <select value={role} onChange={e => setRole(e.target.value as any)} className="rounded p-2">
            <option value="Member">Member</option>
            <option value="Admin">Admin</option>
          </select>
          <button onClick={addMember} className="px-4 py-2 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 transition-all">Thêm</button>
        </div>
      </div>
    </div>
  );
};

export default Team;
