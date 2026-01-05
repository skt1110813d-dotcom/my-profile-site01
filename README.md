# 정성윤 - 엔지니어 포트폴리오

대구에서 활동하는 엔지니어 정성윤의 개인 프로필 웹사이트입니다.

## 프로젝트 개요

모던하고 깔끔한 디자인의 단일 페이지 포트폴리오 웹사이트입니다.
HTML, CSS, JavaScript와 Tailwind CSS를 활용하여 제작되었습니다.

## 주요 기능

### 핵심 기능
- **다크모드 토글**: 라이트/다크 테마 전환, localStorage에 선호도 저장
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- **스크롤 애니메이션**: 섹션별 페이드인 효과
- **스크롤 진행률 표시**: 페이지 상단 프로그레스 바
- **모바일 햄버거 메뉴**: 모바일 환경에 최적화된 네비게이션
- **부드러운 스크롤**: 섹션 간 스무스 스크롤 이동
- **네비게이션 하이라이트**: 현재 섹션 자동 표시

### 인터랙티브 요소
- 프로젝트 카드 호버 효과 (3D 틸트)
- 그라디언트 버튼 애니메이션
- 스태거 애니메이션 (순차적 등장)
- 커스텀 스크롤바

## 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 커스텀 애니메이션, 그라디언트
- **JavaScript (ES6+)**: 클래스 기반 모듈화
- **Tailwind CSS**: 유틸리티 기반 CSS 프레임워크 (CDN)

### JavaScript 클래스 구조

**main.js**
- `ThemeManager`: 다크모드 관리
- `MobileMenu`: 모바일 메뉴 컨트롤
- `SmoothScroll`: 부드러운 스크롤
- `NavigationHighlight`: 네비게이션 활성화 상태 관리

**animations.js**
- `ScrollAnimations`: 스크롤 기반 애니메이션
- `ProjectCards`: 프로젝트 카드 인터랙션
- `TypingEffect`: 타이핑 애니메이션 (선택적)
- `ParallaxScroll`: 패럴랙스 효과 (선택적)
- `LazyImageLoader`: 이미지 지연 로딩 (선택적)

## 파일 구조

```
my-profile-site01/
├── index.html              # 메인 HTML 파일
├── css/
│   └── styles.css          # 커스텀 CSS 스타일
├── js/
│   ├── main.js             # 핵심 기능
│   └── animations.js       # 애니메이션 효과
├── images/
│   ├── profile.jpg         # 프로필 이미지
│   └── projects/           # 프로젝트 이미지
│       ├── project1.jpg
│       ├── project2.jpg
│       └── project3.jpg
└── README.md               # 프로젝트 문서
```

## 설치 및 실행

### 1. 프로젝트 클론 또는 다운로드

```bash
git clone <repository-url>
cd my-profile-site01
```

### 2. 이미지 준비

`images/` 폴더에 프로필 이미지를 추가하세요:
- `profile.jpg`: 프로필 사진 (추천 크기: 400x400px)

`images/projects/` 폴더에 프로젝트 이미지를 추가하세요:
- `project1.jpg`, `project2.jpg`, `project3.jpg` (추천 크기: 800x600px)

현재는 플레이스홀더 이미지가 사용되고 있으므로, 실제 이미지로 교체하려면:

**index.html 파일에서 다음 부분을 수정:**

```html
<!-- 프로필 이미지 -->
<img src="images/profile.jpg" alt="정성윤 프로필 사진" ...>

<!-- 프로젝트 이미지 -->
<img src="images/projects/project1.jpg" alt="..." ...>
```

### 3. 웹 브라우저로 실행

단순히 `index.html` 파일을 웹 브라우저에서 열면 됩니다.

**방법 1: 파일 탐색기에서 직접 열기**
- `index.html` 파일을 더블 클릭

**방법 2: Live Server 사용 (권장)**

VS Code를 사용하는 경우 Live Server 확장 프로그램 설치 후:
```bash
# VS Code에서 프로젝트 폴더 열기
code .

# index.html 우클릭 -> "Open with Live Server"
```

**방법 3: Python 간단한 서버**
```bash
# Python 3
python -m http.server 8000

# 브라우저에서 http://localhost:8000 접속
```

**방법 4: Node.js http-server**
```bash
# http-server 설치
npm install -g http-server

# 서버 실행
http-server

# 브라우저에서 표시된 주소로 접속
```

## 커스터마이징 가이드

### 1. 개인 정보 수정

**index.html**에서 다음 정보를 수정하세요:

```html
<!-- 이름 -->
<h1>정성윤</h1>

<!-- 역할 -->
<p>엔지니어</p>

<!-- 소개 -->
<p>대구, 딸바보, 엔지니어</p>

<!-- 이메일 -->
<a href="mailto:jungsungyun@gmail.com">jungsungyun@gmail.com</a>
```

### 2. 프로젝트 정보 수정

프로젝트 섹션에서 각 프로젝트 카드를 실제 프로젝트로 교체:

```html
<h3>프로젝트 제목</h3>
<p>프로젝트 설명</p>
<span>사용 기술</span>
```

### 3. 색상 변경

**index.html**의 Tailwind 설정 부분에서 색상 커스터마이징:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#3b82f6',  // 원하는 색상 코드로 변경
          dark: '#60a5fa'
        }
      }
    }
  }
}
```

### 4. 폰트 변경

`<head>` 태그에 Google Fonts 추가:

```html
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700&display=swap" rel="stylesheet">
```

**styles.css**에 폰트 적용:

```css
body {
  font-family: 'Noto Sans KR', sans-serif;
}
```

### 5. 애니메이션 속도 조정

**styles.css**에서 애니메이션 속도 변경:

```css
@keyframes fadeInUp {
  /* 속도는 HTML에서 duration 클래스로 조정 */
}

/* 또는 JavaScript에서 */
// animations.js의 speed 파라미터 조정
```

## 브라우저 호환성

- Chrome (최신 버전)
- Firefox (최신 버전)
- Safari (최신 버전)
- Edge (최신 버전)

**주요 기능 호환성:**
- CSS Grid, Flexbox
- Intersection Observer API
- LocalStorage API
- CSS Custom Properties (Variables)

## 성능 최적화

현재 구현된 최적화:
- Intersection Observer로 애니메이션 성능 향상
- Passive event listeners 사용
- CSS transform 및 opacity로 GPU 가속 활용
- 한 번만 애니메이션되도록 Observer 해제

추가 최적화 가능 사항:
- 이미지 WebP 포맷 사용
- CSS, JS 파일 minify
- 이미지 lazy loading
- CDN 캐싱 활용

## 접근성 (Accessibility)

구현된 접근성 기능:
- ARIA 레이블 (aria-label, aria-expanded)
- 시맨틱 HTML 태그
- 키보드 네비게이션 지원
- 포커스 상태 표시
- 다크모드 시스템 설정 감지
- Reduced Motion 미디어 쿼리

## 라이선스

이 프로젝트는 개인 포트폴리오 용도로 제작되었습니다.

## 연락처

- **Email**: jungsungyun@gmail.com
- **위치**: 대구

---

**제작**: 정성윤
**최종 수정**: 2026년 1월
