<%@ include file="/includes/header.jsp" %>

<h1>Previous Quiz Attempts</h1>
<p style="color: var(--muted); margin-bottom: 24px;">Your recorded quiz scores and accuracy across all subjects.</p>

<c:choose>
    <c:when test="${empty attempts}">
        <div class="card">
            <p>You have not completed any quizzes yet.</p>
            <a href="${pageContext.request.contextPath}/quizzes" class="btn-primary">Start Your First Quiz</a>
        </div>
    </c:when>
    <c:otherwise>
        <table class="data-table">
            <thead>
                <tr>
                    <th>Quiz</th>
                    <th>Subject</th>
                    <th>Score</th>
                    <th>Accuracy</th>
                    <th>Time</th>
                    <th>Completed</th>
                </tr>
            </thead>
            <tbody>
                <c:forEach var="a" items="${attempts}">
                    <tr>
                        <td><strong>${a.quizTitle}</strong></td>
                        <td>${a.categoryName}</td>
                        <td class="mono">${a.score} / ${a.totalQuestions}</td>
                        <td class="mono">${a.percentage}%</td>
                        <td class="mono">${a.timeTakenSeconds}s</td>
                        <td class="mono">${a.createdAt}</td>
                    </tr>
                </c:forEach>
            </tbody>
        </table>
    </c:otherwise>
</c:choose>

<%@ include file="/includes/footer.jsp" %>
