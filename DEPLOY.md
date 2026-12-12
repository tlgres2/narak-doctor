# 나락의사 v0.8.1 - GitHub Pages 배포

## GitHub 웹사이트에서 배포 (가장 간단함)

1. GitHub에서 `narak-doctor`라는 공개 저장소를 새로 만듭니다. 이미 사용 중인 저장소가 있다면 새로 만들지 않아도 됩니다.
2. 다운로드한 ZIP을 압축 해제합니다. `narak-doctor-v0.8.1` **폴더 자체가 아니라 내부 파일들**을 업로드하세요.
3. 저장소에서 **Add file > Upload files**로 `index.html`, `app.js`, `engine.js`, `audio.js`, `style.css`, `data/`, `assets/`, `.nojekyll`을 저장소 최상위 경로에 넣습니다. GitHub 웹 업로더는 폴더를 통째로 끌어놓을 수도 있습니다. `.nojekyll`은 숨김 파일이므로 업로드 결과를 확인하세요.
4. **Settings > Pages > Build and deployment**에서 **Source: Deploy from a branch**, **Branch: main**, **Folder: /(root)**를 지정하고 Save를 누릅니다.
5. Pages 화면에 표시되는 **Visit site**로 접속하세요. 일반적인 저장소 URL은 `https://USERNAME.github.io/narak-doctor/`입니다.
6. 브라우저 강력 새로고침(Ctrl+Shift+R) 후 첫 화면에서 게임 시작 버튼이 활성화되는지 확인하세요.

## CMD / Git으로 업로드

위의 1번에서 GitHub 저장소를 만든 뒤, 압축을 푼 프로젝트 폴더에서 CMD를 열어 아래 명령을 입력합니다.

```cmd
git init
git branch -M main
git add .
git commit -m "Release narak-doctor v0.8.1"
git remote add origin https://github.com/USERNAME/narak-doctor.git
git push -u origin main
```

`USERNAME`과 `narak-doctor`는 자신의 계정명과 저장소명으로 교체합니다. 이미 Git으로 관리하던 저장소라면 `git init`과 `git remote add`를 반복하지 말고 `git add .`, `git commit`, `git push`만 사용하세요. 기본 브랜치 및 원격 URL이 다를 경우 기존 저장소 설정을 따르세요.

## 배포 전 실제 이미지 추가

`assets/sprite/` 아래에 `banner.png`, `gameover.png`, `player_01.png`~`player_05.png`를 복사합니다. 이번 배포 ZIP에는 원본 그림이 포함되어 있지 않습니다. 생략하면 기본 대체 표현으로 동작합니다.

효과음이 준비되었다면 `assets/audio/` 아래에 `bgm.mp3`, `correct.mp3`, `wrong.mp3`, `gameover.mp3`, `start.mp3`를 넣습니다. 파일이 없어도 오류 없이 동작하도록 구현되었습니다.

## 업데이트

로컬 JSON을 수정했다면 `py rebuild_offline.py`로 오프라인 데이터를 다시 생성하고, `py verify_release.py`로 기본 검사를 실행한 후 GitHub에 push합니다.

## 점검 항목

- 게임 시작 버튼이 활성화되는가? (JSON 로딩)
- 문제를 판정하고 해설을 볼 수 있는가?
- 사전에서 검색 및 통계 확인이 가능한가?
- `assets/sprite/` 이미지가 빠짐없이 뜨는가?
- BGM·SE 파일이 준비되었다면 소리가 나는가? (브라우저 자동재생 정책으로 게임 시작 클릭 후 재생)

GitHub Pages는 공개된 정적 웹 호스팅입니다. 게임 데이터, 소스 코드와 공개 업로드한 이미지·오디오는 누구나 접근할 수 있습니다. 이용자의 학습 기록은 브라우저에 로컬 저장되며 GitHub로 전송되지 않습니다.
