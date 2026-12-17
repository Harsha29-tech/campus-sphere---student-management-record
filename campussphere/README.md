# CampusSphere – Student Record Management System

## Folder Structure
- `frontend/` — HTML5, CSS3, and Vanilla JavaScript dashboard UI
- `backend/` — Pure Java OOP models (`Person`, `Student`, `AdminUser`), JDBC DAOs, static validation utilities, and `CampusSphereServer`
- `database/` — MySQL schema & sample college student records (`schema.sql`)

## Local Setup & Run Instructions
1. **Create MySQL Database**
   ```bash
   mysql -u root -p < database/schema.sql
   ```
2. **Download MySQL Connector/J**
   Place `mysql-connector-j-8.3.0.jar` inside `backend/lib/`.
3. **Set Database Credentials (optional if root/root)**
   ```bash
   export DB_URL="jdbc:mysql://localhost:3306/campussphere?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
   export DB_USER="root"
   export DB_PASSWORD="your_mysql_password"
   ```
4. **Compile & Run Java Backend**
   ```bash
   mkdir -p backend/out
   javac -d backend/out -cp "backend/lib/*" $(find backend/src -name "*.java")
   java -cp "backend/out:backend/lib/*" com.campussphere.server.CampusSphereServer
   ```
5. **Open CampusSphere**
   Visit `http://localhost:8080` (default admin login: `registrar` / `admin123`).
