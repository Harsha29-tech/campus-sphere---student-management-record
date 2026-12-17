<%@ include file="/includes/header.jsp" %>

<div class="card" style="max-width: 460px; margin: 24px auto;">
    <h1 style="margin-top: 0;">Sign In</h1>
    <p style="color: var(--muted);">Access your quiz attempts, profile, and leaderboard standing.</p>

    <c:if test="${not empty error}"><div class="alert-error">${error}</div></c:if>
    <c:if test="${not empty success}"><div class="alert-success">${success}</div></c:if>

    <form method="post" action="${pageContext.request.contextPath}/login">
        <div class="form-group">
            <label for="identifier">Username or Email</label>
            <input id="identifier" name="identifier" type="text" required />
        </div>
        <div class="form-group">
            <label for="password">Password</label>
            <input id="password" name="password" type="password" required />
        </div>
        <button type="submit" class="btn-primary" style="width: 100%;">Sign In</button>
    </form>

    <div style="display: flex; justify-content: space-between; margin-top: 16px; font-size: 0.875rem;">
        <a href="${pageContext.request.contextPath}/forgot-password">Forgot password?</a>
        <a href="${pageContext.request.contextPath}/register">Create an account</a>
    </div>
</div>

<%@ include file="/includes/footer.jsp" %>
