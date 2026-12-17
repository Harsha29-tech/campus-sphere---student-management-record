document.addEventListener('DOMContentLoaded', () => {
    const timerEl = document.getElementById('quiz-timer');
    const timeInput = document.getElementById('timeTakenSeconds');
    const quizForm = document.getElementById('quiz-form');

    if (timerEl && quizForm && timeInput) {
        const totalSeconds = parseInt(timerEl.dataset.duration || '300', 10);
        let remaining = totalSeconds;

        const formatTime = (sec) => {
            const mins = Math.floor(sec / 60);
            const secs = sec % 60;
            return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
        };

        timerEl.textContent = formatTime(remaining);

        const interval = setInterval(() => {
            remaining -= 1;
            const elapsed = totalSeconds - remaining;
            timeInput.value = String(elapsed);
            timerEl.textContent = formatTime(Math.max(0, remaining));
            if (remaining <= 0) {
                clearInterval(interval);
                quizForm.submit();
            }
        }, 1000);

        quizForm.addEventListener('submit', () => {
            clearInterval(interval);
            timeInput.value = String(totalSeconds - remaining);
        });
    }
});
