import React, { useState, useEffect } from 'react';
import { Map, MapMarker } from 'react-kakao-maps-sdk';
import axios from 'axios';

type TrashCan = {
  id: number;
  lat: number;
  lng: number;
  title: string;
  address: string;
  type: string;
};

type BackendTrashBin = {
  id: number;
  roadAddress: string;
  detailAddress: string;
  trashType: string;
  latitude: string;
  longitude: string;
};

function App() {
  const [trashCans, setTrashCans] = useState<TrashCan[]>([]);
  const [selectedMarkerId, setSelectedMarkerId] = useState<number | null>(null);

  // 지도 중심 좌표 (이동을 위해 state로 관리)
  const [center, setCenter] = useState({ lat: 36.642434, lng: 127.489032 });

  useEffect(() => {
    // 백엔드 데이터 가져오기
    axios
      .get<BackendTrashBin[]>('http://localhost:8080/api/trash-bins')
      .then((response) => {
        const mappedData = response.data.map((item) => ({
          id: item.id,
          lat: parseFloat(item.latitude),
          lng: parseFloat(item.longitude),
          title: item.detailAddress || '위치 정보 없음',
          address: item.roadAddress,
          type: item.trashType,
        }));
        setTrashCans(mappedData);
      })
      .catch((error) => {
        console.error('데이터 로드 실패:', error);
      });
  }, []);

  const getDistance = (
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
  ) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLng = (lng2 - lng1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const findNearestTrashCan = () => {
    if (!navigator.geolocation) {
      alert('이 브라우저는 위치 정보를 지원하지 않습니다.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const myLat = position.coords.latitude;
        const myLng = position.coords.longitude;

        if (trashCans.length === 0) {
          alert('쓰레기통 데이터가 없습니다.');
          return;
        }

        let nearestCan: TrashCan | null = null;
        let minDistance = Infinity;

        trashCans.forEach((can) => {
          const dist = getDistance(myLat, myLng, can.lat, can.lng);
          if (dist < minDistance) {
            minDistance = dist;
            nearestCan = can;
          }
        });

        if (nearestCan) {
          const target = nearestCan as TrashCan;
          setCenter({ lat: target.lat, lng: target.lng });
          setSelectedMarkerId(target.id);
          alert(
            `가장 가까운 쓰레기통을 찾았습니다!\n거리: 약 ${(minDistance * 1000).toFixed(0)}m`,
          );
        }
      },
      (error) => {
        console.error(error);
        alert('위치 정보를 가져올 수 없습니다. 위치 권한을 허용해주세요.');
      },
    );
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* 내 주변 가장 가까운 쓰레기통 찾기 버튼 */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          backgroundColor: 'white',
          padding: '10px 20px',
          borderRadius: '20px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
          cursor: 'pointer',
          fontWeight: 'bold',
          whiteSpace: 'nowrap',
        }}
        onClick={findNearestTrashCan}
      >
        📍 내 주변 가장 가까운 쓰레기통 찾기
      </div>

      <Map
        center={center}
        style={{ width: '100%', height: '100%' }}
        level={3}
        onClick={() => setSelectedMarkerId(null)}
      >
        {trashCans.map((trash) => (
          <MapMarker
            key={trash.id}
            position={{ lat: trash.lat, lng: trash.lng }}
            onClick={() => setSelectedMarkerId(trash.id)}
          >
            {selectedMarkerId === trash.id && (
              <div
                style={{
                  minWidth: '160px',
                  padding: '10px',
                  fontSize: '12px',
                  borderRadius: '5px',
                  background: 'white',
                  border: '1px solid #ccc',
                }}
              >
                <div
                  style={{
                    fontWeight: 'bold',
                    marginBottom: '5px',
                    fontSize: '14px',
                  }}
                >
                  {trash.title}
                </div>
                <div style={{ color: '#666', marginBottom: '3px' }}>
                  주소: {trash.address}
                </div>
                <div style={{ color: '#007BFF', marginBottom: '8px' }}>
                  유형: {trash.type}
                </div>

                {/* [추가 기능] 카카오맵 길찾기 버튼 */}
                <a
                  href={`https://map.kakao.com/link/to/${trash.title},${trash.lat},${trash.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'block',
                    padding: '6px 0',
                    backgroundColor: '#FEE500', // 카카오 노란색
                    color: '#191919',
                    textAlign: 'center',
                    textDecoration: 'none',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    fontSize: '13px',
                  }}
                >
                  카카오맵으로 길찾기 🚀
                </a>
              </div>
            )}
          </MapMarker>
        ))}
      </Map>
    </div>
  );
}

export default App;
