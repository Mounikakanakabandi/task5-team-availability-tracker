import { useState } from "react";

function App() {
  const [team, setTeam] = useState([
    { id: 1, name: "Alex Rivers", role: "Senior Developer", available: true },
    { id: 2, name: "Samantha Chen", role: "UX Designer", available: false },
    { id: 3, name: "Jordan Taylor", role: "Project Manager", available: true },
    { id: 4, name: "Maria Garcia", role: "Marketing Lead", available: false },
  ]);

  const toggleStatus = (id) => {
    setTeam(
      team.map((member) =>
        member.id === id
          ? { ...member, available: !member.available }
          : member
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Team Availability Tracker</h1>

      {team.map((member) => (
        <div
          key={member.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "8px",
          }}
        >
          <h3>{member.name}</h3>
          <p>{member.role}</p>

          <p>
            Status:
            <strong>
              {" "}
              {member.available ? "AVAILABLE" : "BUSY"}
            </strong>
          </p>

          <button onClick={() => toggleStatus(member.id)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;