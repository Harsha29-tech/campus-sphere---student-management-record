const state = { students: [], currentView: 'dashboard' };

async function loadData() {
    const q = document.getElementById('search-input').value.trim();
    const dept = document.getElementById('dept-filter').value;
    const [studentsRes, statsRes] = await Promise.all([
        fetch(`/api/students?q=${encodeURIComponent(q)}&department=${encodeURIComponent(dept)}`),
        fetch('/api/stats')
    ]);
    state.students = await studentsRes.json();
    const stats = await statsRes.json();
    renderDashboard(stats);
    renderStudentsTable();
}

function renderDashboard(stats) {
    document.getElementById('kpi-total').textContent = stats.totalStudents || 0;
    const depts = Object.entries(stats.departments || {});
    document.getElementById('kpi-depts').textContent = depts.length;
    const maxCount = Math.max(1, ...depts.map(([, c]) => c));
    document.getElementById('dept-bars').innerHTML = depts.map(([name, count]) => `
        <div class="dept-bar-row">
            <span>${name}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${(count / maxCount) * 100}%"></div></div>
            <span class="mono">${count}</span>
        </div>
    `).join('');
    document.getElementById('recent-tbody').innerHTML = state.students.slice(0, 5).map((s) => `
        <tr><td class="mono">${s.usn}</td><td>${s.fullName}</td><td>${s.department}</td><td>${s.yearSemester}</td></tr>
    `).join('');
}

function renderStudentsTable() {
    document.getElementById('students-tbody').innerHTML = state.students.map((s) => `
        <tr>
            <td class="mono">${s.usn}</td>
            <td><strong>${s.fullName}</strong></td>
            <td>${s.department}</td>
            <td>${s.yearSemester}</td>
            <td>${s.email}</td>
            <td class="mono">${s.phone}</td>
            <td>
                <button class="btn-outline" onclick="editStudent(${s.id})">Edit</button>
                <button class="btn-outline" onclick="deleteStudent(${s.id}, '${s.fullName}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

function showToast(msg, isError = false) {
    const box = document.getElementById('toast-box');
    box.textContent = msg;
    box.className = `toast ${isError ? 'error' : ''}`;
    setTimeout(() => box.classList.add('hidden'), 3500);
}

window.editStudent = (id) => {
    const s = state.students.find((x) => x.id === id);
    if (!s) return;
    document.getElementById('modal-title').textContent = 'Edit Student';
    document.getElementById('student-id').value = s.id;
    document.getElementById('f-usn').value = s.usn;
    document.getElementById('f-name').value = s.fullName;
    document.getElementById('f-dept').value = s.department;
    document.getElementById('f-year').value = s.yearSemester;
    document.getElementById('f-email').value = s.email;
    document.getElementById('f-phone').value = s.phone;
    document.getElementById('f-address').value = s.address;
    document.getElementById('student-modal').classList.remove('hidden');
};

window.deleteStudent = async (id, name) => {
    if (!confirm(`Delete student record for ${name}?`)) return;
    const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
    if (res.ok) {
        showToast('Student record deleted.');
        loadData();
    } else {
        showToast('Failed to delete student.', true);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    document.getElementById('toggle-sidebar').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('collapsed');
    });
    document.querySelectorAll('.nav-item').forEach((btn) => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            if (view === 'add') {
                document.getElementById('student-form').reset();
                document.getElementById('student-id').value = '';
                document.getElementById('modal-title').textContent = 'Add New Student';
                document.getElementById('student-modal').classList.remove('hidden');
                return;
            }
            document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById('view-dashboard').classList.toggle('hidden', view !== 'dashboard');
            document.getElementById('view-students').classList.toggle('hidden', view !== 'students');
            document.getElementById('breadcrumb').textContent = `CampusSphere / ${view === 'dashboard' ? 'Dashboard' : 'Student Directory'}`;
        });
    });
    document.getElementById('open-add-btn').addEventListener('click', () => {
        document.getElementById('student-form').reset();
        document.getElementById('student-id').value = '';
        document.getElementById('modal-title').textContent = 'Add New Student';
        document.getElementById('student-modal').classList.remove('hidden');
    });
    document.getElementById('cancel-modal').addEventListener('click', () => {
        document.getElementById('student-modal').classList.add('hidden');
    });
    document.getElementById('student-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const id = document.getElementById('student-id').value;
        const payload = {
            usn: document.getElementById('f-usn').value,
            fullName: document.getElementById('f-name').value,
            department: document.getElementById('f-dept').value,
            yearSemester: document.getElementById('f-year').value,
            email: document.getElementById('f-email').value,
            phone: document.getElementById('f-phone').value,
            address: document.getElementById('f-address').value
        };
        const res = await fetch(id ? `/api/students/${id}` : '/api/students', {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
            showToast(data.error || 'Validation failed.', true);
            return;
        }
        document.getElementById('student-modal').classList.add('hidden');
        showToast(id ? 'Student updated successfully.' : 'Student added successfully.');
        loadData();
    });
    document.getElementById('search-input').addEventListener('input', loadData);
    document.getElementById('dept-filter').addEventListener('change', loadData);
});
