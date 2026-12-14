# 나락의사 v0.9.10

의사고시를 위한 의료관계법규 4-lane 생존 퀴즈입니다.

## 배포

이 프로젝트는 GitHub Pages에서 별도의 빌드 없이 실행하는 정적 웹사이트입니다.

1. 이 폴더 안의 **내용물 전체**를 GitHub 저장소 최상위 경로에 업로드합니다. `index.html`이 저장소 바로 아래에 있어야 합니다.
2. 저장소의 **Settings > Pages > Build and deployment**에서 **Deploy from a branch**, **main**, **/(root)**를 선택하고 저장합니다.
3. GitHub에서 배포가 완료되면 Pages 화면의 **Visit site**로 실행합니다.

예를 들어 계정이 `USERNAME`, 저장소가 `narak-doctor`라면 주소는 `https://USERNAME.github.io/narak-doctor/`입니다. 실제 주소는 계정명과 저장소명에 따라 달라집니다.

### 이미지와 효과음 추가

사용자 소유의 PNG는 다음 경로에 추가하세요. 이번 릴리스 ZIP에는 기존 이미지와 오디오가 포함되어 있습니다.

- `assets/sprite/banner.png`
- `assets/sprite/player_01.png` ~ `assets/sprite/player_05.png`
- `assets/sprite/gameover.png`

선택적 오디오:
- `assets/audio/bgm.mp3`
- `assets/audio/start.mp3`
- `assets/audio/correct.mp3`
- `assets/audio/wrong.mp3`
- `assets/audio/gameover.mp3`

이미지나 음향이 없어도 게임 기능은 동작합니다. 누락된 이미지는 간단한 대체 표기로 처리하고 음향은 재생하지 않습니다.

## 로컬 실행

압축을 푼 폴더 안에서 CMD를 열고:

```cmd
py -m http.server 8000
```

브라우저에서 `http://localhost:8000/`으로 접속하세요. `index.html` 파일을 직접 열 경우에는 `data/offline.js`를 사용합니다.

## 사용 방법

- 좌우 화살표: 4개 Lane 사이 이동
- 1~4: Lane 직접 지정
- Enter: 즉시 판정 / 해설 3초 이후 건너뛰기
- Space: 일시정지 / 재개
- Esc: 홈으로

난이도는 EASY, NORMAL, HARD. EASY/NORMAL은 자비모드를 사용하고 HARD는 사용하지 않습니다. 오답 집중, 사전·통계·彁는 별도 화면에서 접근합니다.

## 데이터 및 주의사항

- `data/questions.json`: 잠정 승인된 725문항
- `data/unresolved.json`: 미승인 29문항. 게임에서 출제되지 않습니다.
- `data/tips.json`: TIP 113개
- `data/institutions.json`: 기관 사전 50개

법령 기준일은 **2027년 1월 8일**입니다. 문항의 READY는 이 프로젝트 내부의 *잠정 승인*을 의미하며, 법률적 최종 인증이 아닙니다. 이용 시 국가법령정보센터의 최신 법령을 확인하세요.

통계 및 개인 기록은 이용자의 브라우저 `localStorage`에 저장됩니다. 원격 서버로 전송하거나 다른 기기에 자동 동기화하지 않습니다. 브라우저 데이터 삭제 시 기록이 사라질 수 있습니다.

게임의 선지 생성 및 유사도 연결은 휴리스틱이므로 모든 법률상의 복수 정답이나 의미상의 동일 행위를 완벽하게 판별하지는 못합니다.

## 개발 및 업데이트

이 프로젝트는 바닐라 HTML/CSS/JS로 구성됩니다. 외부 패키지 설치 및 빌드가 필요하지 않습니다.

JSON을 교체할 때 로컬 `index.html` 직접 실행용 데이터를 갱신하려면 다음을 실행하세요.

```cmd
py rebuild_offline.py
```

`python verify_release.py`로 배포용 데이터·참조 경로와 JS 문법을 빠르게 검사할 수 있습니다.

사용자 제공 이미지와 음향을 공개 저장소에 넣기 전에 해당 자산의 공개 배포 권한을 확인하세요.

## v0.7.1

중요도 1/2/3: 206/381/133. 최근 기출 직접 표시 유지. 주석 15개, 사실 76개. 신규 11개는 조문 부분 대조 완료, 시험일 시행본 확인 및 파생 문제 자동출제 보류. 이전 4개 주석 검증 상태 승계. 전체 문항 정답은 변경하지 않음. editorial_review/v071_report.json 참조.

## v0.7.2 UI

- 일시정지는 화면을 덮지 않으며 타이머와 자동 진행을 정지합니다.
- 해설의 추가 학습 또는 조작부의 주석 버튼으로 패널을 엽니다. 닫기만 하면 일시정지 상태가 유지되고, 닫고 게임 재개를 선택하면 진행합니다.
- 넓은 화면에서는 우측 패널, 좁은 화면에서는 자동 스크롤되는 하단 패널을 사용합니다.
- 행정처분과 벌칙·과태료는 문항의 category 필드로 구별합니다.
- 문제은행·정답·중요도·주석 데이터는 v0.7.1과 동일합니다.
- 미니게임 설계는 MINIGAMES.md 참고. 아직 새로운 출제 모드는 활성화하지 않았습니다.

## v0.8.0 기출 해설
- 국시 2024~2026년 및 2026년 7월 국시·임종평 1/2차 총 120개 출제 소재(법규 118, 윤리 2). 기출 원문 전체나 선지 세트 대신 독립 요약·답안·판단 근거 저장.
- 기존 60개 정답은 편집 추정, 신규 60개 정답은 사용자 제공. 공식 정답표 미확인. 임종평 1차 6/7번 및 2024 국시 11번은 검토 표시.
- CODEX 기출 해설 탭에서 법률/시험/검색어 필터, 게임 해설의 추가 학습 패널에 연결.
- 기출 자료와 법령 최종 검증은 별개이며, 모든 기출 항목은 자동 출제 금지. 기존 720문제 정답은 변경 없음.
- editorial_review/new_question_candidates.json: 기존 문제 없는 제재 규정 검토 후보.

## v0.8.0
- 725 제재문항, 기출 120개, 고밀도 주석 19개. 정규 국시 3개년 제공 답안 반영.
- 2024-11 전사 충돌, 2026-M1-06 복수정답 기억, 2026-M1-07 제공자 확인 정답없음 별도 관리.
- 신규 5문항은 공식 조문 대조 후 추가; 전체 시험일 시행본 최종 검증과 실제 브라우저 검증은 미완료.

## 감염병 분류 모드
- 법정 1~4급 91종, 법률 및 질병관리청 고시 대조. 고정 1·2·3·4급 레인. 기존 고양이/타이머/판정/오디오 공용.
- CLASS- ID로 제재 오답과 분리, 최고 기록도 별도. 사전 감염병 분류 탭. 실제 시험 직전 재확인 필요.

## v0.8.1 기간·기관 모드
- 기간 56문항, 기관 38문항. 모드별 독립 기록 및 CODEX 탭, 기출 양방향 연결.
- 신규 문항은 기존 팁·주석 및 제공 기출 답안에서 편집한 잠정 문제로, 시험일 시행본 전수 검증 전입니다.
- 검역법 시행규칙 2026.10.1 개정: 페스트 최대 잠복기간 7일.

## v0.8.2
- 제재편 2×3, 기타 게임 각각 1×1의 3×3 선택 화면.
- 제재편은 기존 난이도 유지. 미니게임은 핵심 위주(중요도 가중치) / 전체 정복(한 바퀴 중복 없는 출제)으로 구분.
- 기간·기관 확장 검토는 `editorial_review/v082_expansion_review.md` 참고. 신규 법적 사실은 이번 버전에 활성화하지 않음.

## v0.8.3
- 감염병 모드의 중복 지시문을 숨기고 질병명을 중앙에 크게 배치. 다른 모드의 유형 표시 유지.
- 기간 81개, 기관 70개로 확장 (신규 57개). 기존 팁·기관 사전·기출 및 일부 공식 조문을 활용. 시험일 시행본 전수 검증은 미완료.
- 신규 문제 목록 및 출처 상태: `editorial_review/v083_expansion.json`.

## v0.8.4
- PC (viewport >=1200 CSS px): optional persistent notes slot; N toggles, judged questions automatically display notes without pausing. Narrow layouts retain manual notes and pause behavior.
- CODEX: importance filter/sort for all four game modes, default descending.
- Duration 129, authority 108, total 1053 playable questions. Six new shared annotations, 109 additional fact rows (including prior-question reference rows).
- The new records are provisional for the target exam date (2027-01-08). Blood donor restriction questions use the archived official Annex 1-2 text (2020-06-25); current rule and exact target-date table need final cross-check. The table PDF rendering was unavailable. No automatic quiz generation from these provisional facts.
- `editorial_review/v084_expansion.json` contains question IDs and source notes. Browser navigation was blocked by the execution environment; mock DOM and data checks were performed instead.

## v0.8.5
- Compact grouped annotation rendering; original facts, references and conditions remain expandable and unchanged in JSON.
- Codex question references and verification metadata occupy a right-aligned column; exam provenance sits in the exam card header.
- Desktop note pin control moved to the top navigation; N shortcut unchanged.
- No changes to legal answers, question IDs, or assets.


## v0.9.0 preview
의료법규 / 예방의학 선택, 독성학 228문항, 물질 사전 119개, 기출 40개, 사건 22개, 비교표 6개. 독성학 데이터는 전수 의학 검증 전인 검토용 자료입니다. 기존 학습 기록 키 유지.

## v0.9.1
통계기법 71문항, 27개 기법, 비교 주석 6개, 제공 기출 3개. 기출 연도 및 공식 정답 미확인. 기존 데이터 유지.

## v0.9.2 Preview
역학 및 사회의학 신규 모드. 제공 예방의학 정리본 및 2026 기출 이미지 기반 재구성, 일부 일반 교과 개념 추가. 공식 답안 및 전수 문헌 검증 전.
참고: https://www.ahrq.gov/talkingquality/measures/types.html ; https://pubmed.ncbi.nlm.nih.gov/20167880/ ; https://www.ncbi.nlm.nih.gov/books/NBK594581/

### v0.9.3
- Remove generic preventive-medicine TIP placeholders and unrelated law tips from preventive home/end views.
- Hide pinned-note instruction; retain N and Space behavior.
- Simplify exam labels and rewrite source-dependent explanations; preserve exam numbers and uncertainty.

### v0.9.4
- Compact donor/plan annotations, source references retained in original facts.
- Authority answer-choice comparisons after grading; grouped CODEX and separate learning statistics navigation.
- Centralized verification notice under 안내·문의. Add creator introduction and email in the `about` section of `index.html` before public release.
- No changes to question IDs, answers, options or importance. Existing factual verification status retained; no new legal review performed.

### v0.9.5
- Compact annotation display: suppress redundant condition labels and repeated source rows; retain raw facts.
- Remove article/annex numbers from quiz stems, and question numbers from displayed exam labels.
- Authority comparison shows incorrect options only, avoiding duplicate answer explanation.
- Incorrect answer energy retention: importance 3/2/1 = 70/80/90%; score accumulation unchanged.
- Similarity-based distractor replacement deferred until candidate groups can be reviewed for single-answer validity.

### v0.9.6 - Confusion Pool

134 selected questions have explicit per-item alternative distractors. 65% of eligible presentations replace one original distractor, keeping the answer and two original distractors. Character-bigram Dice similarity weights only curated alternatives; no global answer mining. Existing fixed choices remain available. Sanctions, infections and durations unchanged. Candidate pools were editorially screened, not independently validated against every external source. Run `node test_confusion.js` for deterministic structural regression checks.

### v0.9.7 - Infection EXTRA

- CLASSIC retains 91 original IDs and records. EXTRA adds 155 clinical cases with separate IDs and progress, 138 clinical profiles, 25 comparison groups.
- Lane order fixed: 1/2/3/4 or 2/3/4/not classified. Probability B by grade 0/1/2/3/4: 100/0/15/70/70 percent. EASY balances available grades (nonclassified weight 0.25), then importance; NORMAL cycles without repeat.
- Clinical notes automatically appear after judgement; timer remains configurable. Profiles and comparison groups are searchable in Codex. Source list and limitations are in About; archived seed and review records in editorial_review.
- Clinical claims have partial external verification only; not a prescribing or reporting reference. Active cases are enabled for educational grade practice; five retired cases excluded. TQ-161 distractors now all specimen types.

### v0.9.8
- Mode-only home; native settings dialog and separate infection variant dialog. EXTRA defaults to EASY, with an explicit warning about grade-4 prevalence in complete coverage.
- Treatment comparison groups display treatment rather than clinical stems; pregnancy comparison selects pregnancy-specific rows. Infection grades use circled numerals in notes and feedback, fixed lane labels unchanged. Hide grade-bearing question IDs before grading.
- Persistent BGM volume, development history under About. Existing questions, assets and stored progress unchanged.

### v0.9.9
- 홈의 ORIGINAL 타일을 크게 배치하고 법규 미니게임 3개를 오른쪽에 쌓음. 설정 팝업 중앙 정렬.
- 모드별 진행 세션을 브라우저 localStorage에 자동 저장. 홈/설정에서 이어하기, 재개 시 일시정지 상태. 새 시작 시 해당 모드의 기존 진행 삭제 확인.
- 의욕도 150 최초 달성 시 선택 클리어 해금 (이후 의욕도가 떨어져도 생존 중이면 선택 가능). 전체 문제를 한 번 이상 판정하고 생존하면 전체 클리어. 오답 집중은 전체 클리어 제외. 오답도 순회에 포함. NORMAL/HARD 제재편도 중복 없이 순환. EASY는 기존 가중치 유지.
- 결과 그림: `assets/clear1.png`, `assets/clear2.png` (사용자 추가, 미존재 시 결과 통계만 표시). 게임오버는 기존 `assets/sprite/gameover.png`.
- 제작자 소개: `data/creator.json`의 `bio`, `email`, `thumbnail` 수정. 그림 기본 경로는 `assets/thumbnail/creator.png`. GitHub Pages는 JSON 수정 즉시 반영, file:// 오프라인은 수정 뒤 `python rebuild_offline.py` 실행 필요.
- 참고 지침 링크는 기본 접힘.

### v0.9.10
- 최초 의욕도 150 달성 팝업, 새 문제 시작 0.5초간 판정 입력 보호, 최근 이어하기 2개 표시.
- 클리어 효과음 `assets/audio/clear.mp3` (교체 가능).
- 제작자 JSON 수정 후 GitHub Pages에서는 배포 후 새로고침. 로컬에서는 `start-local.bat` 실행 후 http://localhost:8000 접속하면 JSON을 직접 읽는다. 파일 직접 열기 방식에서는 안내 페이지의 로컬 프로필 불러오기 또는 `py rebuild_offline.py` 사용.

## v0.9.11 — 숫자의 법칙

기존 기간 129문항에 법정 수치 50문항을 추가 (총 179문항). 기존 `durations` 모드와 ID, 저장 키를 유지한다. 기존 세션은 시작 당시의 문제 풀을 완주하고 새 세션부터 확장 문제은행을 사용한다. 새 문제는 `NUM-` ID로 관리한다. 비교 주석 20개 및 담배 부담금 TIP 1개 추가. 기출 예비병상 해설 수정. 정적 CSS/JS 버전 쿼리 추가. 법령 출처는 각 데이터에 보존했으며 2027년 시험일 시행본 전수 대조는 완료하지 않았다. 미확정 시설 세부 기준 및 110% 채혈량 TIP은 `editorial_review/numerical_pending.json`에 보류. 실제 브라우저 및 GitHub Pages 배포 검증 미실시.

## v0.10.0 — 법규 비교 주석 연결

- 신규 문항 없이 법규 비교 주석 26개 추가(총 71개). 기존 주석의 연결 대상도 보강.
- 검역 최대 잠복기간, 면허 재교부 제한·자격정지, 형사·행정 제재, 신고·기록·기관 비교를 교차 연결.
- 감염병 일반/EXTRA에서도 검역 관련 법규 비교표를 판정 후 열람 가능.
- 첫 법규 비교표만 기본 펼침, 나머지는 접힘. 관련 근거 링크도 접힘.
- `annotation_audit.json`: 연결 전후 범위 및 신규 연결 ID. `test_annotation_links.js`: 렌더링/참조 검사.
- 신규 비교표는 기존 문제은행의 법령 및 제재 데이터를 재구성한 것으로, 시험일 시행본에 대한 독립적인 전수 법령 검증은 아님.

## v0.10.1 — Connections refinement
- 13 additional comparison notes; 124 newly linked sanction questions.
- Short/narrative notes use prose. Structured license reissue values render as readable text in review and codex.
- Selective importance adjustments; no new questions. Existing legal data reused, not independently reverified.

## v0.10.2 — Connections III

- Added eight focused legal comparison notes; expanded exact links to existing notes.
- No new questions or changes to importance, game logic, or assets.
- See editorial_review/v0102_connections.json for audit.
