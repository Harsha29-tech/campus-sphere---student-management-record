<%@ include file="/includes/header.jsp" %>

<div class="card" style="max-width: 480px; margin: 24px auto;">
    <h1 style="margin-top: 0;">Create Account</h1>
    <p style="color: var(--muted);">Register to track scores across subjects and compete on the leaderboard.</p>

    <c:if test="${not empty error}"><div class="alert-error">${error}</div></c:if>

    <form method="post" action="${pageContext.request.contextPath}/register">
        <div class="form-group">
            <label for="fullName">Full Name</label>
            <input id="fullName" name="fullName" type="text" required />
        </div>
        <div class="form-group">
            <label for="email">Email Address</label>
            <input id="email" name="email" type="email" required />
        </div>
        <div class="form-group">
            <label for="username">Username</label>
            <input id="username" name="username" type="text" required />
        </div>
        <div class="form-group">
            <label for="password">Password (min 6 characters)</label>
            <input id="password" name="password" type="password" minlength="6" required />
        </div>
        <button type="submit" class="btn-primary" style="width: 100%;">Register</button>
    </form>

    <p style="margin-top: 16px; font-size: 0.875rem;">
        Already registered? <a href="${pageContext.request.contextPath}/login">Sign in</a>
    </p>
</div>

<%@ include file="/includes/footer.jsp" %>
