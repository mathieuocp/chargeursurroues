// Simulateur de conduite : rétroviseurs en vue Cabine.
// Deux petites images, à gauche et à droite de la vue, montrent ce que l'opérateur voit dans chaque
// rétroviseur ; la même image est posée sur la glace des rétroviseurs de la cabine. Pour chacun, une
// caméra placée sur la glace (Loader.mirrors) regarde dans la direction
// réfléchie : direction œil → glace, réfléchie par la normale de la glace. Le résultat est inversé de
// gauche à droite, comme un vrai miroir. Le dessin se fait après l'image principale (main.js, afterRender, réglé par sim.js).
import * as THREE from 'three';

const EYE = new THREE.Vector3(-1.28, 3.12, -0.26);

export class Mirrors {
  constructor(app) {
    this.app = app; this.on = false;
    // image de chaque rétroviseur : rendue dans une texture, puis affichée inversée (gauche ↔ droite)
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.list = (app.machine.mirrors || []).map((M) => {
      const rt = new THREE.WebGLRenderTarget(360, 240);
      rt.texture.colorSpace = THREE.SRGBColorSpace;
      rt.texture.wrapS = THREE.RepeatWrapping; rt.texture.repeat.x = -1; rt.texture.offset.x = 1;
      const quad = new THREE.Scene();
      quad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false })));
      // la même image sur la glace du rétroviseur de la cabine (visible en vue Cabine quand la tête tourne)
      const live = new THREE.MeshBasicMaterial({ map: rt.texture, toneMapped: false });
      // glace verticale (0,23 × 0,36 m) : elle montre le centre de l'image (3:2), sans l'écraser
      const uv = M.glass.geometry.attributes.uv, k = (0.23 / 0.36) / 1.5;
      if (!M.glass.userData.uvCrop) { for (let i = 0; i < uv.count; i++) uv.setX(i, 0.5 + (uv.getX(i) - 0.5) * k); uv.needsUpdate = true; M.glass.userData.uvCrop = true; }
      return { M, rt, quad, live, still: M.glass.material, cam: new THREE.PerspectiveCamera(38, 1.5, 0.1, 160), el: document.getElementById(M.s < 0 ? 'dr-retro-g' : 'dr-retro-d') };
    });
  }

  setOn(on) {
    if (on === this.on) return;
    this.on = on;
    for (const R of this.list) { if (R.el) R.el.classList.toggle('hidden', !on); R.M.glass.material = on ? R.live : R.still; }
  }

  draw(r) {
    const { scene } = this.app, root = this.app.machine.root, H = innerHeight;
    root.updateMatrixWorld();
    const eye = EYE.clone().applyMatrix4(root.matrixWorld);
    const auto = r.autoClear;
    for (const R of this.list) {
      const W = R.M.glass.parent.matrixWorld;
      const m = R.M.m.clone().applyMatrix4(W), n = R.M.n.clone().transformDirection(W);
      const v = m.clone().sub(eye).normalize(), d = v.sub(n.clone().multiplyScalar(2 * v.dot(n)));
      const c = R.cam;
      c.aspect = 1.5; c.position.copy(m).addScaledVector(n, 0.03);
      c.up.set(0, 1, 0); c.lookAt(m.clone().add(d)); c.updateProjectionMatrix();
      R.M.glass.visible = false;
      r.setRenderTarget(R.rt); r.render(scene, c); r.setRenderTarget(null);
      R.M.glass.visible = true;
      const b = R.el ? R.el.getBoundingClientRect() : null;
      if (!b || b.width < 20) continue;
      const x = b.left, y = H - b.bottom;
      r.setViewport(x, y, b.width, b.height); r.setScissor(x, y, b.width, b.height); r.setScissorTest(true);
      r.autoClear = true;
      r.render(R.quad, this.quadCam);
    }
    r.setScissorTest(false); r.setViewport(0, 0, innerWidth, H); r.autoClear = auto;
  }
}
