let students = [
    {
        name: "Rahul",
        roll: 101,
        hindi: 85,
        english: 90,
        maths: 95,
        science: 88,
        computer: 92
    },
    {
        name: "Priya",
        roll: 102,
        hindi: 78,
        english: 82,
        maths: 75,
        science: 80,
        computer: 85
    },
    {
        name: "Amit",
        roll: 103,
        hindi: 45,
        english: 55,
        maths: 60,
        science: 50,
        computer: 65
    },
    {
        name: "Neha",
        roll: 104,
        hindi: 92,
        english: 95,
        maths: 98,
        science: 94,
        computer: 96
    },
    {
        name: "Karan",
        roll: 105,
        hindi: 30,
        english: 55,
        maths: 65,
        science: 70,
        computer: 80
    },
    {
        name: "Sneha",
        roll: 106,
        hindi: 70,
        english: 75,
        maths: 80,
        science: 72,
        computer: 78
    },
    {
        name: "Vikas",
        roll: 107,
        hindi: 35,
        english: 40,
        maths: 38,
        science: 45,
        computer: 42
    },
    {
        name: "Pooja",
        roll: 108,
        hindi: 88,
        english: 85,
        maths: 90,
        science: 87,
        computer: 91
    },
    {
        name: "Rohan",
        roll: 109,
        hindi: 25,
        english: 30,
        maths: 28,
        science: 35,
        computer: 40
    },
    {
        name: "Meera",
        roll: 110,
        hindi: 65,
        english: 68,
        maths: 72,
        science: 75,
        computer: 70
    }
];

let subjects = [
    "hindi",
    "english",
    "maths",
    "science",
    "computer"
];

function calculateResult(student) {
    let total = 0
    let isFailed = false

    for (let i = 0; i < subjects.length; i++) {
        let marks = student[subjects[i]]

        total = total + marks

        if (marks < 33) {
            isFailed = true
        }

    }

    let percentage = total / 5

    let grade = " "

    if (isFailed) {
        grade = "Fail"
    }
    else if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    let status = isFailed ? "Fail" : "Pass"

    return {
        total: total,
        percentage: percentage,
        grade: grade,
        status: status,
        isFailed: isFailed
    };

}

function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let student = students[i];

        let result = calculateResult(student);

        let row = `
            <tr>
                <td>${student.roll}</td>
                <td>${student.name}</td>
                <td>${student.hindi}</td>
                <td>${student.english}</td>
                <td>${student.maths}</td>
                <td>${student.science}</td>
                <td>${student.computer}</td>
                <td>${result.total}/500</td>
                <td>${result.percentage.toFixed(2)}%</td>
                <td>${result.grade}</td>
                <td class="${result.isFailed ? 'fail' : 'pass'}">
                    ${result.status}
                </td>
            </tr>
        `;

        table.innerHTML += row;
    }
}

function classStatistics() {

    let totalPassed = 0;
    let totalFailed = 0;
    let totalPercentage = 0;

    let highest = -1;
    let lowest = 101;

    let topper = "";

    for (let i = 0; i < students.length; i++) {

        let result = calculateResult(students[i]);

        totalPercentage += result.percentage;

        if (result.isFailed) {
            totalFailed++;
        }
        else {
            totalPassed++;
        }

        // Find highest percentage
        if (result.percentage > highest) {
            highest = result.percentage;
            topper = students[i].name;
        }

        // Find lowest percentage
        if (result.percentage < lowest) {
            lowest = result.percentage;
        }
    }

    let average = totalPercentage / students.length;

    document.getElementById("totalStudents").innerText =
        students.length;

    document.getElementById("passedStudents").innerText =
        totalPassed;

    document.getElementById("failedStudents").innerText =
        totalFailed;

    document.getElementById("classAverage").innerText =
        average.toFixed(2) + "%";

    document.getElementById("topperName").innerText =
        topper;

    document.getElementById("topperPercentage").innerText =
        highest.toFixed(2) + "%";

    document.getElementById("highestLowest").innerHTML = `
        <p>Highest Percentage: ${highest.toFixed(2)}%</p>
        <p>Lowest Percentage: ${lowest.toFixed(2)}%</p>
    `;
}

function displayFailedStudents() {

    let failedList = document.getElementById("failedList");

    let count = 0;
    failedList.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let result = calculateResult(students[i]);

        if (result.isFailed) {

            count++;

            failedList.innerHTML += `
                <p>${students[i].name} -
                Roll No: ${students[i].roll} -
                ${result.percentage.toFixed(2)}%</p>
            `;
        }
    }

    if (count === 0) {
        failedList.innerHTML = "<p>No failed students.</p>";
    }

    failedList.innerHTML += `<p><b>Total Failed: ${count}</b></p>`;
}


function countGrades() {

    let Aplus = 0;
    let A = 0;
    let B = 0;
    let C = 0;
    let D = 0;
    let Fail = 0;

    for (let i = 0; i < students.length; i++) {

        let result = calculateResult(students[i]);

        if (result.grade === "A+") {
            Aplus++;
        }
        else if (result.grade === "A") {
            A++;
        }
        else if (result.grade === "B") {
            B++;
        }
        else if (result.grade === "C") {
            C++;
        }
        else if (result.grade === "D") {
            D++;
        }
        else {
            Fail++;
        }
    }

    document.getElementById("gradeCounts").innerHTML = `
        <p>A+ Grade: ${Aplus}</p>
        <p>A Grade: ${A}</p>
        <p>B Grade: ${B}</p>
        <p>C Grade: ${C}</p>
        <p>D Grade: ${D}</p>
        <p>Fail: ${Fail}</p>
    `;
}


function studentsAbove75() {

    let output = document.getElementById("above75");

    output.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let result = calculateResult(students[i]);

        if (result.percentage > 75) {

            output.innerHTML += `
                <p>${students[i].name} -
                ${result.percentage.toFixed(2)}%</p>
            `;
        }
    }
}


function secondHighestPercentage() {

    let highest = -1;
    let secondHighest = -1;
    let secondStudent = "";

    for (let i = 0; i < students.length; i++) {

        let result = calculateResult(students[i]);

        if (result.percentage > highest) {

            secondHighest = highest;

            highest = result.percentage;
        }
        else if (
            result.percentage < highest &&
            result.percentage > secondHighest
        ) {

            secondHighest = result.percentage;
            secondStudent = students[i].name;
        }
    }

    document.getElementById("secondHighest").innerHTML = `
        <p>Second Highest: ${secondHighest.toFixed(2)}%</p>
        <p>Student Name: ${secondStudent || "Not Found"}</p>
    `;
}

function displayReverseStudents() {

    let output = document.getElementById("reverseList");

    output.innerHTML = "";

    for (let i = students.length - 1; i >= 0; i--) {

        output.innerHTML += `
            <p>${students[i].roll} -
            ${students[i].name}</p>
        `;
    }
}

function subjectAverage() {

    let output = document.getElementById("subjectAverage");

    output.innerHTML = "";

    for (let i = 0; i < subjects.length; i++) {

        let totalMarks = 0;

        for (let j = 0; j < students.length; j++) {

            totalMarks += students[j][subjects[i]];
        }

        let average = totalMarks / students.length;

        output.innerHTML += `
            <p>${subjects[i].toUpperCase()}:
            ${average.toFixed(2)}</p>
        `;
    }
}

function searchStudent() {

    let rollNumber = Number(
        document.getElementById("searchRoll").value
    );

    let output = document.getElementById("searchResult");

    let found = false;

    if (document.getElementById("searchRoll").value === "") {
        output.innerHTML = "<p class='fail'>Please enter a roll number.</p>";
        return;
    }

    for (let i = 0; i < students.length; i++) {

        if (students[i].roll === rollNumber) {

            found = true;

            let student = students[i];

            let result = calculateResult(student);

            output.innerHTML = `
                <div class="result-box">
                    <h3>Student Details</h3>

                    <p>Name: ${student.name}</p>
                    <p>Roll Number: ${student.roll}</p>

                    <p>Hindi: ${student.hindi}</p>
                    <p>English: ${student.english}</p>
                    <p>Maths: ${student.maths}</p>
                    <p>Science: ${student.science}</p>
                    <p>Computer: ${student.computer}</p>

                    <p>Total Marks: ${result.total}/500</p>

                    <p>Percentage:
                    ${result.percentage.toFixed(2)}%</p>

                    <p>Grade: ${result.grade}</p>

                    <p class="${result.isFailed ? 'fail' : 'pass'}">
                        Result: ${result.status}
                    </p>
                </div>
            `;

            break;
        }
    }

    if (!found) {
        output.innerHTML = `
            <p class="fail">Student Not Found!</p>
        `;
    }
}


displayStudents();

classStatistics();

displayFailedStudents();

countGrades();

studentsAbove75();

secondHighestPercentage();

displayReverseStudents();

subjectAverage();