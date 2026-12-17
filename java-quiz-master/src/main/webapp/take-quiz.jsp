<%@ include file="/includes/header.jsp" %>

<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
    <div>
        <div class="meta-line">${quiz.categoryName} &middot; ${quiz.difficulty}</div>
        <h1 style="margin: 4px 0;">${quiz.title}</h1>
    </div>
    <div class="card" style="padding: 12px 20px;">
        <span class="meta-line">Time Remaining: </span>
        <strong id="quiz-timer" class="mono" data-duration="${quiz.durationSeconds}">05:00</strong>
    </div>
</div>

<form id="quiz-form" method="post" action="${pageContext.request.contextPath}/submit-quiz">
    <input type="hidden" name="quizId" value="${quiz.id}" />
    <input type="hidden" id="timeTakenSeconds" name="timeTakenSeconds" value="0" />

    <c:forEach var="q" items="${questions}" varStatus="status">
        <div class="card" style="margin-bottom: 20px;">
            <div class="meta-line">Question ${status.index + 1} of ${questions.size()}</div>
            <h3 style="margin: 8px 0 14px;">${q.prompt}</h3>
            <c:if test="${not empty q.codeSnippet}">
                <pre class="mono" style="background: #F1F5F9; padding: 12px; border-radius: 8px; overflow-x: auto;">${q.codeSnippet}</pre>
            </c:if>
            <label class="option-item"><input type="radio" name="q_${q.id}" value="A" /> <span>A. ${q.optionA}</span></label>
            <label class="option-item"><input type="radio" name="q_${q.id}" value="B" /> <span>B. ${q.optionB}</span></label>
            <label class="option-item"><input type="radio" name="q_${q.id}" value="C" /> <span>C. ${q.optionC}</span></label>
            <label class="option-item"><input type="radio" name="q_${q.id}" value="D" /> <span>D. ${q.optionD}</span></label>
        </div>
    </c:forEach>

    <button type="submit" class="btn-primary">Submit Quiz Answers</button>
</form>

<%@ include file="/includes/footer.jsp" %>
