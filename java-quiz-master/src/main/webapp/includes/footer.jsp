<%@ page contentType="text/html;charset=UTF-8" language="java" %>
</main>
<footer class="site-footer">
    <div class="container footer-row">
        <p>&copy; 2026 Quiz Master. Built with Java Servlets, JSP, JDBC &amp; MySQL.</p>
        <div class="footer-links">
            <a href="${pageContext.request.contextPath}/quizzes">All Quizzes</a>
            <a href="${pageContext.request.contextPath}/leaderboard">Leaderboard</a>
            <a href="${pageContext.request.contextPath}/profile">Account</a>
        </div>
    </div>
</footer>
<script src="${pageContext.request.contextPath}/assets/js/app.js"></script>
</body>
</html>
