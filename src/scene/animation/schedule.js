import { lerp, clamp01, easeInOut, easeOut, easeIn, rnd } from '../utils/math.js';
import { CH, CRANE_X, Z_TRUCK, TRUCK_DECK, DECK_L, XW, ZW, SHIP_Z, SHIP_Y } from '../constants.js';

export function createSchedule({ COLORS, CMATS, main, trucks, ship, workStack, workMat }) {
  var R2 = rnd(2026);

  /* Roteiro: o navio chega e para, o guindaste trabalha uma vez, o navio sai.
     Visita 1: o guindaste tira um contêiner do navio e entrega a um caminhão.
     Visita 2: um caminhão traz um contêiner e o guindaste o coloca no navio. */
  var PH = [['repos',3.0],['down',2.2],['grab',0.4],['up',2.2],['move',3.5],['lower',2.2],['release',0.4],['raise',2.2]];
  var WORK = PH.reduce(function(a,p){ return a+p[1]; }, 0);
  var STOP_X = CRANE_X - XW, START_X = 64, END_X = -80, TIN = 28, TOUT = 24;
  var DEPART_AT = TIN + WORK + 1.0, PASS = DEPART_AT + TOUT;
  var UP = 13.6, SHIP_BASE = SHIP_Y + DECK_L, STACK_Z = SHIP_Z + ZW;
  var workCnt = 0, curPass = -1, job = null, lastPh = -1, pY = 0, dY = 0, lastZ = Z_TRUCK;

  function startPass(p){
    var type = (p % 2 === 0) ? 'pick' : 'place';
    workCnt = (type === 'pick') ? 4 : 3;
    for (var j=0;j<4;j++){
      workMat[j] = Math.floor(R2()*COLORS.length);
      workStack[j].material = CMATS[workMat[j]];
      workStack[j].visible = j < workCnt;
    }
    var tr = trucks[p % 2];
    tr.userData.start = p*PASS + TIN - 3;
    if (type === 'place'){
      var mi = Math.floor(R2()*COLORS.length);
      tr.userData.mat = mi; tr.userData.cont.material = CMATS[mi]; tr.userData.cont.visible = true;
      tr.userData.departAt = 3 + 2.2 + 0.4 + 0.2;
    } else {
      tr.userData.cont.visible = false;
      tr.userData.departAt = 3 + 2.2 + 0.4 + 2.2 + 3.5 + 2.2 + 0.4;
    }
    job = { type:type, truck:tr, start:p*PASS + TIN - 3, matIdx:0 };
    job.zSrc = (type === 'pick') ? STACK_Z : Z_TRUCK;
    job.zDst = (type === 'pick') ? Z_TRUCK : STACK_Z;
    lastPh = -1;
  }
  function enter(name){
    var tr = job.truck;
    if (name === 'down'){
      if (job.type === 'pick'){ pY = SHIP_BASE + workCnt*CH + 0.11; dY = TRUCK_DECK + 1.41; }
      else { pY = TRUCK_DECK + 1.28 + 0.11; dY = SHIP_BASE + workCnt*CH + 1.42; }
    }
    if (name === 'grab'){
      if (job.type === 'pick'){ workCnt--; job.matIdx = workMat[workCnt]; workStack[workCnt].visible = false; }
      else { job.matIdx = tr.userData.mat; tr.userData.cont.visible = false; }
      main.carried.material = CMATS[job.matIdx]; main.carried.visible = true;
    }
    if (name === 'release'){
      main.carried.visible = false;
      if (job.type === 'pick'){ tr.userData.cont.material = CMATS[job.matIdx]; tr.userData.cont.visible = true; }
      else { workStack[workCnt].material = CMATS[job.matIdx]; workMat[workCnt] = job.matIdx; workStack[workCnt].visible = true; workCnt++; }
    }
  }
  function update(time){
    time = Math.max(0, time);
    var p = Math.floor(time/PASS), lt = time - p*PASS;
    if (p !== curPass){ curPass = p; startPass(p); }
    /* navio */
    var x;
    if (lt < TIN) x = lerp(START_X, STOP_X, easeOut(lt/TIN));
    else if (lt < DEPART_AT) x = STOP_X;
    else x = lerp(STOP_X, END_X, easeIn(clamp01((lt-DEPART_AT)/TOUT)));
    ship.position.x = x;
    var moving = (lt < TIN-1 || lt > DEPART_AT);
    ship.position.y = SHIP_Y + Math.sin(time*0.7)*(moving?0.03:0.012);
    ship.rotation.z = Math.sin(time*0.5)*(moving?0.003:0.0012);
    /* caminhões */
    trucks.forEach(function(tr){
      var rel = time - tr.userData.start, d = tr.userData.departAt;
      if (rel < 0 || rel > d + 3.4){ tr.visible = false; return; }
      tr.visible = true;
      var tx;
      if (rel < 3) tx = CRANE_X + lerp(-46, 0, easeOut(rel/3));
      else if (rel < d) tx = CRANE_X;
      else tx = CRANE_X + lerp(0, 46, easeIn(clamp01((rel-d)/3.4)));
      tr.position.set(tx, 0, Z_TRUCK);
    });
    /* guindaste */
    var jl = time - job.start, y = UP, z = lastZ;
    if (jl >= 0){
      var i = 0, rem = jl;
      while (i < PH.length-1 && rem > PH[i][1]){ rem -= PH[i][1]; i++; }
      if (jl >= WORK){ i = PH.length-1; rem = PH[i][1]; }
      while (lastPh < i){ lastPh++; enter(PH[lastPh][0]); }
      var name = PH[i][0], k = easeInOut(clamp01(rem/PH[i][1]));
      if (name === 'repos'){ z = lerp(job.reposFrom === undefined ? (job.reposFrom = lastZ) : job.reposFrom, job.zSrc, k); }
      else if (name === 'down'){ z = job.zSrc; y = lerp(UP, pY, k); }
      else if (name === 'grab'){ z = job.zSrc; y = pY; }
      else if (name === 'up'){ z = job.zSrc; y = lerp(pY, UP, k); }
      else if (name === 'move'){ z = lerp(job.zSrc, job.zDst, k); }
      else if (name === 'lower'){ z = job.zDst; y = lerp(UP, dY, k); }
      else if (name === 'release'){ z = job.zDst; y = dY; }
      else if (name === 'raise'){ z = job.zDst; y = lerp(dY, UP, k); }
      lastZ = z;
    }
    main.trolley.position.z = z;
    main.hoist.position.y = y;
    var len = 16.9 - y;
    main.cables.forEach(function(c){ c.position.y = 16.9; c.scale.y = len; });
  }

  return update;
}
