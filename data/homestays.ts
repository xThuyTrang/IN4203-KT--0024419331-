import type { Homestay } from '../types';

// Made-up sample data
export const HOMESTAYS: Homestay[] = [
  { id: 'h1', name: 'Nhà Sen', area: 'Cao Lãnh', price: 350000, lat: 10.4561, lng: 105.6402, desc: 'Nhà sàn nhìn ra hồ sen, có xe đạp cho khách mượn.' },
  { id: 'h2', name: 'Vườn Xoài', area: 'Cao Lãnh', price: 280000, lat: 10.4012, lng: 105.6893, desc: 'Phòng nhỏ giữa vườn xoài, chủ nhà nấu bữa tối theo yêu cầu.' },
  { id: 'h3', name: 'Phố Hoa', area: 'Sa Đéc', price: 420000, lat: 10.3105, lng: 105.7452, desc: 'Gần làng hoa, có sân thượng ngắm vườn.' },
  { id: 'h4', name: 'Bến Sông', area: 'Sa Đéc', price: 300000, lat: 10.2958, lng: 105.7613, desc: 'Phòng sát bờ sông, sáng sớm nghe tiếng ghe chợ.' },
  { id: 'h5', name: 'Cánh Đồng', area: 'Tháp Mười', price: 250000, lat: 10.5236, lng: 105.8417, desc: 'Nhà vườn giữa đồng lúa, hợp với nhóm bạn đi cuối tuần.' },
  { id: 'h6', name: 'Nhà Gạch', area: 'Lấp Vò', price: 380000, lat: 10.3587, lng: 105.5219, desc: 'Nhà gạch cũ sửa lại, có bếp chung và chỗ để xe.' },
];
export async function fetchHomestays(): Promise<Homestay[]> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return HOMESTAYS;
}