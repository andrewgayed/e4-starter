import type Phaser from "phaser";

export function fadeTo(
  scene: Phaser.Scene,
  target: string,
  data?: object,
): void {
  const camera = scene.cameras.main;

  if (camera.fadeEffect.isRunning) return;

  camera.fadeOut(450, 4, 2, 12);

  camera.once("camerafadeoutcomplete", () => {
    scene.scene.start(target, data);
  });
}
