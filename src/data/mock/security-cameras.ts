// @ts-nocheck
// Ported from Angular @core/mock/security-cameras.service.ts (data preserved).
const observableOf = <T,>(value: T): T => value;

export class SecurityCamerasService {

  private cameras: Camera[] = [
    {
      title: 'Camera #1',
      source: 'assets/images/camera1.jpg',
    },
    {
      title: 'Camera #2',
      source: 'assets/images/camera2.jpg',
    },
    {
      title: 'Camera #3',
      source: 'assets/images/camera3.jpg',
    },
    {
      title: 'Camera #4',
      source: 'assets/images/camera4.jpg',
    },
  ];

  getCamerasData() {
    return observableOf(this.cameras);
  }
}
