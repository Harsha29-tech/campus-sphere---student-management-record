<%@ include file="/includes/header.jsp" %>

<section class="card" style="margin-bottom: 28px;">
    <p class="meta-line">Online Computer Science &amp; Aptitude Assessment</p>
    <h1 style="font-size: 2.25rem; margin: 8px 0 12px;">Quiz Master – Test Your Knowledge</h1>
    <p style="color: var(--muted); max-width: 640px; margin-bottom: 20px;">
        Challenge yourself across Java Programming, MySQL &amp; JDBC, Web Development, and Data Structures. Track your progress and climb the leaderboard.
    </p>
    <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <a href="${pageContext.request.contextPath}/quizzes" class="btn-primary">Start Quiz</a>
        <a href="${pageContext.request.contextPath}/leaderboard" class="btn-secondary">View Leaderboard</a>
    </div>
</section>

<section class="grid-4" style="margin-bottom: 36px;">
    <div class="card">
        <div class="meta-line">Total Quizzes</div>
        <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${totalQuizzes}</div>
    </div>
    <div class="card">
        <div class="meta-line">Registered Participants</div>
        <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${totalParticipants}</div>
    </div>
    <div class="card">
        <div class="meta-line">Subject Categories</div>
        <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${categories.size()}</div>
    </div>
    <div class="card">
        <div class="meta-line">Backend Engine</div>
        <div style="font-size: 1.25rem; font-weight: 600;">Java Servlets &amp; MySQL</div>
    </div>
</section>

<section style="margin-bottom: 36px;">
    <h2>Quiz Categories</h2>
    <div class="grid-3">
        <c:forEach var="cat" items="${categories}">
            <div class="card">
                <div class="meta-line">${cat.quizCount} quizzes available</div>
                <h3 style="margin: 6px 0;">${cat.name}</h3>
                <p style="color: var(--muted); font-size: 0.9rem;">${cat.description}</p>
                <a href="${pageContext.request.contextPath}/quizzes?category=${cat.slug}" class="btn-secondary">Explore Subject</a>
            </div>
        </c:forEach>
    </div>
</section>

<section style="margin-bottom: 36px;">
    <h2>Popular Quizzes</h2>
    <div class="grid-3">
        <c:forEach var="quiz" items="${popularQuizzes}">
            <div class="card">
                <div class="meta-line">${quiz.categoryName} &middot; ${quiz.difficulty} &middot; ${quiz.durationMinutes} min</div>
                <h3 style="margin: 6px 0;">${quiz.title}</h3>
                <p style="color: var(--muted); font-size: 0.9rem;">${quiz.description}</p>
                <a href="${pageContext.request.contextPath}/take-quiz?id=${quiz.id}" class="btn-primary">Start Quiz</a>
            </div>
        </c:forEach>
    </div>
</section>

<section>
    <h2>Top Leaderboard Participants</h2>
    <table class="data-table">
        <thead>
            <tr>
                <th>Rank</th>
                <th>Participant</th>
                <th>Quizzes</th>
                <th>Accuracy</th>
                <th>Total Points</th>
            </tr>
        </thead>
        <tbody>
            <c:forEach var="entry" items="${topLeaderboard}">
                <tr>
                    <td class="mono">#${entry.rank}</td>
                    <td><strong>${entry.fullName}</strong> <span class="meta-line">@${entry.username}</span></td>
                    <td class="mono">${entry.quizzesTaken}</td>
                    <td class="mono">${entry.averageAccuracy}%</td>
                    <td class="mono">${entry.totalScore}</td>
                </tr>
            </c:forEach>
        </tbody>
    </table>
</section>

<%@ include file="/includes/footer.jsp" %>
