function AttendanceTable({ records }) {
  if (!records || records.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <h3 style={{ color: "var(--text-dim)", fontWeight: 500, marginBottom: 6 }}>
          No records yet
        </h3>
        <p>Attendance records will appear here once AI scanning begins.</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Date</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td className="name-cell">{r.studentName}</td>
              <td>{r.date}</td>
              <td>
                <span className="badge badge-blue">{r.time}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
