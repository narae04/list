import React from "react";

// 추천 프로그램 리스트 렌더링
function List({ data }) {

  // 추천 프로그램 계산 로직
  const getRecommendedPrograms = (matrixData) => {
    if (!matrixData || matrixData.length === 0) return [];

    // 1. 모든 핵심역량의 총점을 계산
    const competencyScores = {};
    [...new Set(matrixData.map(item => item['핵심역량']))].forEach(competency => {
      competencyScores[competency] = 0;
    });

    // '내 점수'가 있는 항목만 골라 점수를 합산
    matrixData.forEach(item => {
      const myScore = item['내 점수'] !== undefined && item['내 점수'] !== '' ? Number(item['내 점수']) : 0;
      competencyScores[item['핵심역량']] += myScore;
    });

    // 2. 핵심역량 총점 오름차순 정렬 (총점 낮은 순)
    const sortedCompetencies = Object.keys(competencyScores).sort(
      (a, b) => competencyScores[a] - competencyScores[b]
    );

    const recommended = [];

    // 3. 정렬된 역량 순서대로 추천 프로그램 선택
    sortedCompetencies.forEach((competency, index) => {

      // 점수 입력 없는 프로그램 호출
      const uncompletedPrograms = matrixData
        .filter(item => 
          item['핵심역량'] === competency && 
          (item['내 점수'] === null || item['내 점수'] === undefined || item['내 점수'] === '')
        )
        .sort((a, b) => Number(b['1회 점수']) - Number(a['1회 점수'])); // 1회 점수 기준 내림차순

      // 1순위 역량: 2개 추천
      if (index === 0) {
        recommended.push(...uncompletedPrograms.slice(0, 2));
      }
      // 2~4순위 역량: 1개 추천
      else if (index >= 1 && index <= 3) {
        if (uncompletedPrograms.length > 0) {
          recommended.push(uncompletedPrograms[0]);
        }
      }
    });

    // 5개의 추천 프로그램 반환
    return recommended;
  };

  const recommendedData = getRecommendedPrograms(data);

  return (
    <div style={{ marginTop: "40px" }}>
      <h3 style={{ textAlign: "left", marginBottom: "20px" }}>
        추천 프로그램 리스트
      </h3>
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "center" }}>
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>핵심역량</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>프로그램명</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>부여 점수</th>
          </tr>
        </thead>
        <tbody>
          {recommendedData.length > 0 ? (
            recommendedData.map((row, index) => (
              <tr key={index}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row['핵심역량']}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row['프로그램명']}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {row['1회 점수'] !== undefined ? row['1회 점수'] : '-'}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ border: "1px solid #ccc", padding: "8px" }}>
                추천 프로그램이 없습니다.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default List;
