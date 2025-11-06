document.addEventListener('DOMContentLoaded', () => {
    const apiBaseUrl = 'http://localhost:5000';

    const studentsContainer = document.getElementById('students-container');
    const coursesContainer = document.getElementById('courses-container');
    const resultsContainer = document.getElementById('results-container');

    const studentSelect = document.getElementById('result-student');
    const courseSelect = document.getElementById('result-course');

    function fetchAndDisplayStudents() {
        fetch(`${apiBaseUrl}/students`)
            .then(response => response.json())
            .then(data => {
                studentsContainer.innerHTML = '';
                studentSelect.innerHTML = '';
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'student-card';
                    card.innerHTML = `<h3>${item.name}</h3><p>${item.email}</p>`;
                    studentsContainer.appendChild(card);

                    const option = document.createElement('option');
                    option.value = item.id;
                    option.textContent = item.name;
                    studentSelect.appendChild(option);
                });
            })
            .catch(error => console.error('Error fetching students:', error));
    }

    function fetchAndDisplayCourses() {
        fetch(`${apiBaseUrl}/courses`)
            .then(response => response.json())
            .then(data => {
                coursesContainer.innerHTML = '';
                courseSelect.innerHTML = '';
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'course-card';
                    card.innerHTML = `<h3>${item.name}</h3>`;
                    coursesContainer.appendChild(card);

                    const option = document.createElement('option');
                    option.value = item.id;
                    option.textContent = item.name;
                    courseSelect.appendChild(option);
                });
            })
            .catch(error => console.error('Error fetching courses:', error));
    }

    function fetchAndDisplayResults() {
        fetch(`${apiBaseUrl}/results`)
            .then(response => response.json())
            .then(data => {
                resultsContainer.innerHTML = '';
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.className = 'result-card';
                    card.innerHTML = `<h3>${item.student_name} - ${item.course_name}</h3><p>Score: ${item.score}</p>`;
                    resultsContainer.appendChild(card);
                });
            })
            .catch(error => console.error('Error fetching results:', error));
    }

    document.getElementById('add-student-form').addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('student-name').value;
        const email = document.getElementById('student-email').value;
        fetch(`${apiBaseUrl}/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email }),
        }).then(() => {
            fetchAndDisplayStudents();
            document.getElementById('add-student-form').reset();
        })
        .catch(error => console.error('Error adding student:', error));
    });

    document.getElementById('add-course-form').addEventListener('submit', event => {
        event.preventDefault();
        const name = document.getElementById('course-name').value;
        fetch(`${apiBaseUrl}/courses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name }),
        }).then(() => {
            fetchAndDisplayCourses();
            document.getElementById('add-course-form').reset();
        })
        .catch(error => console.error('Error adding course:', error));
    });

    document.getElementById('add-result-form').addEventListener('submit', event => {
        event.preventDefault();
        const student_id = studentSelect.value;
        const course_id = courseSelect.value;
        const score = document.getElementById('result-score').value;
        fetch(`${apiBaseUrl}/results`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ student_id, course_id, score }),
        }).then(() => {
            fetchAndDisplayResults();
            document.getElementById('add-result-form').reset();
        })
        .catch(error => console.error('Error adding result:', error));
    });

    fetchAndDisplayStudents();
    fetchAndDisplayCourses();
    fetchAndDisplayResults();
});
