# Team Room (일반 모드)
서버 없이 작동하는 조 편성 · 교실 배치도 앱입니다. 결과는 사용하는 브라우저에 저장됩니다.

## 기능
- 이름 붙여 넣기 → 조 개수 / 조당 인원, A·B·C / 1·2·3 선택 → 조 편성
- 이름을 다른 조로 드래그해 조원 바꾸기, 조 이름 클릭해 바꾸기
- 교실 배치도(칠판·교탁·테이블·아바타): 테이블 드래그로 위치 변경, 자리 초기화, 전체 화면(프로젝터용)
- 한국어 / English 전환

## GitHub Pages로 배포
1. GitHub에서 새 저장소 만들기 (예: `teamroom`, **Public**)
2. VS Code에서 이 폴더 열기 → 소스 제어 → **Publish to GitHub** (또는 커밋 → 푸시)
3. 저장소 **Settings → Pages → Deploy from a branch → main / (root) → Save**
4. 1–2분 뒤 `https://<아이디>.github.io/teamroom/`

로컬에서 미리 볼 때는 VS Code 확장 **Live Server**로 `index.html`을 여세요. (파일 더블클릭으로는 열리지 않습니다.)
