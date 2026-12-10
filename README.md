# 나락의사 v0.6

의사고시를 위한 의료관계법규 4-lane 생존 퀴즈입니다.

## 배포

이 프로젝트는 GitHub Pages에서 별도의 빌드 없이 실행하는 정적 웹사이트입니다.

1. 이 폴더 안의 **내용물 전체**를 GitHub 저장소 최상위 경로에 업로드합니다. `index.html`이 저장소 바로 아래에 있어야 합니다.
2. 저장소의 **Settings > Pages > Build and deployment**에서 **Deploy from a branch**, **main**, **/(root)**를 선택하고 저장합니다.
3. GitHub에서 배포가 완료되면 Pages 화면의 **Visit site**로 실행합니다.

예를 들어 계정이 `USERNAME`, 저장소가 `narak-doctor`라면 주소는 `https://USERNAME.github.io/narak-doctor/`입니다. 실제 주소는 계정명과 저장소명에 따라 달라집니다.

### 이미지와 효과음 추가

사용자 소유의 PNG는 다음 경로에 추가하세요. 이번 릴리스 ZIP에는 **원본 이미지가 포함되지 않았습니다**.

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

- `data/questions.json`: 잠정 승인된 720문항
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
