-- Quiz Master MySQL Database Schema & Seed Data
CREATE DATABASE IF NOT EXISTS quiz_master CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE quiz_master;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    username VARCHAR(60) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    salt VARCHAR(64) NOT NULL,
    bio VARCHAR(300) DEFAULT '',
    preferred_subject VARCHAR(100) DEFAULT 'Java Programming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(60) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS quizzes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description VARCHAR(300) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced') NOT NULL DEFAULT 'Intermediate',
    duration_seconds INT NOT NULL DEFAULT 300,
    is_popular BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT NOT NULL,
    prompt TEXT NOT NULL,
    code_snippet TEXT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option CHAR(1) NOT NULL,
    explanation TEXT NOT NULL,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    quiz_id INT NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    time_taken_seconds INT NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS password_resets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    reset_code VARCHAR(12) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed Categories
INSERT INTO categories (slug, name, description) VALUES
('java-programming', 'Java Programming', 'Object-oriented design, JVM internals, collections, servlets, and JDBC connectivity.'),
('mysql-databases', 'MySQL & JDBC', 'Relational modeling, normalization, SQL joins, indexing, and PreparedStatement queries.'),
('web-development', 'Web Development', 'HTML5 semantics, modern CSS layout, DOM manipulation, and HTTP request lifecycles.'),
('data-structures', 'Data Structures & Algorithms', 'Arrays, linked lists, trees, hash tables, sorting, and Big-O complexity.'),
('computer-networks', 'Computer Networks', 'TCP/IP, HTTP/HTTPS, DNS, routing, and socket communication fundamentals.'),
('aptitude-logic', 'Mathematics & Logic', 'Quantitative reasoning, probability, combinatorics, and discrete mathematics.');

-- Seed Quizzes
INSERT INTO quizzes (category_id, title, description, difficulty, duration_seconds, is_popular) VALUES
(1, 'Core Java & OOP Foundations', 'Test your mastery of classes, constructors, inheritance, encapsulation, and polymorphism.', 'Beginner', 360, TRUE),
(1, 'Java Servlets, JSP & Tomcat Architecture', 'Server-side Java web architecture, HttpSession lifecycle, and SQL parameterization.', 'Intermediate', 360, TRUE),
(1, 'Java Collections, Generics & Streams', 'ArrayList vs LinkedList, HashMap contracts, bounded wildcards, and Stream pipelines.', 'Advanced', 360, FALSE),
(2, 'MySQL Queries & JDBC Connectivity', 'Evaluate joins, aggregate queries, constraints, transactions, and JDBC PreparedStatements.', 'Intermediate', 300, TRUE),
(2, 'Database Normalization, Indexing & ACID', 'Master 3NF schema design, B-Tree indexes, transaction isolation, and JDBC commit control.', 'Advanced', 300, FALSE),
(3, 'Modern HTML, CSS & JavaScript', 'Semantic markup, responsive grids, event bubbling, and Fetch API.', 'Beginner', 240, FALSE),
(3, 'JavaScript Async, DOM & Web Storage', 'Promises, async/await error handling, event delegation, and browser storage persistence.', 'Intermediate', 240, FALSE),
(4, 'Trees, Hashing & Complexity', 'Analyze traversal algorithms, hash collisions, and asymptotic time complexity.', 'Advanced', 360, TRUE),
(4, 'Dynamic Programming & Shortest Paths', 'Memoization vs tabulation, Dijkstra algorithm, cycle detection, and greedy choices.', 'Advanced', 360, FALSE),
(5, 'HTTP, TCP/IP & Web Protocols', 'Packet transport, status codes, TLS handshakes, and session state management.', 'Intermediate', 240, FALSE),
(6, 'Discrete Logic & Quantitative Reasoning', 'Number sequences, set theory, permutations, and deductive logic puzzles.', 'Beginner', 240, FALSE);

-- Seed Sample Questions for Quiz 1 (Core Java & OOP Foundations)
INSERT INTO questions (quiz_id, prompt, code_snippet, option_a, option_b, option_c, option_d, correct_option, explanation) VALUES
(1, 'Which OOP principle hides internal object fields using private access modifiers and exposes controlled getters/setters?', NULL, 'Polymorphism', 'Encapsulation', 'Abstraction', 'Dynamic Binding', 'B', 'Encapsulation bundles data and methods together while restricting direct external access to internal state via private fields and public accessors.'),
(1, 'What is the output when a subclass constructor invokes super() in Java?', NULL, 'It skips parent initialization', 'It calls the matching constructor of the immediate superclass', 'It creates a second independent object on the heap', 'It prevents method overriding', 'B', 'super() delegates initialization to the immediate parent class constructor so inherited fields are properly initialized before the subclass body executes.'),
(1, 'Which keyword prevents a Java class from being subclassed?', NULL, 'static', 'abstract', 'final', 'protected', 'C', 'Declaring a class as final prevents inheritance, ensuring no subclass can extend it.'),
(1, 'What happens when two methods in the same class share a name but have different parameter lists?', NULL, 'Method Overriding', 'Method Overloading', 'Constructor Chaining', 'Interface Segregation', 'B', 'Method overloading is compile-time polymorphism achieved by defining multiple methods with the same name and distinct parameter signatures.'),
(1, 'Which statement about abstract classes in Java is true?', NULL, 'An abstract class can be instantiated directly with new', 'An abstract class cannot have constructors', 'An abstract class can contain both abstract and concrete methods', 'All fields in an abstract class must be private', 'C', 'Abstract classes can define constructors, concrete helper methods, and abstract methods that concrete subclasses must implement.');

-- Seed Sample Questions for Quiz 2 & 3
INSERT INTO questions (quiz_id, prompt, code_snippet, option_a, option_b, option_c, option_d, correct_option, explanation) VALUES
(2, 'Which JDBC interface safely prevents SQL injection by precompiling parameterized SQL statements?', NULL, 'Statement', 'PreparedStatement', 'DriverManager', 'ResultSetMetaData', 'B', 'PreparedStatement binds parameters separately from the SQL command structure, neutralizing SQL injection attacks.'),
(2, 'Which Servlet method handles HTTP form submissions sent with method="post"?', NULL, 'doGet()', 'doPost()', 'init()', 'destroy()', 'B', 'HttpServlet routes POST requests to doPost(HttpServletRequest, HttpServletResponse).'),
(2, 'How does a Java Servlet persist authenticated user state across multiple JSP requests?', NULL, 'ServletConfig', 'HttpSession via request.getSession()', 'PrintWriter buffer', 'DriverManager', 'B', 'HttpSession stores user-specific attributes on the server associated with a session cookie across requests.'),
(3, 'Why must a class override hashCode() whenever it overrides equals() before being stored as a HashMap key?', NULL, 'To allow sorting inside ArrayList', 'Equal objects must return identical hash codes so HashMap locates the same bucket', 'Without hashCode(), the class cannot implement Serializable', 'To prevent NullPointerException', 'B', 'HashMap hashes the key to find its bucket; equal objects must produce identical hash codes.');
