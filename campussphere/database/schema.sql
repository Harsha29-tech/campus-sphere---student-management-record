-- CampusSphere MySQL Database Schema & Sample Records
CREATE DATABASE IF NOT EXISTS campussphere CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE campussphere;

CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(60) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(60) NOT NULL DEFAULT 'Registrar Admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usn VARCHAR(20) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    department VARCHAR(80) NOT NULL,
    year_semester VARCHAR(40) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(300) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Seed Default Admin (password: admin123)
INSERT INTO admins (username, full_name, email, password_hash, role) VALUES
('registrar', 'Dr. Kavita Menon', 'registrar@campussphere.edu', '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', 'Chief Registrar');

-- Seed College Student Records
INSERT INTO students (usn, full_name, department, year_semester, email, phone, address) VALUES
('1CS23CS001', 'Aarav Deshmukh', 'Computer Science & Engineering', '3rd Year / 5th Sem', 'aarav.deshmukh@campussphere.edu', '9845011201', '42 Indiranagar 2nd Stage, Bengaluru'),
('1CS23CS014', 'Neha Kulkarni', 'Computer Science & Engineering', '3rd Year / 5th Sem', 'neha.kulkarni@campussphere.edu', '9845011202', '18 Jayanagar 4th Block, Bengaluru'),
('1CS22IS008', 'Rohan Verma', 'Information Science & Engineering', '4th Year / 7th Sem', 'rohan.verma@campussphere.edu', '9845011203', '77 Koramangala 6th Block, Bengaluru'),
('1CS24AI019', 'Ishita Nair', 'Artificial Intelligence & Data Science', '2nd Year / 3rd Sem', 'ishita.nair@campussphere.edu', '9845011204', '104 Malleswaram 8th Cross, Bengaluru'),
('1CS23EC027', 'Siddharth Rao', 'Electronics & Communication', '3rd Year / 6th Sem', 'siddharth.rao@campussphere.edu', '9845011205', '25 Basavanagudi Bull Temple Rd, Bengaluru'),
('1CS25CS033', 'Tanvi Joshi', 'Computer Science & Engineering', '1st Year / 1st Sem', 'tanvi.joshi@campussphere.edu', '9845011206', '91 HSR Layout Sector 2, Bengaluru'),
('1CS22ME011', 'Vikramaditya Hegde', 'Mechanical Engineering', '4th Year / 8th Sem', 'vikram.hegde@campussphere.edu', '9845011207', '14 Sadashivanagar Main Rd, Bengaluru'),
('1CS24IS022', 'Anjali Iyer', 'Information Science & Engineering', '2nd Year / 4th Sem', 'anjali.iyer@campussphere.edu', '9845011208', '63 Whitefield ITPL Main Rd, Bengaluru'),
('1CS23AI005', 'Kabir Malhotra', 'Artificial Intelligence & Data Science', '3rd Year / 5th Sem', 'kabir.malhotra@campussphere.edu', '9845011209', '30 JP Nagar 3rd Phase, Bengaluru'),
('1CS24CV016', 'Meera Bhat', 'Civil Engineering', '2nd Year / 3rd Sem', 'meera.bhat@campussphere.edu', '9845011210', '55 Rajajinagar 1st Block, Bengaluru');
