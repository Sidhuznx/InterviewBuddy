import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navbar } from './components/NavBar';
import { Dashboard } from './Pages/Dashboard';
import { UserForm } from './Pages/UserForm';
import { ProfileView } from './Pages/ProfileView';
// Make sure the path and export are correct; for example:
import type { UserProfile } from './lib/supabase';
// If the file does not exist, create './lib/supabase.ts' and export UserProfile from it.

function App() {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [viewingUser, setViewingUser] = useState<UserProfile | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleAddUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditUser = (user: UserProfile) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleViewUser = (user: UserProfile) => {
    setViewingUser(user);
  };

  const handleFormSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  const handleCloseView = () => {
    setViewingUser(null);
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main>
          <Dashboard
            key={refreshTrigger}
            onAddUser={handleAddUser}
            onEditUser={handleEditUser}
            onViewUser={handleViewUser}
          />
        </main>

        <UserForm
          isOpen={showForm}
          onClose={handleCloseForm}
          user={editingUser}
          onSuccess={handleFormSuccess}
        />

        <ProfileView
          isOpen={!!viewingUser}
          onClose={handleCloseView}
          user={viewingUser}
        />
      </div>
    </ThemeProvider>
  );
}

export default App;
