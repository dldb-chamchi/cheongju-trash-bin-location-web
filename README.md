# 청주시 쓰레기통 지도

청주시 내 쓰레기통 위치를 지도에서 확인하고, 현재 위치 기준으로 가장 가까운 쓰레기통을 찾을 수 있는 웹/모바일 프로젝트입니다.

## 프로젝트 소개

이 프로젝트는 청주시 쓰레기통 위치 데이터를 카카오맵 위에 표시하는 서비스입니다.

사용자는 지도에서 쓰레기통 위치를 확인할 수 있고, 현재 위치 권한을 허용하면 가장 가까운 쓰레기통을 찾을 수 있습니다. 선택한 쓰레기통은 상세 주소와 유형을 확인할 수 있으며, 카카오맵 길찾기로 연결할 수 있습니다.

## 주요 기능

- 청주시 쓰레기통 위치 지도 표시
- 쓰레기통 상세 정보 확인
- 현재 위치 기준 가장 가까운 쓰레기통 찾기
- 카카오맵 길찾기 연결
- Expo 기반 모바일 앱에서 WebView로 웹 서비스 실행

## 사용 화면

![쓰레기통 선택](trash-app/assets/select.png)
![가까운 쓰레기통](trash-app/assets/close.png)
![카카오맵 연동](trash-app/assets/kakaomap.png)

## 사용 기술

### Web

- React
- TypeScript
- React Kakao Maps SDK
- Axios
- Create React App

### Mobile

- Expo
- React Native
- React Native WebView

### API

- `GET /api/trash-bins`
- 기본 요청 주소: `http://localhost:8080/api/trash-bins`

## 실행 방법

### 1. 웹 프로젝트 실행

```bash
npm install
npm start
```

실행 후 브라우저에서 아래 주소로 접속합니다.

```bash
http://localhost:3000
```

### 2. 백엔드 서버 실행

웹 앱은 아래 API에서 쓰레기통 데이터를 불러옵니다.

```bash
http://localhost:8080/api/trash-bins
```

따라서 웹 앱을 정상적으로 사용하려면 백엔드 서버가 먼저 실행되어 있어야 합니다.

### 3. 모바일 앱 실행

```bash
cd trash-app
npm install
npm start
```

Expo가 실행되면 Android/iOS 기기 또는 에뮬레이터에서 앱을 실행할 수 있습니다.

## 데이터 형식

백엔드에서 받아오는 쓰레기통 데이터는 다음과 같은 형식을 사용합니다.

```json
[
  {
    "id": 1,
    "roadAddress": "충청북도 청주시 ...",
    "detailAddress": "상세 위치",
    "trashType": "일반 쓰레기통",
    "latitude": "36.642434",
    "longitude": "127.489032"
  }
]
```

## 프로젝트 구조

```bash
.
├── public/
├── src/
│   ├── App.tsx
│   ├── index.tsx
│   └── ...
├── trash-app/
│   ├── App.tsx
│   ├── app.json
│   └── package.json
├── package.json
└── README.md
```

## 환경 설정 참고

카카오맵을 사용하기 위해 `public/index.html`에 카카오맵 SDK가 등록되어 있습니다.

```html
<script src="//dapi.kakao.com/v2/maps/sdk.js?appkey=카카오맵_APP_KEY&libraries=services,clusterer&autoload=false"></script>
```

실제 배포 시에는 카카오 개발자 콘솔에서 도메인을 등록하고, API 키를 안전하게 관리하는 것이 좋습니다.
