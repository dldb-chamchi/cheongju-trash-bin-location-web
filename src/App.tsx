// src/App.tsx
import React, { useState, useEffect } from 'react';
import { Map, MapMarker } from 'react-kakao-maps-sdk';

type TrashCan = {
  id: number;
  lat: number;
  lng: number;
  title: string;
};

function App() {
  // 쓰레기통 위치 데이터
  const [trashCans, setTrashCans] = useState<TrashCan[]>([]);

  useEffect(() => {
    // 테스트용 가짜 데이터 (청주시청 근처)
    setTrashCans([
      { id: 1, lat: 36.6424, lng: 127.489, title: '청주시청 임시청사' },
      { id: 2, lat: 36.635, lng: 127.485, title: '성안길 입구' },
    ]);
  }, []);

  return (
    // 전체 화면 꽉 채우기
    <div style={{ width: '100vw', height: '100vh' }}>
      <Map
        center={{ lat: 36.642434, lng: 127.489032 }} // 지도 중심 좌표 (청주시청 근처)
        style={{ width: '100%', height: '100%' }} // 지도의 크기
        level={3} // 확대 레벨 (작을수록 확대)
      >
        {/* 쓰레기통 리스트를 돌면서 마커 렌더링 */}
        {trashCans.map((trash) => (
          <MapMarker
            key={trash.id}
            position={{ lat: trash.lat, lng: trash.lng }}
          >
            {/* 마커 클릭하면 나오는 말풍선 내용 */}
            <div style={{ padding: '4px 8px', fontSize: '12px' }}>
              {trash.title}
            </div>
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}

export default App;
