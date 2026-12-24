🎓 Student Result Management System

A simple and interactive **Student Result Management System** developed using **HTML, CSS, and JavaScript**. This project manages student marks, calculates total marks and percentages, assigns grades, identifies toppers and failed students, and displays overall class performance.

The main objective of this project is to understand and implement JavaScript **Conditional Statements, Loops, Arrays, Objects, Functions, and DOM Manipulation** through a real-world application.

📌 Project Overview

The Student Result Management System helps manage the academic results of 10 students across five subjects:

- Hindi
- English
- Mathematics
- Science
- Computer

It automatically calculates student results and provides useful class performance statistics.

✨ Features

1.  Student Data Management

- Store records of 10 students.
- Maintain student names and roll numbers.
- Store marks for five different subjects.

2. Display All Students

- Display all student records in a table.
- Calculate total marks out of 500.
- Calculate individual student percentages.
- Display grades and pass/fail status.

3.  Grade Calculation
    Automatically assign grades according to student percentages.

| Percentage | Grade |
| :--------: | :---: |
|  90–100%   |  A+   |
|   80–89%   |   A   |
|   70–79%   |   B   |
|   60–69%   |   C   |
|   40–59%   |   D   |
| Below 40%  | Fail  |

**Important Rule:** If a student scores below 33 marks in any subject, the student will be marked as Fail regardless of their overall percentage.

4. Find Class Topper

- Identify the student with the highest percentage.
- Display the topper's name and percentage.

5.  Failed Students

- Display all failed students.
- Count the total number of failed students.

6.  Class Statistics
    Display overall class performance, including:

- Total number of students.
- Total passed students.
- Total failed students.
- Class average percentage.
- Highest percentage.
- Lowest percentage.

7. Search Student

- Search students using their roll number.
- Display complete student details.
- Show total marks, percentage, grade, and result.
- Display "Student Not Found" if the roll number does not exist.

🎯 Bonus Features

- Count students according to A+, A, B, C, and D grades.
- Display students scoring above 75%.
- Find the second-highest percentage without using `sort()`.
- Display student records in reverse order.
- Calculate the average marks of each subject.

🛠️ Technologies Used

| Technology       | Purpose                          |
| ---------------- | -------------------------------- |
| HTML5            | Structure of the application     |
| CSS3             | Styling and responsive dashboard |
| JavaScript       | Logic and result calculations    |
| DOM Manipulation | Display dynamic student results  |

📂 Project Folder Structure

```text
Student-Result-Management/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

🚀 How to Run the Project

Follow these simple steps to run the project on your computer:

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder in Visual Studio Code.

3. Make sure all three files (`index.html`, `style.css`, and `script.js`) are present.

4. Open `index.html` in your browser.

5. You can also use the **Live Server** extension in VS Code to run the project.

📚 JavaScript Concepts Used

This project is designed to practice fundamental JavaScript concepts.

- **Variables:** Store student marks and calculations.
- **Arrays:** Store multiple student records.
- **Objects:** Maintain individual student information.
- **For Loops:** Iterate through student records and subjects.
- **If-Else Conditions:** Calculate grades and results.
- **Nested Conditions:** Check subject-wise passing criteria.
- **Functions:** Organize calculations and operations.
- **Basic Operators:** Calculate totals and percentages.
- **DOM Manipulation:** Display student information dynamically.

🚫 Restrictions Followed

To improve logical thinking and problem-solving skills, the following JavaScript methods are not used:

- `sort()`
- `filter()`
- `map()`
- `reduce()`

All calculations and operations are performed using basic JavaScript logic, loops, conditions, arrays, and objects.

📸 Project Screenshots

Add your project screenshots below after capturing the application output.

```text
screenshots/
├── dashboard.png
├── student-records.png
├── class-statistics.png
└── search-student.png
```

<!-- Add screenshots here using:
![Dashboard](screenshots/dashboard.png)
![Student Records](screenshots/student-records.png)
![Class Statistics](screenshots/class-statistics.png)
-->

🎓 Learning Objectives

By completing this project, I learned how to:

- Work with arrays and objects.
- Use loops to manage multiple student records.
- Apply conditional statements to calculate grades.
- Perform calculations using basic operators.
- Find the highest and second-highest percentages.
- Search records using a loop.
- Display dynamic data using DOM manipulation.
- Solve real-world problems using JavaScript logic.

👨‍💻 Author

**Abhishek Pandya**

Computer Engineering | Web Development Learner

⭐ Support

If you find this project useful, don't forget to give this repository a ⭐ on GitHub!

Thank you for visiting my project! 🚀
