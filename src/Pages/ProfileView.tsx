import React, { useState } from 'react';
import { UserProfile } from '../lib/supabase';
import { Modal } from '../components/Modal';
import { Tabs } from '../components/Tabs';
import { RoleBadge } from '../components/RoleBadge';
import {
  User,
  GraduationCap,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Globe,
} from 'lucide-react';

interface ProfileViewProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ isOpen, onClose, user }) => {
  const [activeTab, setActiveTab] = useState('basic');

  if (!user) return null;

  const tabs = [
    { id: 'basic', label: 'Basic Info', icon: <User size={16} /> },
    { id: 'education', label: 'Education & Skills', icon: <GraduationCap size={16} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={16} /> },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Profile" size="xl">
      <div className="space-y-6">
        <div className="flex items-center gap-6 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-white font-bold text-2xl border-4 border-white dark:border-gray-700 shadow-lg">
              {getInitials(user.name)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {user.name}
            </h2>
            <div className="flex items-center gap-3 mb-3">
              <RoleBadge role={user.role} />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Member since {new Date(user.created_at).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Mail size={16} />
              <span>{user.email}</span>
            </div>
          </div>
        </div>

        <Tabs tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === 'basic' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InfoCard icon={<Phone size={18} />} label="Contact Number" value={user.contact_number || 'Not provided'} />
              <InfoCard icon={<Calendar size={18} />} label="Date of Birth" value={user.date_of_birth ? new Date(user.date_of_birth).toLocaleDateString() : 'Not provided'} />
              <InfoCard icon={<User size={18} />} label="Gender" value={user.gender || 'Not provided'} />
              <InfoCard icon={<Globe size={18} />} label="Domicile" value={user.domicile || 'Not provided'} />
            </div>

            <InfoCard
              icon={<MapPin size={18} />}
              label="Address"
              value={user.address || 'Not provided'}
              fullWidth
            />
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Education
              </h3>
              {user.education && user.education.length > 0 ? (
                <div className="space-y-4">
                  {user.education.map((edu, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    >
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {edu.degree} in {edu.course}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                        {edu.institution}
                      </p>
                      <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                        <span>Year: {edu.year}</span>
                        <span>Grade: {edu.grade}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No education records</p>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Skills
              </h3>
              {user.skills && user.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No skills listed</p>
              )}
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Projects
              </h3>
              {user.projects && user.projects.length > 0 ? (
                <div className="space-y-2">
                  {user.projects.map((project, index) => (
                    <div
                      key={index}
                      className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                    >
                      <p className="text-sm text-gray-900 dark:text-white">{project}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">No projects listed</p>
              )}
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Professional Experience
            </h3>
            {user.experience && user.experience.length > 0 ? (
              <div className="space-y-4">
                {user.experience.map((exp, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                          {exp.domain}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {exp.subdomain}
                        </p>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                          {exp.years} experience
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No experience records</p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};

interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  fullWidth?: boolean;
}

const InfoCard: React.FC<InfoCardProps> = ({ icon, label, value, fullWidth }) => {
  return (
    <div
      className={`p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 ${
        fullWidth ? 'col-span-2' : ''
      }`}
    >
      <div className="flex items-center gap-2 mb-2 text-gray-600 dark:text-gray-400">
        {icon}
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className="text-gray-900 dark:text-white font-medium">{value}</p>
    </div>
  );
};
