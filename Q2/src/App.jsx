import "./App.css";
import StudentCard from "./StudentCard";

function App() {
  return (
    <div>
      <h1>Student Attendance System</h1>

      <StudentCard name="Rahul Sharma" rollNo="101" course="MCA" />
      <StudentCard name="Priya Verma" rollNo="102" course="BCA" />
      <StudentCard name="Aman Kumar" rollNo="103" course="MCA" />
    </div>
  );
}

export default App;