# University Exam Results Management System

This is a simple web application for managing university exam results.

## Project Structure

- `backend/`: Contains the Python Flask application.
- `frontend/`: Contains the HTML, CSS, and JavaScript files.
- `database/`: Contains the database schema.

## Setup

### Prerequisites

- Python 3.x
- Pip
- MySQL Server

### 1. Install Dependencies

```bash
pip install -r backend/requirements.txt
```

### 2. Set Up the Database

- **Install MySQL Server:**
  - [Download MySQL](https://dev.mysql.com/downloads/mysql/)
  - Follow the installation instructions for your operating system.

- **Connect to MySQL and Create Database:**
  - Open a terminal and connect to MySQL:
    ```bash
    mysql -u your_username -p
    ```
  - Create the database:
    ```sql
    CREATE DATABASE exam_results;
    ```
  - Use the database:
    ```sql
    USE exam_results;
    ```
  - Run the schema script:
    ```bash
    mysql -u your_username -p exam_results < database/schema.sql
    ```

- **Update Database Credentials:**
  - Open `backend/app.py` and update the `db_config` with your MySQL username and password.

### 3. Run the Application

- **Start the Backend:**
  ```bash
  python backend/app.py
  ```

- **Open the Frontend:**
  - Open `frontend/index.html` in your web browser.
