/*
  # User Profiles Management Database Schema

  ## Overview
  Creates a comprehensive user management system with support for profiles, 
  education, skills, and experience tracking.

  ## Tables Created
  
  ### 1. users_profile
  Stores complete user profile information including:
  - Basic info: name, email, role, contact details
  - Personal info: gender, date of birth, address, domicile
  - Avatar URL for profile pictures
  - Timestamps for creation and updates

  ## Security
  
  1. Row Level Security (RLS)
    - Enabled on all tables
    - Public read access for all users (suitable for user management dashboard)
    - Insert/update/delete operations allowed for all users (can be restricted based on auth)
  
  ## Notes
  - All fields are designed to support the complete user profile management system
  - Role field supports: 'Admin', 'User', 'Moderator'
  - Education and experience stored as JSONB for flexibility
  - Created and updated timestamps automatically managed
*/

-- Create users_profile table
CREATE TABLE IF NOT EXISTS users_profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  role text NOT NULL DEFAULT 'User',
  avatar_url text DEFAULT '',
  contact_number text DEFAULT '',
  address text DEFAULT '',
  gender text DEFAULT '',
  date_of_birth date,
  domicile text DEFAULT '',
  
  -- Education & Skills (stored as JSONB arrays)
  education jsonb DEFAULT '[]'::jsonb,
  skills jsonb DEFAULT '[]'::jsonb,
  projects jsonb DEFAULT '[]'::jsonb,
  
  -- Experience (stored as JSONB array)
  experience jsonb DEFAULT '[]'::jsonb,
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE users_profile ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (suitable for user management dashboard)
-- In production, you would restrict these based on authenticated user roles

CREATE POLICY "Allow public read access"
  ON users_profile
  FOR SELECT
  USING (true);

CREATE POLICY "Allow public insert"
  ON users_profile
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Allow public update"
  ON users_profile
  FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete"
  ON users_profile
  FOR DELETE
  USING (true);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_users_profile_email ON users_profile(email);

-- Create index for role filtering
CREATE INDEX IF NOT EXISTS idx_users_profile_role ON users_profile(role);

-- Create function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_users_profile_updated_at ON users_profile;
CREATE TRIGGER update_users_profile_updated_at
  BEFORE UPDATE ON users_profile
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();