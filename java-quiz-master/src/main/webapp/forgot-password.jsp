<%@ include file="/includes/header.jsp" %>

<div class="card" style="max-width: 460px; margin: 24px auto;">
    <h1 style="margin-top: 0;">Reset Password</h1>
    <p style="color: var(--muted);">Enter your registered email address and choose a new password.</p>

    <c:if test="${not empty error}"><div class="alert-error">${error}</div></c:if>

    <form method="post" action="${pageContext.request.contextPath}/forgot-password">
        <div class="form-group">
            <label for="email">Registered Email</label>
            <input id="email" name="email" type="email" value="${verifiedEmail}" required />
        </div>
        <div class="form-group">
            <label for="newPassword">New Password (min 6 characters)</label>
            <input id="newPassword" name="newPassword" type="password" minlength="6" required />
        </div>
        <button type="submit" class="btn-primary" style="width: 100%;">Update Password</button>
    </form>

    <p style="margin-top: 16px; font-size: 0.875rem;">
        <a href="${pageContext.request.contextPath}/login">Back to sign in</a>
    </p>
</div>

<%@ include file="/includes/footer.jsp" %>
