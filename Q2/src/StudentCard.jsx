import { useState } from "react";

function StudentCard({ name, rollNo, course }) {
  const [attendance, setAttendance] = useState("Absent");
  const [marks, setMarks] = useState(0);

  const toggleAttendance = () => {
    setAttendance(
      attendance === "Present" ? "Absent" : "Present"
    );
  };

  return (
    <div className="student-card">
      <h2>{name}</h2>
      <p>Roll No: {rollNo}</p>
      <p>Course: {course}</p>

      <p>
        Attendance:{" "}
        <span style={{ color: attendance === "Present" ? "green" : "red" }}>
          {attendance}
        </span>
      </p>

      <button onClick={toggleAttendance}>
        Toggle Attendance
      </button>

      <h3>Marks: {marks}</h3>

      <button onClick={() => setMarks(marks + 1)}>+1</button>

      <button onClick={() => setMarks(Math.max(0, marks - 1))}>
        -1
      </button>
    </div>
  );
}

export default StudentCard;