import { useCallback, useEffect, useRef, useState } from 'react'
import { Gamepad2, Pause, Play, RotateCcw, Trophy } from 'lucide-react'
import './mini-games.css'

const VIEW_W = 320
const VIEW_H = 180
const KEYS = {
  ArrowLeft: 'left', a: 'left', A: 'left',
  ArrowRight: 'right', d: 'right', D: 'right',
  ArrowUp: 'up', w: 'up', W: 'up',
  ArrowDown: 'down', s: 'down', S: 'down',
  z: 'a', Z: 'a', ' ': 'a',
  x: 'b', X: 'b', Enter: 'b',
}

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)) }
function overlap(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y }
function distance(a, b) { return Math.hypot((a.x + (a.w || 0) / 2) - (b.x + (b.w || 0) / 2), (a.y + (a.h || 0) / 2) - (b.y + (b.h || 0) / 2)) }

function readBest(key) {
  try { return Number.parseInt(localStorage.getItem(key) || '0', 10) || 0 } catch { return 0 }
}

function saveBest(key, value) {
  try { localStorage.setItem(key, String(value)) } catch { /* Storage may be disabled. */ }
}

function drawText(ctx, text, x, y, color = '#f2e7c9', align = 'left', size = 8) {
  ctx.fillStyle = color
  ctx.font = `bold ${size}px monospace`
  ctx.textAlign = align
  ctx.fillText(text, x, y)
}

function clearScreen(ctx, color = '#0a1110') {
  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = color
  ctx.fillRect(0, 0, VIEW_W, VIEW_H)
}

function drawSurvivor(ctx, x, y, facing = 1, flash = false) {
  ctx.fillStyle = flash ? '#fff4be' : '#d5a95a'
  ctx.fillRect(Math.round(x + 2), Math.round(y), 5, 5)
  ctx.fillStyle = '#5c3929'
  ctx.fillRect(Math.round(x + (facing > 0 ? 6 : 1)), Math.round(y + 2), 2, 2)
  ctx.fillStyle = '#566c52'
  ctx.fillRect(Math.round(x + 1), Math.round(y + 5), 7, 7)
  ctx.fillStyle = '#202b28'
  ctx.fillRect(Math.round(x + 1), Math.round(y + 12), 3, 4)
  ctx.fillRect(Math.round(x + 6), Math.round(y + 12), 3, 4)
}

function drawInfected(ctx, x, y, facing = -1, stunned = false) {
  ctx.fillStyle = stunned ? '#788d86' : '#d58355'
  ctx.fillRect(Math.round(x + 1), Math.round(y), 8, 5)
  ctx.fillStyle = '#e6b768'
  ctx.fillRect(Math.round(x), Math.round(y + 1), 3, 2)
  ctx.fillRect(Math.round(x + 7), Math.round(y - 1), 3, 3)
  ctx.fillStyle = '#556046'
  ctx.fillRect(Math.round(x + 2), Math.round(y + 5), 6, 8)
  ctx.fillStyle = '#1d2925'
  ctx.fillRect(Math.round(x + (facing > 0 ? 7 : 0)), Math.round(y + 7), 3, 2)
  ctx.fillRect(Math.round(x + 2), Math.round(y + 13), 2, 3)
  ctx.fillRect(Math.round(x + 6), Math.round(y + 13), 2, 3)
}

function drawSupply(ctx, item, camera = 0) {
  const x = Math.round(item.x - camera)
  ctx.fillStyle = '#e8d7a8'
  ctx.fillRect(x, Math.round(item.y), 7, 7)
  ctx.fillStyle = '#a94c38'
  ctx.fillRect(x + 2, Math.round(item.y + 1), 3, 5)
  ctx.fillRect(x + 1, Math.round(item.y + 2), 5, 3)
}

function moveWithWalls(entity, dx, dy, walls) {
  entity.x += dx
  for (const wall of walls) if (overlap(entity, wall)) entity.x = dx > 0 ? wall.x - entity.w : wall.x + wall.w
  entity.y += dy
  for (const wall of walls) if (overlap(entity, wall)) entity.y = dy > 0 ? wall.y - entity.h : wall.y + wall.h
  entity.x = clamp(entity.x, 1, VIEW_W - entity.w - 1)
  entity.y = clamp(entity.y, 15, VIEW_H - entity.h - 1)
}

const MAZE_WALLS = [
  { x: 0, y: 12, w: 320, h: 5 }, { x: 0, y: 175, w: 320, h: 5 },
  { x: 0, y: 12, w: 5, h: 168 }, { x: 315, y: 12, w: 5, h: 168 },
  { x: 42, y: 17, w: 7, h: 75 }, { x: 42, y: 115, w: 7, h: 60 },
  { x: 87, y: 50, w: 7, h: 83 }, { x: 87, y: 154, w: 7, h: 21 },
  { x: 130, y: 17, w: 7, h: 53 }, { x: 130, y: 93, w: 7, h: 82 },
  { x: 178, y: 48, w: 7, h: 97 }, { x: 178, y: 165, w: 7, h: 10 },
  { x: 225, y: 17, w: 7, h: 82 }, { x: 225, y: 120, w: 7, h: 55 },
  { x: 270, y: 45, w: 7, h: 130 },
  { x: 49, y: 91, w: 38, h: 7 }, { x: 94, y: 132, w: 36, h: 7 },
  { x: 137, y: 70, w: 41, h: 7 }, { x: 185, y: 145, w: 40, h: 7 },
  { x: 232, y: 99, w: 38, h: 7 },
]

function makeStealth(level = 1) {
  const supplies = [{ x: 18, y: 148 }, { x: 67, y: 32 }, { x: 105, y: 105 }, { x: 151, y: 42 }, { x: 202, y: 121 }, { x: 247, y: 73 }]
  return {
    level, score: (level - 1) * 500, lives: 3, time: 0, message: 'Collect every medkit, then reach the green exit.',
    player: { x: 12, y: 25, w: 9, h: 15, facing: 1, invuln: 1.2, dash: 0, bottle: 3 },
    supplies: supplies.slice(0, Math.min(4 + level, 6)).map((p) => ({ ...p, w: 7, h: 7, got: false })),
    enemies: [
      { x: 64, y: 146, w: 10, h: 16, vx: 23, vy: 0, stunned: 0 },
      { x: 150, y: 106, w: 10, h: 16, vx: 0, vy: 20, stunned: 0 },
      { x: 241, y: 30, w: 10, h: 16, vx: -24, vy: 0, stunned: 0 },
      ...(level > 1 ? [{ x: 288, y: 137, w: 10, h: 16, vx: 0, vy: -25, stunned: 0 }] : []),
    ],
    exit: { x: 296, y: 151, w: 14, h: 20 }, over: null,
  }
}

function updateStealth(g, input, dt) {
  g.time += dt
  const p = g.player
  p.invuln = Math.max(0, p.invuln - dt)
  p.dash = Math.max(0, p.dash - dt)
  const ax = (input.right ? 1 : 0) - (input.left ? 1 : 0)
  const ay = (input.down ? 1 : 0) - (input.up ? 1 : 0)
  if (ax) p.facing = ax
  const length = Math.hypot(ax, ay) || 1
  const speed = input.a ? 76 : 48
  moveWithWalls(p, ax / length * speed * dt, ay / length * speed * dt, MAZE_WALLS)

  if (input.bPressed && p.bottle > 0) {
    p.bottle -= 1
    let nearest = null
    for (const enemy of g.enemies) if (distance(p, enemy) < 66 && (!nearest || distance(p, enemy) < distance(p, nearest))) nearest = enemy
    if (nearest) { nearest.stunned = 3; g.score += 40; g.message = 'Bottle hit! The infected is stunned.' }
    else g.message = 'The bottle shattered too far away.'
  }

  for (const item of g.supplies) if (!item.got && overlap(p, item)) { item.got = true; g.score += 100; g.message = 'Medkit secured.' }
  for (const enemy of g.enemies) {
    enemy.stunned = Math.max(0, enemy.stunned - dt)
    if (enemy.stunned > 0) continue
    const near = distance(p, enemy) < 58
    const dx = near ? Math.sign(p.x - enemy.x) * (26 + g.level * 3) : enemy.vx
    const dy = near ? Math.sign(p.y - enemy.y) * (26 + g.level * 3) : enemy.vy
    const oldX = enemy.x; const oldY = enemy.y
    moveWithWalls(enemy, dx * dt, dy * dt, MAZE_WALLS)
    if (Math.abs(enemy.x - oldX) < .1 && enemy.vx) enemy.vx *= -1
    if (Math.abs(enemy.y - oldY) < .1 && enemy.vy) enemy.vy *= -1
    if (overlap(p, enemy) && p.invuln <= 0) {
      g.lives -= 1; p.x = 12; p.y = 25; p.invuln = 2; g.message = 'Spotted! You lost a life.'
      if (g.lives <= 0) g.over = 'lost'
    }
  }
  if (g.supplies.every((item) => item.got) && overlap(p, g.exit)) {
    if (g.level >= 3) { g.score += Math.max(0, 800 - Math.floor(g.time * 8)); g.over = 'won' }
    else {
      const next = makeStealth(g.level + 1)
      next.score = g.score + 350; next.lives = g.lives; Object.assign(g, next)
      g.message = `Zone ${g.level}: patrols are faster.`
    }
  }
}

function drawStealth(ctx, g) {
  clearScreen(ctx, '#101817')
  ctx.fillStyle = '#182522'; ctx.fillRect(0, 12, VIEW_W, VIEW_H - 12)
  ctx.fillStyle = '#2c3a32'
  for (const wall of MAZE_WALLS) ctx.fillRect(wall.x, wall.y, wall.w, wall.h)
  ctx.fillStyle = g.supplies.every((item) => item.got) ? '#7ba95a' : '#342e29'
  ctx.fillRect(g.exit.x, g.exit.y, g.exit.w, g.exit.h)
  for (const item of g.supplies) if (!item.got) drawSupply(ctx, item)
  for (const enemy of g.enemies) drawInfected(ctx, enemy.x, enemy.y, enemy.vx >= 0 ? 1 : -1, enemy.stunned > 0)
  drawSurvivor(ctx, g.player.x, g.player.y, g.player.facing, g.player.invuln > 0 && Math.floor(g.time * 10) % 2 === 0)
  drawText(ctx, `ZONE ${g.level}  MED ${g.supplies.filter((s) => s.got).length}/${g.supplies.length}`, 5, 9)
  drawText(ctx, `LIVES ${g.lives}  BOTTLES ${g.player.bottle}`, 315, 9, '#f2e7c9', 'right')
}

const PLATFORM_SETS = [
  { x: 0, y: 162, w: 180, h: 18 }, { x: 205, y: 162, w: 125, h: 18 }, { x: 355, y: 162, w: 160, h: 18 }, { x: 545, y: 162, w: 135, h: 18 }, { x: 710, y: 162, w: 210, h: 18 },
  { x: 105, y: 129, w: 52, h: 7 }, { x: 240, y: 119, w: 60, h: 7 }, { x: 390, y: 133, w: 63, h: 7 }, { x: 575, y: 111, w: 54, h: 7 }, { x: 750, y: 126, w: 65, h: 7 },
]

function makeEscape(level = 1) {
  return {
    level, score: (level - 1) * 700, lives: 3, time: 0, message: 'Run right. A jumps, B swings your knife.', camera: 0,
    player: { x: 18, y: 140, w: 9, h: 16, vx: 0, vy: 0, grounded: false, facing: 1, invuln: 1, attack: 0 },
    enemies: [190, 335, 505, 682, 830].slice(0, 3 + level).map((x, i) => ({ x, y: 146, w: 10, h: 16, vx: i % 2 ? -20 : 20, alive: true })),
    supplies: [{ x: 126, y: 119 }, { x: 264, y: 109 }, { x: 415, y: 123 }, { x: 594, y: 101 }, { x: 777, y: 116 }].map((p) => ({ ...p, w: 7, h: 7, got: false })),
    over: null,
  }
}

function updateEscape(g, input, dt) {
  g.time += dt
  const p = g.player
  p.invuln = Math.max(0, p.invuln - dt); p.attack = Math.max(0, p.attack - dt)
  const direction = (input.right ? 1 : 0) - (input.left ? 1 : 0)
  p.vx += direction * 420 * dt
  p.vx *= Math.pow(.0015, dt)
  p.vx = clamp(p.vx, -76, 76)
  if (direction) p.facing = direction
  if (input.aPressed && p.grounded) { p.vy = -160; p.grounded = false }
  if (input.bPressed) p.attack = .25
  p.vy = Math.min(210, p.vy + 390 * dt)
  p.x += p.vx * dt; p.x = clamp(p.x, 0, 908)
  p.y += p.vy * dt; p.grounded = false
  if (p.vy >= 0) {
    for (const platform of PLATFORM_SETS) {
      if (p.x + p.w > platform.x && p.x < platform.x + platform.w && p.y + p.h >= platform.y && p.y + p.h - p.vy * dt <= platform.y + 2) {
        p.y = platform.y - p.h; p.vy = 0; p.grounded = true
      }
    }
  }
  if (p.y > VIEW_H + 20) { g.lives -= 1; p.x = Math.max(10, g.camera + 10); p.y = 120; p.vy = 0; p.invuln = 2; g.message = 'You fell into the flooded street.'; if (g.lives <= 0) g.over = 'lost' }
  for (const item of g.supplies) if (!item.got && overlap(p, item)) { item.got = true; g.score += 150; g.message = 'Parts collected: +150.' }
  for (const enemy of g.enemies) {
    if (!enemy.alive) continue
    enemy.x += enemy.vx * (1 + g.level * .12) * dt
    if (enemy.x < 8 || enemy.x > 900) enemy.vx *= -1
    if (overlap(p, enemy)) {
      const attackBox = { x: p.facing > 0 ? p.x + p.w : p.x - 10, y: p.y + 3, w: 10, h: 10 }
      if (p.attack > 0 && overlap(attackBox, enemy)) { enemy.alive = false; g.score += 200; g.message = 'Infected down!' }
      else if (p.invuln <= 0) { g.lives -= 1; p.vx = -p.facing * 110; p.vy = -90; p.invuln = 2; g.message = 'Bitten — keep moving!'; if (g.lives <= 0) g.over = 'lost' }
    }
  }
  g.camera = clamp(p.x - 105, 0, 600)
  if (p.x > 895) {
    if (g.level >= 3) { g.score += Math.max(0, 1000 - Math.floor(g.time * 10)); g.over = 'won' }
    else { const next = makeEscape(g.level + 1); next.score = g.score + 500; next.lives = g.lives; Object.assign(g, next); g.message = `Night ${g.level}: more infected, less mercy.` }
  }
}

function drawEscape(ctx, g) {
  clearScreen(ctx, '#0b151b')
  const c = g.camera
  ctx.fillStyle = '#182a30'; ctx.fillRect(0, 22, VIEW_W, 140)
  ctx.fillStyle = '#24373a'
  for (let x = -((c * .25) % 55); x < VIEW_W; x += 55) { ctx.fillRect(Math.round(x), 46, 38, 92); ctx.fillStyle = '#b3a364'; ctx.fillRect(Math.round(x + 7), 59, 5, 7); ctx.fillRect(Math.round(x + 23), 78, 5, 7); ctx.fillStyle = '#24373a' }
  ctx.fillStyle = '#405044'
  for (const platform of PLATFORM_SETS) ctx.fillRect(Math.round(platform.x - c), platform.y, platform.w, platform.h)
  ctx.fillStyle = '#7692a0'; ctx.fillRect(0, 171, VIEW_W, 9)
  for (const item of g.supplies) if (!item.got) drawSupply(ctx, item, c)
  for (const enemy of g.enemies) if (enemy.alive) drawInfected(ctx, enemy.x - c, enemy.y, enemy.vx > 0 ? 1 : -1)
  drawSurvivor(ctx, g.player.x - c, g.player.y, g.player.facing, g.player.invuln > 0 && Math.floor(g.time * 12) % 2 === 0)
  if (g.player.attack > 0) { ctx.fillStyle = '#e8d7a8'; const x = g.player.x - c + (g.player.facing > 0 ? 10 : -7); ctx.fillRect(Math.round(x), Math.round(g.player.y + 6), 7, 2) }
  drawText(ctx, `NIGHT ${g.level}  PARTS ${g.supplies.filter((s) => s.got).length}/5`, 5, 10)
  drawText(ctx, `LIVES ${g.lives}`, 315, 10, '#f2e7c9', 'right')
}

function makeSiege(level = 1) {
  return {
    level, score: 0, lives: 3, time: 0, spawn: .6, message: 'Survive the wave. A swings, B uses a smoke bomb.',
    player: { x: 155, y: 84, w: 9, h: 15, facing: 1, attack: 0, invuln: 1, bombs: 3 },
    enemies: [], drops: [], kills: 0, target: 7 + level * 4, over: null,
  }
}

function updateSiege(g, input, dt) {
  g.time += dt; g.spawn -= dt
  const p = g.player
  p.attack = Math.max(0, p.attack - dt); p.invuln = Math.max(0, p.invuln - dt)
  const ax = (input.right ? 1 : 0) - (input.left ? 1 : 0); const ay = (input.down ? 1 : 0) - (input.up ? 1 : 0); const len = Math.hypot(ax, ay) || 1
  if (ax) p.facing = ax
  p.x = clamp(p.x + ax / len * 62 * dt, 3, VIEW_W - 12); p.y = clamp(p.y + ay / len * 62 * dt, 17, VIEW_H - 18)
  if (input.aPressed) p.attack = .23
  if (input.bPressed && p.bombs > 0) { p.bombs -= 1; for (const e of g.enemies) if (distance(p, e) < 75) e.stunned = 2.5; g.message = 'Smoke out — nearby infected are stunned.' }
  if (g.spawn <= 0 && g.kills + g.enemies.length < g.target) {
    const side = Math.floor(Math.random() * 4); const pos = Math.random()
    const e = { x: side === 1 ? 310 : side === 3 ? 2 : 5 + pos * 300, y: side === 0 ? 18 : side === 2 ? 162 : 20 + pos * 140, w: 10, h: 16, stunned: 0, dead: false }
    g.enemies.push(e); g.spawn = Math.max(.32, 1.15 - g.level * .12)
  }
  const attackBox = { x: p.facing > 0 ? p.x + 6 : p.x - 11, y: p.y - 1, w: 14, h: 17 }
  for (const e of g.enemies) {
    e.stunned = Math.max(0, e.stunned - dt)
    if (e.stunned <= 0) { const d = Math.max(1, distance(p, e)); e.x += (p.x - e.x) / d * (22 + g.level * 4) * dt; e.y += (p.y - e.y) / d * (22 + g.level * 4) * dt }
    if (p.attack > 0 && overlap(attackBox, e)) { e.dead = true; g.kills += 1; g.score += 100 + g.level * 20; if (Math.random() < .18) g.drops.push({ x: e.x, y: e.y, w: 7, h: 7, got: false }); g.message = `${g.target - g.kills} infected remain.` }
    else if (overlap(p, e) && p.invuln <= 0) { e.dead = true; g.lives -= 1; p.invuln = 2; g.message = 'They broke through!'; if (g.lives <= 0) g.over = 'lost' }
  }
  g.enemies = g.enemies.filter((e) => !e.dead)
  for (const drop of g.drops) if (!drop.got && overlap(p, drop)) { drop.got = true; p.bombs = Math.min(5, p.bombs + 1); g.score += 75; g.message = 'Smoke bomb recovered.' }
  if (g.kills >= g.target && g.enemies.length === 0) {
    if (g.level >= 5) { g.score += g.lives * 500; g.over = 'won' }
    else { const next = makeSiege(g.level + 1); next.score = g.score + 300; next.lives = g.lives; next.player.bombs = p.bombs + 1; Object.assign(g, next); g.message = `Wave ${g.level}. They heard the fighting.` }
  }
}

function drawSiege(ctx, g) {
  clearScreen(ctx, '#141816')
  ctx.fillStyle = '#202b27'; ctx.fillRect(2, 15, 316, 163)
  ctx.fillStyle = '#34433a'
  for (let x = 20; x < 320; x += 45) for (let y = 35; y < 180; y += 42) ctx.fillRect(x, y, 17, 4)
  for (const drop of g.drops) if (!drop.got) drawSupply(ctx, drop)
  for (const e of g.enemies) drawInfected(ctx, e.x, e.y, e.x < g.player.x ? 1 : -1, e.stunned > 0)
  drawSurvivor(ctx, g.player.x, g.player.y, g.player.facing, g.player.invuln > 0 && Math.floor(g.time * 12) % 2 === 0)
  if (g.player.attack > 0) { ctx.strokeStyle = '#e6d5ac'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.player.x + (g.player.facing > 0 ? 9 : 0), g.player.y + 8, 10, g.player.facing > 0 ? -1 : 2, g.player.facing > 0 ? 1 : 4); ctx.stroke() }
  drawText(ctx, `WAVE ${g.level}/5  LEFT ${Math.max(0, g.target - g.kills)}`, 5, 10)
  drawText(ctx, `LIVES ${g.lives}  SMOKE ${g.player.bombs}`, 315, 10, '#f2e7c9', 'right')
}

const GAMES = {
  stealth: { title: 'Jackson Night Run', genre: 'TOP-DOWN STEALTH', description: 'Slip through a ruined checkpoint, scavenge every medkit and reach the exit. Sprint past danger or stun a nearby infected with a bottle.', controls: 'Move: D-pad / arrows · A: sprint · B: bottle', bestKey: 'field-notes.arcade.stealth', create: makeStealth, update: updateStealth, draw: drawStealth },
  escape: { title: 'Suburb Escape', genre: 'SIDE-SCROLL ACTION', description: 'Cross flooded streets, leap over gaps, collect parts and fight only when you have to. Reach the far-right safehouse through three nights.', controls: 'Move: left/right · A: jump · B: knife', bestKey: 'field-notes.arcade.escape', create: makeEscape, update: updateEscape, draw: drawEscape },
  siege: { title: 'Clicker Siege', genre: 'ARENA SURVIVAL', description: 'Survive five escalating waves in an abandoned store. Fight at close range, dodge the swarm and spend smoke bombs when surrounded.', controls: 'Move: D-pad / arrows · A: swing · B: smoke', bestKey: 'field-notes.arcade.siege', create: makeSiege, update: updateSiege, draw: drawSiege },
}

function GameController({ inputRef, onPause, paused, disabled }) {
  function bind(control) {
    return {
      onPointerDown: (event) => { event.preventDefault(); event.currentTarget.setPointerCapture?.(event.pointerId); inputRef.current[control] = true },
      onPointerUp: (event) => { event.preventDefault(); inputRef.current[control] = false },
      onPointerCancel: () => { inputRef.current[control] = false },
      onLostPointerCapture: () => { inputRef.current[control] = false },
    }
  }
  return (
    <div className="nes-controller" aria-label="On-screen game controller" onContextMenu={(event) => event.preventDefault()}>
      <div className="nes-dpad">
        <button type="button" className="nes-key nes-key--up" aria-label="Move up" disabled={disabled} {...bind('up')}>▲</button>
        <button type="button" className="nes-key nes-key--left" aria-label="Move left" disabled={disabled} {...bind('left')}>◀</button>
        <span className="nes-dpad__hub" aria-hidden="true" />
        <button type="button" className="nes-key nes-key--right" aria-label="Move right" disabled={disabled} {...bind('right')}>▶</button>
        <button type="button" className="nes-key nes-key--down" aria-label="Move down" disabled={disabled} {...bind('down')}>▼</button>
      </div>
      <button type="button" className="nes-pause" onClick={onPause} disabled={disabled && !paused} aria-label={paused ? 'Resume game' : 'Pause game'}>{paused ? 'PLAY' : 'PAUSE'}</button>
      <div className="nes-actions">
        <button type="button" className="nes-action nes-action--b" disabled={disabled} aria-label="B button" {...bind('b')}>B</button>
        <button type="button" className="nes-action nes-action--a" disabled={disabled} aria-label="A button" {...bind('a')}>A</button>
      </div>
    </div>
  )
}

function ArcadeGame({ game }) {
  const config = GAMES[game]
  const canvasRef = useRef(null)
  const [initialGame] = useState(() => config.create())
  const gameRef = useRef(initialGame)
  const inputRef = useRef({ left: false, right: false, up: false, down: false, a: false, b: false, previousA: false, previousB: false, aPressed: false, bPressed: false })
  const statusRef = useRef('idle')
  const [status, setStatus] = useState('idle')
  const [hud, setHud] = useState(() => ({ score: initialGame.score, lives: initialGame.lives, level: initialGame.level, message: initialGame.message }))
  const [best, setBest] = useState(() => readBest(config.bestKey))

  const changeStatus = useCallback((next) => { statusRef.current = next; setStatus(next) }, [])
  const syncHud = useCallback(() => { const g = gameRef.current; setHud({ score: g.score, lives: g.lives, level: g.level, message: g.message }) }, [])
  function start() { gameRef.current = config.create(); inputRef.current = { left: false, right: false, up: false, down: false, a: false, b: false, previousA: false, previousB: false, aPressed: false, bPressed: false }; changeStatus('running'); syncHud(); canvasRef.current?.focus() }
  const togglePause = useCallback(() => { if (statusRef.current === 'running') changeStatus('paused'); else if (statusRef.current === 'paused') { changeStatus('running'); canvasRef.current?.focus() } }, [changeStatus])

  useEffect(() => {
    let frame = 0; let last = performance.now(); let hudClock = 0
    function loop(now) {
      const dt = Math.min(.034, Math.max(0, (now - last) / 1000)); last = now
      const input = inputRef.current
      input.aPressed = input.a && !input.previousA; input.bPressed = input.b && !input.previousB
      if (statusRef.current === 'running') {
        config.update(gameRef.current, input, dt)
        hudClock += dt
        if (gameRef.current.over) {
          const score = gameRef.current.score
          const nextStatus = gameRef.current.over === 'won' ? 'won' : 'lost'
          changeStatus(nextStatus)
          setHud({ score, lives: gameRef.current.lives, level: gameRef.current.level, message: nextStatus === 'won' ? 'You made it. The light is still out there.' : 'Run ended. Learn the route and try again.' })
          setBest((oldBest) => { const next = Math.max(oldBest, score); if (next > oldBest) saveBest(config.bestKey, next); return next })
        } else if (hudClock > .12) { syncHud(); hudClock = 0 }
      }
      input.previousA = input.a; input.previousB = input.b
      const ctx = canvasRef.current?.getContext('2d')
      if (ctx) {
        config.draw(ctx, gameRef.current)
        if (statusRef.current !== 'running') {
          ctx.fillStyle = 'rgba(3,8,7,.7)'; ctx.fillRect(0, 0, VIEW_W, VIEW_H)
          const label = statusRef.current === 'idle' ? 'PRESS START' : statusRef.current === 'paused' ? 'PAUSED' : statusRef.current === 'won' ? 'YOU SURVIVED' : 'TRY AGAIN'
          drawText(ctx, label, VIEW_W / 2, 84, '#f0d98f', 'center', 13)
          if (statusRef.current === 'idle') drawText(ctx, config.controls, VIEW_W / 2, 102, '#d6ccb0', 'center', 6)
        }
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    function onKey(event) {
      if ((event.key === 'p' || event.key === 'P' || event.key === 'Escape') && event.type === 'keydown') { event.preventDefault(); togglePause(); return }
      const control = KEYS[event.key]
      if (!control || statusRef.current !== 'running') return
      event.preventDefault(); inputRef.current[control] = event.type === 'keydown'
    }
    function onBlur() { Object.keys(inputRef.current).forEach((key) => { if (typeof inputRef.current[key] === 'boolean') inputRef.current[key] = false }) }
    function onVisibility() { if (document.hidden && statusRef.current === 'running') changeStatus('paused') }
    window.addEventListener('keydown', onKey); window.addEventListener('keyup', onKey); window.addEventListener('blur', onBlur); document.addEventListener('visibilitychange', onVisibility)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKey); window.removeEventListener('blur', onBlur); document.removeEventListener('visibilitychange', onVisibility) }
  }, [changeStatus, config, syncHud, togglePause])

  return (
    <article className="arcade-cabinet">
      <header className="arcade-cabinet__header"><span>{config.genre}</span><h3>{config.title}</h3><p>{config.description}</p></header>
      <div className="arcade-hud" aria-live="polite"><span>LEVEL <b>{hud.level}</b></span><span>SCORE <b>{hud.score}</b></span><span>LIVES <b>{hud.lives}</b></span><span><Trophy size={13} /> BEST <b>{best}</b></span></div>
      <div className="arcade-screen-wrap">
        <canvas ref={canvasRef} className="arcade-screen" width={VIEW_W} height={VIEW_H} tabIndex="0" aria-label={`${config.title} game screen. ${config.controls}`} />
        <span className="arcade-scanlines" aria-hidden="true" />
      </div>
      <p className="arcade-message">{hud.message}</p>
      <p className="arcade-controls-copy">{config.controls} · P: pause</p>
      <GameController inputRef={inputRef} onPause={togglePause} paused={status === 'paused'} disabled={status !== 'running'} />
      <div className="arcade-start-row">
        <button type="button" className="button button--primary" onClick={start}>{status === 'idle' ? <Play size={16} /> : <RotateCcw size={16} />}{status === 'idle' ? 'Start game' : 'Restart'}</button>
        {status === 'running' && <button type="button" className="button button--ghost" onClick={togglePause}><Pause size={16} /> Pause</button>}
      </div>
    </article>
  )
}

const GAME_TABS = [
  { id: 'stealth', label: 'Night Run', sub: 'Top-down stealth' },
  { id: 'escape', label: 'Suburb Escape', sub: 'Side-scroll action' },
  { id: 'siege', label: 'Clicker Siege', sub: 'Arena survival' },
]

export default function MiniGames() {
  const [active, setActive] = useState('stealth')
  return (
    <section className="mini-games section-shell" id="mini-games" aria-labelledby="mini-games-title">
      <div className="mini-games__intro"><span className="section-kicker"><Gamepad2 size={17} /> 8-bit field training</span><h2 id="mini-games-title">The abandoned arcade still has power</h2><p>Three complete pixel adventures built for keyboard, mouse and touch. Every run has lives, levels, scoring and a local high score.</p></div>
      <div className="mini-games__tabs" role="tablist" aria-label="Choose an arcade game">
        {GAME_TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={active === item.id} className={`mini-games__tab ${active === item.id ? 'is-active' : ''}`} onClick={() => setActive(item.id)}><Gamepad2 size={19} /><span><strong>{item.label}</strong><small>{item.sub}</small></span></button>)}
      </div>
      <div className="mini-games__stage" role="tabpanel"><ArcadeGame key={active} game={active} /></div>
    </section>
  )
}
