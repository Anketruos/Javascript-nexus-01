// Student information
const name = "   aster teshome   ";
const age = 22;
const course = "JavaScript";
const score = 85;
const attendance = 90;

// Display
function displayStudentInfo(name, age, course, score, attendance) {
    return `
Student Information
-------------------
Name: ${name}
Age: ${age}
Course: ${course}
Score: ${score}
Attendance: ${attendance}%
`;
}

// Calculate grade
const calculateGrade = (score) => {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
};

// Get performance status
function getStudentStatus(score) {
    if (score >= 90) {
        return "Excellent Performance";
    } else if (score >= 60) {
        return "Passed";
    } else {
        return "Failed";
    }
}

// Check exam eligibility
function checkEligibility(score, attendance) {
    if (score >= 50 && attendance >= 75) {
        return "Eligible";
    } else {
        return "Not Eligible";
    }
}


// String processing
const cleanName = name.trim().toUpperCase();

const isJavaScriptStudent = course.toUpperCase().includes("JAVASCRIPT");
const startsWithJava = course.startsWith("Java");

// Ternary operator
const result = score >= 60 ? "Passed" : "Failed";

// Loop practice
for (let i = 1; i <= 3; i++) {
    console.log(`Evaluation step ${i}`);
}

// Scope demonstration
const academy = "Nexus Academy"; // Global scope

function showScope() {
    const message = "Student evaluation is in progress."; // Function scope

    console.log(academy);
    console.log(message);

    if (score >= 60) {
        const passedMessage = "The student passed."; // Block scope
        console.log(passedMessage);
    }
}

showScope();

// Calculate student results
const grade = calculateGrade(score);
const status = getStudentStatus(score);
const eligibility = checkEligibility(score, attendance);


// Display student information
console.log(displayStudentInfo(
    cleanName,
    age,
    course,
    score,
    attendance
));


// Final report
const report = `
====================================
Student Performance Report
====================================

Name: ${cleanName}
Course: ${course}
Score: ${score}
Grade: ${grade}
Performance: ${status}
Attendance: ${attendance}%
Exam Eligibility: ${eligibility}
Result: ${result}

JavaScript Student: ${isJavaScriptStudent}
Course Starts With "Java": ${startsWithJava}

====================================
`;

console.log(report);