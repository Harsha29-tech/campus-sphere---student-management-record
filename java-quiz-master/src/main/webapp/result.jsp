<%@ include file="/includes/header.jsp" %>

<section class="card" style="margin-bottom: 24px;">
    <div class="meta-line">${quiz.categoryName} &middot; Completed</div>
    <h1 style="margin: 8px 0;">${quiz.title} — Results</h1>
    <div class="grid-3" style="margin-top: 20px;">
        <div>
            <div class="meta-line">Score</div>
            <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${attempt.score} / ${attempt.totalQuestions}</div>
        </div>
        <div>
            <div class="meta-line">Accuracy</div>
            <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${attempt.percentage}%</div>
        </div>
        <div>
            <div class="meta-line">Time Taken</div>
            <div class="mono" style="font-size: 1.75rem; font-weight: 700;">${attempt.timeTakenSeconds}s</div>
        </div>
    </div>
    <div style="margin-top: 20px; display: flex; gap: 12px;">
        <a href="${pageContext.request.contextPath}/quizzes" class="btn-primary">Take Another Quiz</a>
        <a href="${pageContext.request.contextPath}/leaderboard" class="btn-secondary">Leaderboard</a>
    </div>
</section>

<h2>Answer Review</h2>
<c:forEach var="q" items="${questions}" varStatus="status">
    <c:set var="chosen" value="${userAnswers[q.id]}" />
    <div class="card" style="margin-bottom: 16px;">
        <div class="meta-line">Question ${status.index + 1} &middot; Your answer: ${empty chosen ? 'Unanswered' : chosen} &middot; Correct: ${q.correctOption}</div>
        <h3 style="margin: 6px 0;">${q.prompt}</h3>
        <p style="color: var(--muted); margin: 8px 0 0;">${q.explanation}</p>
    </div>
</c:forEach>

<%@ include file="/includes/footer.jsp" %>
