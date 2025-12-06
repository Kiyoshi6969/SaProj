-- Job Posting Database Schema
-- Run this script in phpMyAdmin or MySQL command line after creating the database

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS jobposting_db;
USE jobposting_db;

-- Create jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  requirements TEXT,
  salary VARCHAR(100),
  employment_type VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data (optional)
INSERT INTO jobs (title, company, location, description, requirements, salary, employment_type) VALUES
('Senior Software Engineer', 'Tech Corp', 'New York, NY', 'We are looking for an experienced software engineer to join our team.', '5+ years experience, Node.js, React', '$120,000 - $150,000', 'Full-time'),
('Frontend Developer', 'Web Solutions Inc', 'San Francisco, CA', 'Join our frontend team to build amazing user experiences.', 'React, JavaScript, CSS', '$90,000 - $110,000', 'Full-time'),
('Backend Developer', 'Data Systems', 'Remote', 'Work on scalable backend systems using modern technologies.', 'Node.js, MySQL, REST APIs', '$100,000 - $130,000', 'Remote');

