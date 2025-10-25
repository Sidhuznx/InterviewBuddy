import React from 'react';
import { Edit2, Trash2, Eye } from 'lucide-react';
import { UserProfile } from '../lib/supabase';
import { RoleBadge } from './RoleBadge';

interface UserCardProps {
  user: UserProfile;
  index: number;
  onEdit: (user: UserProfile) => void;
  onDelete: (user: UserProfile) => void;
  onView: (user: UserProfile) => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  index,
  onEdit,
  onDelete,
  onView,
}) => {
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <tr className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white font-medium">
        {index + 1}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-semibold text-sm">
              {getInitials(user.name)}
            </div>
          )}
          <div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {user.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {user.contact_number || 'No phone'}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">
        {user.email}
      </td>
      <td className="px-6 py-4">
        <RoleBadge role={user.role} />
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onView(user)}
            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
            title="View Profile"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={() => onEdit(user)}
            className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30 rounded-lg transition-colors"
            title="Edit User"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={() => onDelete(user)}
            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            title="Delete User"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </td>
    </tr>
  );
};
