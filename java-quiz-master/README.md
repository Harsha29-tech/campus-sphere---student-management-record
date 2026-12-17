# Quiz Master – Java Servlets, JSP, JDBC & MySQL Project

## Prerequisites
- JDK 17+
- Apache Maven 3.8+
- Apache Tomcat 10.1+
- MySQL 8.0+

## Setup & Deployment
1. Run `sql/quiz_master_schema.sql` in your MySQL server:
   ```bash
   mysql -u root -p < sql/quiz_master_schema.sql
   ```
2. Update MySQL credentials in `src/main/resources/db.properties`.
3. Build the WAR archive:
   ```bash
   mvn clean package
   ```
4. Deploy `target/quiz-master.war` to Apache Tomcat's `webapps/` directory and visit `http://localhost:8080/quiz-master/`.
