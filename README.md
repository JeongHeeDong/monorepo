# LinkaiReport 하위 경로 점검용 모노레포

LinkaiReport 플랫폼의 Git 연동에서 **하위 경로(subdir) 재압축**을 점검하기 위한 저장소입니다.
실제 서비스용 코드가 아닙니다.

| 경로 | 용도 |
|---|---|
| `apps/weekly-summary/` | 점검 대상 보고서(Next.js 정적 페이지). 플랫폼에 하위 경로 `apps/weekly-summary`로 등록합니다 |
| `apps/other-app/` | 형제 폴더. 하위 경로로 등록하면 스냅샷에 들어가면 안 됩니다 |
| `package.json` | `workspaces`가 있어 하위 경로 없이 등록하면 "모노레포로 보입니다" 안내가 나와야 합니다 |

> 2026-11-27: archiver 8 업그레이드 점검(AR5) — 새 커밋으로 [최신 커밋으로 배포] 재압축 확인용 한 줄.
