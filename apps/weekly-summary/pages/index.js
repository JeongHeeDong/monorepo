const rows = [
  { day: "월", visits: 128, reports: 12 },
  { day: "화", visits: 142, reports: 15 },
  { day: "수", visits: 97, reports: 9 },
  { day: "목", visits: 165, reports: 18 },
  { day: "금", visits: 133, reports: 14 },
];

export default function WeeklySummary() {
  const total = rows.reduce((sum, r) => sum + r.visits, 0);
  return (
    <main style={{ fontFamily: "sans-serif", maxWidth: 640, margin: "40px auto", padding: "0 16px" }}>
      <h1>주간 요약 (하위 경로 점검용)</h1>
      <p>이 보고서는 모노레포의 <code>apps/weekly-summary</code> 폴더에서 빌드됩니다.</p>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", borderBottom: "1px solid #ccc" }}>요일</th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ccc" }}>방문</th>
            <th style={{ textAlign: "right", borderBottom: "1px solid #ccc" }}>보고서 열람</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.day}>
              <td>{r.day}</td>
              <td style={{ textAlign: "right" }}>{r.visits}</td>
              <td style={{ textAlign: "right" }}>{r.reports}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>주간 방문 합계: {total}</p>
    </main>
  );
}
