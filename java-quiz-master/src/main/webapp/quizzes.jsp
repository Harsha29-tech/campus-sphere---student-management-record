<%@ include file="/includes/header.jsp" %>

<h1>Browse Quizzes</h1>
<div style="display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0 24px;">
    <a href="${pageContext.request.contextPath}/quizzes?category=all" class="${selectedCategory eq 'all' ? 'btn-primary' : 'btn-secondary'}">All Subjects</a>
    <c:forEach var="cat" items="${categories}">
        <a href="${pageContext.request.contextPath}/quizzes?category=${cat.slug}" class="${selectedCategory eq cat.slug ? 'btn-primary' : 'btn-secondary'}">${cat.name}</a>
    </c:forEach>
</div>

<div class="grid-3">
    <c:forEach var="quiz" items="${quizzes}">
        <div class="card">
            <div class="meta-line">${quiz.categoryName} &middot; ${quiz.difficulty} &middot; ${quiz.questionCount} questions &middot; ${quiz.durationMinutes} min</div>
            <h3 style="margin: 8px 0;">${quiz.title}</h3>
            <p style="color: var(--muted); font-size: 0.9rem;">${quiz.description}</p>
            <a href="${pageContext.request.contextPath}/take-quiz?id=${quiz.id}" class="btn-primary">Start Quiz</a>
        </div>
    </c:forEach>
</div>

<%@ include file="/includes/footer.jsp" %>
