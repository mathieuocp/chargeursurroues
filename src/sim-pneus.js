// Simulateur de conduite : les pneus, seule suspension du chargeur.
//
// Un chargeur sur roues n'a pas de ressorts : les gros pneus (23.5R25, gonflés à environ 3,5 à 4 bar) font le
// ressort. Un pneu est un ressort raide et peu amorti : le caoutchouc dissipe un peu d'énergie à chaque
// déformation, mais beaucoup moins qu'un amortisseur de voiture. Résultat connu sur les chantiers : la machine
// « galope » (tangage de 1,5 à 2,5 Hz) sur un sol bosselé, surtout godet plein. C'est pour cela que beaucoup de
// chargeurs ont un système antitangage (accumulateur sur les vérins de levage).
//
// Modèle : trois mouvements du châssis, chacun comme une masse, un ressort et un amortisseur :
//     x'' = ω² (x_cible − x) − 2 ζ ω (x' − x_sol')
//   ω = √(raideur / inertie) : fréquence propre ; ζ : taux d'amortissement (pneu : environ 0,08 à 0,12 ; ici 0,115, un peu plus amorti
//   pour un affichage plus calme de l'équilibre).
//  - pompage (hauteur) : 4 pneus ; ω = √(4 K / M) ;
//  - tangage : 4 pneus à ± L de l'articulation ; ω = √(4 K L² / I), I = M · r² (r ≈ 1,9 m) ;
//  - roulis : seulement les 2 pneus avant, car l'essieu arrière oscille ; ω = √(2 K e² / (M · 1 m²)),
//    e = demi-voie.
// Cible : écrasement statique de chaque pneu, δ = charge × g / K, avec la charge de chaque roue calculée par
// l'équilibre (wheelLoads : poids, matériau du godet, freinage, pente, force centrifuge). Le sol (rampe) est
// suivi au travers du pneu : passer une bosse ou le bord d'une rampe fait osciller la machine.
// K = 950 kN/m par pneu (ordre de grandeur d'un pneu radial 23.5R25 L3) : machine vide, 4,8 cm d'écrasement
// par pneu ; godet plein à la charge nominale, environ 3 cm de plus à l'avant.
import { wheelLoads, L } from './sim-balance.js';

const G = 9.81, K = 950e3, ZETA = 0.115, HALF_TRACK = 1.12, R_PITCH = 1.9;
const D0 = 18724 * G / 4 / K;          // écrasement moyen de la machine vide : hauteur de référence

export class Tires {
  constructor() { this.reset(); }
  reset() { this.y = 0; this.vy = 0; this.p = 0; this.vp = 0; this.r = 0; this.vr = 0; this.gy = null; this.gp = 0; }

  // kick : vitesse de tangage donnée par un choc (rad/s)
  kick(w) { this.vp += w; }

  // S : physique (bal, y, pitch, Mt) ; met à jour this.y (hauteur), this.p (tangage), this.r (roulis) absolus
  step(dt, S) {
    const b = S.bal;
    if (!b) return;
    if (this.gy !== null && (Math.abs(S.y - this.gy) > 0.3 || Math.abs(S.pitch - this.gp) > 0.2)) this.gy = null;   // machine replacée
    if (this.gy === null) { this.gy = S.y; this.gp = S.pitch; this.y = S.y; this.p = S.pitch; }
    const gyv = (S.y - this.gy) / Math.max(dt, 1e-3), gpv = (S.pitch - this.gp) / Math.max(dt, 1e-3);
    this.gy = S.y; this.gp = S.pitch;
    const { w } = wheelLoads(b);
    const d = (kg) => Math.max(0, kg) * G / K;
    const dF = (d(w.avG) + d(w.avD)) / 2, dR = (d(w.arG) + d(w.arD)) / 2;
    const ty = S.y - ((dF + dR) / 2 - D0);
    const tp = S.pitch + (dR - dF) / (2 * L);
    const tr = (d(w.avD) - d(w.avG)) / (2 * HALF_TRACK);
    const M = b.Mt;
    const wy = Math.sqrt(4 * K / M), wp = Math.sqrt(4 * K * L * L / (M * R_PITCH * R_PITCH)), wr = Math.sqrt(2 * K * HALF_TRACK * HALF_TRACK / M);
    // petits pas (intégration stable pour ω ≈ 12 rad/s)
    const n = Math.ceil(dt / 0.004), h = dt / n;
    for (let i = 0; i < n; i++) {
      this.vy += (wy * wy * (ty - this.y) - 2 * ZETA * wy * (this.vy - gyv)) * h; this.y += this.vy * h;
      this.vp += (wp * wp * (tp - this.p) - 2 * ZETA * wp * (this.vp - gpv)) * h; this.p += this.vp * h;
      this.vr += (wr * wr * (tr - this.r) - 2 * ZETA * wr * this.vr) * h; this.r += this.vr * h;
    }
  }
}
