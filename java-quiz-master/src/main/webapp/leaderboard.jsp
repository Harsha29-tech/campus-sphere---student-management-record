<%@ include file="/includes/header.jsp" %>

<h1>Leaderboard</h1>
<p style="color: var(--muted);">Top participants ranked by cumulative points and accuracy.</p>

<div style="display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0 24px;">
    <a href="${pageContext.request.contextPath}/leaderboard?category=all" class="${selectedCategory eq 'all' ? 'btn-primary' : 'btn-secondary'}">All Subjects</a>
    <c:forEach var="cat" items="${categories}">
        <a href="${pageContext.request.contextPath}/leaderboard?category=${cat.slug}" class="${selectedCategory eq cat.slug ? 'btn-primary' : 'btn-secondary'}">${cat.name}</a>
    </c:forEach>
</div>

<table class="data-table">
    <thead>
        <tr>
            <th>Rank</th>
            <th>Participant</th>
            <th>Quizzes Completed</th>
            <th>Average Accuracy</th>
            <th>Total Points</th>
        </tr>
    </thead>
    <tbody>
        <c:forEach var="entry" items="${leaderboard}">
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

<%@ include file="/includes/footer.jsp" %>
