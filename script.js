const studentName = "  Anket Yiheyis  ";
const studentAge = 21;
const courseName = "JavaScript";
const studentScore = 85;
const attendance = 90;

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