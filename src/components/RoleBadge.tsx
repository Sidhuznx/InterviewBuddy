import React from 'react';

interface RoleBadgeProps {
  role: 'Admin' | 'User' | 'Moderator';
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role }) => {
  const roleStyles = {
    Admin: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    User: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Moderator: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${roleStyles[role]}`}
    >
      {role}
    </span>
  );
};
