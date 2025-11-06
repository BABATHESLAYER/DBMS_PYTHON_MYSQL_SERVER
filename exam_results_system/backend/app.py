from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

db_config = {
    'host': 'localhost',
    'user': 'your_username',
    'password': 'your_password',
    'database': 'exam_results'
}

def get_db_connection():
    conn = mysql.connector.connect(**db_config)
    return conn

@app.route('/students', methods=['GET', 'POST'])
def handle_students():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    if request.method == 'GET':
        cursor.execute('SELECT * FROM students')
        items = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(items)
    elif request.method == 'POST':
        new_item = request.json
        cursor.execute('INSERT INTO students (name, email) VALUES (%s, %s)', (new_item['name'], new_item['email']))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'status': 'success'}), 201

@app.route('/courses', methods=['GET', 'POST'])
def handle_courses():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    if request.method == 'GET':
        cursor.execute('SELECT * FROM courses')
        items = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(items)
    elif request.method == 'POST':
        new_item = request.json
        cursor.execute('INSERT INTO courses (name) VALUES (%s)', (new_item['name'],))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'status': 'success'}), 201

@app.route('/results', methods=['GET', 'POST'])
def handle_results():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    if request.method == 'GET':
        cursor.execute('''
            SELECT r.id, s.name as student_name, c.name as course_name, r.score
            FROM results r
            JOIN students s ON r.student_id = s.id
            JOIN courses c ON r.course_id = c.id
        ''')
        items = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify(items)
    elif request.method == 'POST':
        new_item = request.json
        cursor.execute('INSERT INTO results (student_id, course_id, score) VALUES (%s, %s, %s)',
                       (new_item['student_id'], new_item['course_id'], new_item['score']))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'status': 'success'}), 201

if __name__ == '__main__':
    app.run(debug=True)
