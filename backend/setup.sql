-- Create database
CREATE DATABASE IF NOT EXISTS flashcard_db;

-- Use the database
USE flashcard_db;

-- Create flashcards table
CREATE TABLE IF NOT EXISTS flashcards (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample flashcards
INSERT INTO flashcards (question, answer) VALUES
('What is HTML?', 'HyperText Markup Language - the standard language for creating web pages'),
('What is CSS?', 'Cascading Style Sheets - used to style and layout web pages'),
('What is JavaScript?', 'A programming language that makes websites interactive');

-- Show all flashcards
SELECT * FROM flashcards;
