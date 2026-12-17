<%@ include file="/includes/header.jsp" %>

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
    <div class="card">
        <h1 style="margin-top: 0;">Profile Management</h1>
        <p class="meta-line">Signed in as @${sessionScope.currentUser.username}</p>

        <c:if test="${not empty success}"><div class="alert-success">${success}</div></c:if>

        <form method="post" action="${pageContext.request.contextPath}/profile">
            <div class="form-group">
                <label for="fullName">Full Name</label>
                <input id="fullName" name="fullName" type="text" value="${sessionScope.currentUser.fullName}" required />
            </div>
            <div class="form-group">
                <label for="email">Email Address</label>
                <input id="email" name="email" type="email" value="${sessionScope.currentUser.email}" required />
            </div>
            <div class="form-group">
                <label for="preferredSubject">Preferred Subject</label>
                <select id="preferredSubject" name="preferredSubject">
                    <option value="Java Programming" ${sessionScope.currentUser.preferredSubject eq 'Java Programming' ? 'selected' : ''}>Java Programming</option>
                    <option value="MySQL & JDBC" ${sessionScope.currentUser.preferredSubject eq 'MySQL & JDBC' ? 'selected' : ''}>MySQL &amp; JDBC</option>
                    <option value="Web Development" ${sessionScope.currentUser.preferredSubject eq 'Web Development' ? 'selected' : ''}>Web Development</option>
                    <option value="Data Structures & Algorithms" ${sessionScope.currentUser.preferredSubject eq 'Data Structures & Algorithms' ? 'selected' : ''}>Data Structures &amp; Algorithms</option>
                </select>
            </div>
            <div class="form-group">
                <label for="bio">Bio</label>
                <textarea id="bio" name="bio" rows="3">${sessionScope.currentUser.bio}</textarea>
            </div>
            <div style="display: flex; gap: 12px;">
                <button type="submit" class="btn-primary">Save Changes</button>
                <a href="${pageContext.request.contextPath}/logout" class="btn-secondary">Sign Out</a>
            </div>
        </form>
    </div>

    <div class="card">
        <h2 style="margin-top: 0;">Recent Attempts</h2>
        <c:choose>
            <c:when test="${empty attempts}">
                <p style="color: var(--muted);">No quizzes attempted yet.</p>
            </c:when>
            <c:otherwise>
                <table class="data-table">
                    <thead>
                        <tr><th>Quiz</th><th>Score</th><th>Accuracy</th></tr>
                    </thead>
                    <tbody>
                        <c:forEach var="a" items="${attempts}">
                            <tr>
                                <td>${a.quizTitle}</td>
                                <td class="mono">${a.score}/${a.totalQuestions}</td>
                                <td class="mono">${a.percentage}%</td>
                            </tr>
                        </c:forEach>
                    </tbody>
                </table>
            </c:otherwise>
        </c:choose>
    </div>
</div>

<%@ include file="/includes/footer.jsp" %>
