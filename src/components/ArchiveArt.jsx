import { useId } from 'react'

const ink = '#171815'
const paper = '#e7dfc9'
const assetUrl = (path) => `${import.meta.env.BASE_URL}art/${path}`

const CHARACTER_ATLAS = ['Ellie Williams','Joel Miller','Abby Anderson','Tess Servopoulos','Tommy Miller','Marlene','Dina','Jesse','Lev','Yara','Riley Abel','Sarah Miller','Bill','Frank','Henry Burrell','Sam Burrell','Maria Miller','Owen Moore','Mel','Manny Alvarez','Nora Harris','Isaac Dixon','Jerry Anderson','David','James','Robert','Eugene Linden','Seth','JJ','Anna','Cat']
const ENEMY_ATLAS = ['Runner','Stalker','Clicker','Bloater','Shambler','Rat King','Rat King Stalker','Infected Horde','FEDRA Soldier','Hunter','Silver Lake Cannibal','WLF Soldier','Seraphite Archer','Seraphite Brute','Rattler','Guard Dog','Wild Boar']

function AtlasPortrait({ src, columns, rows, index, label, className, style }) {
  const column = index % columns
  const row = Math.floor(index / columns)
  const x = columns === 1 ? 0 : (column / (columns - 1)) * 100
  const y = rows === 1 ? 0 : (row / (rows - 1)) * 100
  return <div className={`painted-atlas-portrait ${className || ''}`} role="img" aria-label={label} style={{backgroundImage:`url(${src})`,backgroundSize:`${columns * 100}% ${rows * 100}%`,backgroundPosition:`${x}% ${y}%`,...style}} />
}

function useArchiveIds(prefix) {
  const reactId = useId().replace(/:/g, '')
  const id = `${prefix}-${reactId}`
  return {
    title: `${id}-title`,
    grain: `${id}-grain`,
    dots: `${id}-dots`,
    hatch: `${id}-hatch`,
    glow: `${id}-glow`,
    wash: `${id}-wash`,
    clip: `${id}-clip`,
  }
}

function PortraitHair({ variant, accent }) {
  if (variant.includes('braid') || variant.includes('scout')) {
    return (
      <>
        <path d="M113 160c1-50 18-82 48-92 41-13 79 17 80 81-19-24-41-36-65-36-26 0-45 16-63 47Z" fill={ink} />
        <path d="M214 135c25 29 19 54 30 73 8 14 20 14 22 29-16-6-29-1-35-17-8-21-3-47-23-72Z" fill={ink} />
        <path d="M239 202c15 11 19 25 7 34m0-1c14 12 15 26 1 37m0-1c13 9 13 22 0 32" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" />
      </>
    )
  }

  if (variant.includes('long') || variant.includes('medic')) {
    return (
      <>
        <path d="M111 176c-2-65 20-105 66-108 50-3 72 39 66 107-12-29-33-51-66-53-28-2-50 17-66 54Z" fill={ink} />
        <path d="M115 144c-16 35-13 83-26 113 13-5 25-4 37 2 10-31 12-77 19-104Zm123-4c18 31 16 82 30 113-14-5-26-2-38 3-8-30-10-77-21-103Z" fill={ink} />
      </>
    )
  }

  if (variant.includes('leader') || variant.includes('bun')) {
    return (
      <>
        <ellipse cx="208" cy="79" rx="33" ry="28" fill={ink} />
        <path d="M112 158c3-61 31-90 70-89 40 1 64 34 59 91-17-28-37-41-64-41-26 0-48 13-65 39Z" fill={ink} />
        <path d="M133 105c27 11 64 7 88-5" fill="none" stroke={accent} strokeWidth="5" opacity=".7" />
      </>
    )
  }

  if (variant.includes('cropped') || variant.includes('soldier')) {
    return (
      <path d="M116 145c5-53 31-78 67-77 39 1 62 29 59 79-33-23-83-23-126-2Z" fill={ink} />
    )
  }

  return (
    <>
      <path d="M112 163c-3-61 24-95 69-95 45 0 68 35 61 95-12-28-35-45-64-44-28 1-49 16-66 44Z" fill={ink} />
      <path d="M119 124c31 11 70 1 102-20" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" opacity=".55" />
    </>
  )
}

/**
 * Inked dossier portrait. Pass a character object with name, portraitVariant and
 * color, or provide those values directly. Variants such as scout, long-haired,
 * leader, medic, cropped and soldier alter the silhouette.
 */
export function CharacterPortrait({
  character = {},
  name,
  portraitVariant,
  color,
  label,
  className,
  style,
}) {
  const ids = useArchiveIds('character')
  const displayName = name || character.name || 'Unknown survivor'
  const variant = String(portraitVariant || character.portraitVariant || character.variant || 'survivor').toLowerCase()
  const accent = color || character.color || character.accent || '#c86842'
  const isVeteran = variant.includes('veteran') || variant.includes('smuggler') || variant.includes('beard')
  const isYouth = variant.includes('youth') || variant.includes('scout')
  const accessibleLabel = label || `Illustrated dossier portrait of ${displayName}`

  const atlasIndex = CHARACTER_ATLAS.indexOf(displayName)
  if (atlasIndex >= 0) {
    const sheet = Math.floor(atlasIndex / 8) + 1
    return <AtlasPortrait src={assetUrl(`characters-0${sheet}.png`)} columns={4} rows={2} index={atlasIndex % 8} label={`Charcoal and watercolour portrait of ${displayName}`} className={className} style={style} />
  }

  return (
    <svg
      viewBox="0 0 360 440"
      className={className}
      style={{ display: 'block', width: '100%', height: 'auto', ...style }}
      role="img"
      aria-labelledby={ids.title}
    >
      <title id={ids.title}>{accessibleLabel}</title>
      <defs>
        <pattern id={ids.dots} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
          <circle cx="2" cy="2" r="1.35" fill={ink} opacity=".34" />
        </pattern>
        <pattern id={ids.hatch} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
          <path d="M0 1h11M0 7h11" stroke={paper} strokeWidth="1.5" opacity=".28" />
        </pattern>
        <linearGradient id={ids.wash} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} />
          <stop offset=".58" stopColor="#564b3f" />
          <stop offset="1" stopColor="#23241f" />
        </linearGradient>
        <filter id={ids.grain} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="2" seed="8" result="noise" />
          <feColorMatrix in="noise" type="saturate" values="0" result="gray" />
          <feBlend in="SourceGraphic" in2="gray" mode="multiply" />
        </filter>
        <clipPath id={ids.clip}>
          <path d="M25 23 331 9l9 391-304 24Z" />
        </clipPath>
      </defs>

      <path d="M25 23 331 9l9 391-304 24Z" fill={paper} stroke={ink} strokeWidth="7" strokeLinejoin="round" />
      <g clipPath={`url(#${ids.clip})`}>
        <path d="M26 24h315v376H26Z" fill={`url(#${ids.wash})`} opacity=".25" />
        <path d="M-18 318 368 74v68L-4 382Z" fill={accent} opacity=".22" />
        <path d="M26 24h315v376H26Z" fill={`url(#${ids.dots})`} />
        <path d="M31 48c69 12 119-31 195-17 42 7 81 0 117-13M19 383c77-25 139 17 215-9 41-14 76-6 112 8" fill="none" stroke={ink} strokeWidth="3" opacity=".3" />

        <g filter={`url(#${ids.grain})`}>
          <path d="M72 403c5-94 36-150 82-168h51c50 20 80 79 86 168Z" fill={ink} />
          <path d="M126 276c19 19 35 27 55 27s38-10 57-30l18 131H103Z" fill={`url(#${ids.wash})`} />
          <path d="M151 224v39c10 18 49 18 60-1v-43Z" fill="#b5a286" stroke={ink} strokeWidth="7" />
          <path d="M118 160c0-53 26-81 62-81 38 0 64 29 64 82v27c0 54-27 82-64 82-36 0-62-31-62-81Z" fill="#bca98b" stroke={ink} strokeWidth="8" />
          <PortraitHair variant={variant} accent={accent} />

          <path d="M131 177c12-9 24-10 36-2m28 0c12-7 23-6 35 3" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" />
          <path d="M139 188c8 5 16 5 23 0m39 1c7 5 14 5 22-1" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d="M180 185c-3 15-7 27-4 34 4 5 11 5 17 2" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          <path d={isYouth ? 'M160 236c13 4 27 4 40-1' : 'M157 236c14 8 31 8 46-1'} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          {isVeteran && (
            <path d="M137 215c7 37 25 52 44 52 20 0 39-16 48-54-8 17-17 25-28 31-15 9-29 8-43-1-9-6-16-15-21-28Z" fill={ink} opacity=".86" />
          )}
          <path d="M121 209c-13-3-20-14-18-29 2-13 8-18 17-15m124 43c12-4 18-14 16-29-2-12-8-17-16-14" fill="#bca98b" stroke={ink} strokeWidth="6" />
          <path d="M112 308c17 15 38 27 69 30 28-3 52-15 70-31M180 338v66" fill="none" stroke={paper} strokeWidth="5" opacity=".65" />
          <path d="m87 360 59-44m129 43-59-44" fill="none" stroke={`url(#${ids.hatch})`} strokeWidth="25" opacity=".7" />
        </g>

        <path d="M39 56h56M39 67h37M270 363h53M287 375h36" stroke={ink} strokeWidth="5" opacity=".78" />
        <path d="m302 35 16 17-13 21M57 390l-13-18 15-18" fill="none" stroke={accent} strokeWidth="6" />
        <path d="M45 116c22 0 39-16 42-38M313 286c-22 2-37 20-37 42" fill="none" stroke={ink} strokeWidth="2" opacity=".45" />
      </g>
      <path d="M25 23 331 9l9 391-304 24Z" fill="none" stroke={ink} strokeWidth="7" strokeLinejoin="round" />
    </svg>
  )
}

function InfectedHead({ stage, accent }) {
  if (stage === 'clicker' || stage === 'bloater' || stage === 'shambler') {
    return (
      <>
        <path d="M182 139c-26-37-24-72 5-85 23-10 54 4 63 36 8 30-9 62-30 78Z" fill="#7b765b" stroke={ink} strokeWidth="7" />
        <g fill={stage === 'bloater' ? '#766b43' : accent} stroke={ink} strokeWidth="5">
          <path d="M208 118c-41-8-59-29-49-51 9-20 31-18 54 12Z" />
          <path d="M218 111c-14-42-6-69 17-72 21-2 29 19 20 51Z" />
          <path d="M225 118c30-32 56-39 70-21 12 16-2 36-39 49Z" />
          <path d="M211 127c-35 16-55 39-42 57 12 17 36 7 59-24Z" />
          {stage === 'bloater' && <path d="M240 132c39 1 62 14 59 36-3 19-27 23-61 4Z" />}
        </g>
        <path d="M191 136c17 7 37 8 57 2" fill="none" stroke={paper} strokeWidth="4" opacity=".45" />
      </>
    )
  }

  return (
    <>
      <path d="M180 140c-11-46 4-78 36-83 35-5 60 22 58 68-2 42-21 68-51 68-25 0-39-19-43-53Z" fill="#9d8e72" stroke={ink} strokeWidth="8" />
      {stage === 'stalker' && (
        <>
          <path d="M214 70c-19-28-15-47 1-56 17 12 22 30 15 55m18 10c14-27 31-32 44-22-1 22-15 35-40 43" fill={accent} stroke={ink} strokeWidth="5" />
          <path d="M196 112c14-9 27-10 39-2m8 24c9 4 17 3 25-2" fill="none" stroke={ink} strokeWidth="6" />
        </>
      )}
      {stage === 'runner' && (
        <>
          <path d="M179 117c13-43 39-65 74-57 16 4 27 17 32 37-28-11-49-9-68 7-15 13-24 23-38 13Z" fill={ink} />
          <path d="M199 131c11-7 22-7 32 0m12 1c9-5 17-5 25 1" fill="none" stroke={ink} strokeWidth="6" />
          <path d="M216 164c15 9 29 8 43-2" fill="none" stroke={ink} strokeWidth="6" />
        </>
      )}
    </>
  )
}

/** Infected and hostile-faction archive art with stage-specific silhouettes. */
export function EnemyPortrait({
  enemy = {},
  name,
  type,
  color,
  label,
  className,
  style,
}) {
  const ids = useArchiveIds('enemy')
  const displayName = name || enemy.name || 'Unknown threat'
  const rawType = String(type || enemy.type || enemy.kind || 'human').toLowerCase()
  const stage = ['bloater', 'shambler', 'clicker', 'stalker', 'runner'].find((value) => rawType.includes(value)) || 'human'
  const infected = stage !== 'human' || rawType.includes('infected')
  const accent = color || enemy.color || enemy.accent || (infected ? '#c79a45' : '#a54f3b')
  const accessibleLabel = label || `Threat archive illustration of ${displayName}`

  const atlasIndex = ENEMY_ATLAS.indexOf(displayName)
  if (atlasIndex >= 0) {
    const human = atlasIndex >= 8
    return <AtlasPortrait src={assetUrl(human ? 'enemies-human.png' : 'enemies-infected.png')} columns={human ? 3 : 4} rows={human ? 3 : 2} index={human ? atlasIndex - 8 : atlasIndex} label={`Charcoal and watercolour threat study of ${displayName}`} className={className} style={style} />
  }

  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      style={{ display: 'block', width: '100%', height: 'auto', ...style }}
      role="img"
      aria-labelledby={ids.title}
    >
      <title id={ids.title}>{accessibleLabel}</title>
      <defs>
        <radialGradient id={ids.glow} cx="52%" cy="40%" r="62%">
          <stop offset="0" stopColor={accent} stopOpacity=".75" />
          <stop offset=".7" stopColor="#37382f" stopOpacity=".35" />
          <stop offset="1" stopColor="#12130f" stopOpacity="0" />
        </radialGradient>
        <pattern id={ids.dots} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.5" fill={paper} opacity=".28" />
        </pattern>
        <pattern id={ids.hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <path d="M0 1h8" stroke={ink} strokeWidth="2" opacity=".32" />
        </pattern>
        <filter id={ids.grain} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence baseFrequency=".58" numOctaves="2" seed="13" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
        </filter>
        <clipPath id={ids.clip}>
          <path d="m26 35 346-19 11 347-361 22Z" />
        </clipPath>
      </defs>

      <path d="m26 35 346-19 11 347-361 22Z" fill="#252720" stroke={paper} strokeWidth="5" />
      <g clipPath={`url(#${ids.clip})`}>
        <path d="M0 0h400v400H0Z" fill={`url(#${ids.glow})`} />
        <path d="M0 0h400v400H0Z" fill={`url(#${ids.dots})`} />
        <path d="M-22 302 424 76M-27 342 419 116" stroke={accent} strokeWidth="18" opacity=".08" />

        <g filter={`url(#${ids.grain})`}>
          {infected ? (
            <>
              <path d={stage === 'bloater' ? 'M81 376c5-122 46-184 132-188 90-3 127 65 131 188Z' : 'M105 377c9-111 42-169 110-178 66 7 102 67 111 178Z'} fill={ink} />
              <path d={stage === 'bloater' ? 'M103 370c4-91 28-145 76-163l71 1c50 17 71 73 74 162Z' : 'M127 370c7-86 30-137 65-158h48c38 24 57 75 64 158Z'} fill="#77705a" />
              <InfectedHead stage={stage} accent={accent} />
              <path d="M145 270c48 17 94 15 138-7M132 310c59 23 114 21 166-7" fill="none" stroke={`url(#${ids.hatch})`} strokeWidth="28" />
              {stage === 'bloater' && (
                <g fill={accent} stroke={ink} strokeWidth="5" opacity=".9">
                  <path d="m121 242 38-40 26 34-31 53Z" />
                  <path d="m272 220 35 35-17 49-38-43Z" />
                  <path d="m168 320 33-37 32 36-18 53Z" />
                </g>
              )}
              {stage === 'shambler' && (
                <g fill="none" stroke={accent} strokeWidth="4" opacity=".75">
                  <circle cx="112" cy="208" r="19" /><circle cx="312" cy="182" r="26" /><circle cx="91" cy="148" r="8" />
                  <path d="M108 195c21-21 39-28 62-29m119 35c-15 15-25 31-29 50" />
                </g>
              )}
            </>
          ) : (
            <>
              <path d="M81 377c8-109 44-167 112-180h45c70 15 106 74 113 180Z" fill={ink} />
              <path d="M133 368c8-79 27-128 61-151h46c34 22 54 72 63 151Z" fill="#605c50" />
              <path d="M176 184v45c16 20 66 20 81-2v-48Z" fill="#a69378" stroke={ink} strokeWidth="7" />
              <path d="M159 107c6-49 34-75 74-69 40 6 59 38 51 85l-6 31c-8 49-37 70-73 62-34-7-52-39-44-84Z" fill="#a69378" stroke={ink} strokeWidth="8" />
              <path d="M158 119c4-62 38-90 83-80 31 7 49 29 49 64-27-21-52-25-76-14-20 9-34 24-56 30Z" fill={ink} />
              <path d="M178 137c12-6 24-5 35 2m28 5c10-4 20-2 29 4" fill="none" stroke={ink} strokeWidth="6" strokeLinecap="round" />
              <path d="M188 174c21 12 41 11 61-1" fill="none" stroke={ink} strokeWidth="5" />
              <path d="m123 274 53-42 40 53 44-48 55 39" fill="none" stroke={accent} strokeWidth="14" opacity=".62" />
              <path d="M118 317c65 22 128 22 190-2" stroke={`url(#${ids.hatch})`} strokeWidth="32" />
            </>
          )}
        </g>

        <path d="M46 69h72M46 82h44M301 326h55M323 339h33" stroke={paper} strokeWidth="5" opacity=".58" />
        <path d="m43 348 35-37m-15 51 34-37M334 50l-35 37m16-50-34 37" stroke={accent} strokeWidth="5" />
      </g>
      <path d="m26 35 346-19 11 347-361 22Z" fill="none" stroke={ink} strokeWidth="9" />
      <path d="m26 35 346-19 11 347-361 22Z" fill="none" stroke={paper} strokeWidth="3" />
    </svg>
  )
}

/**
 * Comic-card and coin collectible art. The item title is an HTML overlay so it
 * remains crisp and accessible at small mobile sizes.
 */
export function CollectibleArt({
  item = {},
  type,
  name,
  color,
  symbol,
  label,
  className,
  style,
}) {
  const ids = useArchiveIds('collectible')
  const displayName = name || item.name || item.title || 'Archive find'
  const rawType = String(type || item.type || item.category || 'card').toLowerCase()
  const isCoin = rawType.includes('coin')
  const isComic = rawType.includes('comic')
  const accent = color || item.color || item.accent || (isCoin ? '#c89b45' : isComic ? '#d05d3f' : '#4e8d83')
  const mark = symbol || item.symbol || (isCoin ? '★' : isComic ? '⚡' : '◆')
  const accessibleLabel = label || `${isCoin ? 'Coin' : isComic ? 'Comic' : 'Collectible card'}: ${displayName}`

  if (item?.name) {
    const atlasIndex = isComic ? 0 : isCoin ? 2 : 1
    return <div className={`painted-collectible-art ${className || ''}`} role="img" aria-label={accessibleLabel} style={{backgroundImage:`url(${assetUrl('collectibles-watercolour.png')})`,backgroundSize:'400% 100%',backgroundPosition:`${(atlasIndex / 3) * 100}% 0%`,...style}}><span>{displayName}</span></div>
  }

  return (
    <div
      className={className}
      role="img"
      aria-label={accessibleLabel}
      style={{
        position: 'relative',
        display: 'inline-block',
        width: '100%',
        aspectRatio: isCoin ? '1 / 1' : '3 / 4',
        isolation: 'isolate',
        ...style,
      }}
    >
      <svg viewBox={isCoin ? '0 0 320 320' : '0 0 300 400'} aria-hidden="true" focusable="false" style={{ display: 'block', width: '100%', height: '100%' }}>
        <defs>
          <pattern id={ids.dots} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill={ink} opacity=".38" />
          </pattern>
          <pattern id={ids.hatch} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 1h10M0 6h10" stroke={paper} strokeWidth="1.4" opacity=".25" />
          </pattern>
          <radialGradient id={ids.glow} cx="38%" cy="28%" r="70%">
            <stop offset="0" stopColor="#f5e1a5" />
            <stop offset=".42" stopColor={accent} />
            <stop offset="1" stopColor="#5a4428" />
          </radialGradient>
          <linearGradient id={ids.wash} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={accent} />
            <stop offset=".52" stopColor="#33362e" />
            <stop offset="1" stopColor="#171815" />
          </linearGradient>
          <filter id={ids.grain} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence baseFrequency=".65" numOctaves="2" seed="21" result="noise" />
            <feBlend in="SourceGraphic" in2="noise" mode="soft-light" />
          </filter>
        </defs>

        {isCoin ? (
          <g filter={`url(#${ids.grain})`}>
            <circle cx="160" cy="160" r="142" fill={`url(#${ids.glow})`} stroke={ink} strokeWidth="10" />
            <circle cx="160" cy="160" r="122" fill="none" stroke={paper} strokeWidth="5" strokeDasharray="3 9" opacity=".75" />
            <circle cx="160" cy="160" r="99" fill={accent} opacity=".38" stroke={ink} strokeWidth="5" />
            <path d="M160 72 181 130l61 2-48 37 17 60-51-34-51 34 17-60-48-37 61-2Z" fill={paper} stroke={ink} strokeWidth="7" strokeLinejoin="round" />
            <path d="M72 160c0-49 39-88 88-88m88 88c0 49-39 88-88 88" fill="none" stroke={paper} strokeWidth="4" opacity=".5" />
            <g fill={ink} opacity=".35">
              <circle cx="53" cy="160" r="4" /><circle cx="267" cy="160" r="4" /><circle cx="160" cy="53" r="4" /><circle cx="160" cy="267" r="4" />
            </g>
          </g>
        ) : (
          <g filter={`url(#${ids.grain})`}>
            <path d="M19 16h262v368H19Z" fill={paper} stroke={ink} strokeWidth="9" />
            <path d="M31 29h238v310H31Z" fill={`url(#${ids.wash})`} stroke={ink} strokeWidth="5" />
            <path d="M31 29h238v310H31Z" fill={`url(#${ids.dots})`} />
            <path d="M20 265 281 86v65L20 329Z" fill={accent} stroke={ink} strokeWidth="5" opacity=".92" />
            {isComic ? (
              <>
                <path d="M81 293c13-78 35-126 68-143l-13-44 24-52 17 54c31 10 55 57 68 139l-37 47Z" fill={ink} />
                <path d="m161 54 12 63-25-3Z" fill={paper} stroke={ink} strokeWidth="5" />
                <path d="M104 207 55 167l70 14m76 2 59-43-43 77" fill="none" stroke={paper} strokeWidth="8" strokeLinecap="round" />
                <circle cx="165" cy="159" r="27" fill={accent} stroke={paper} strokeWidth="5" />
              </>
            ) : (
              <>
                <path d="M88 297c6-92 30-145 72-154 44 10 66 65 71 154Z" fill={ink} />
                <path d="M122 137c2-46 20-72 49-72 30 0 48 27 48 72-5 46-21 69-49 69-27 0-44-23-48-69Z" fill="#b8a582" stroke={ink} strokeWidth="7" />
                <path d="M122 126c6-43 24-63 54-61 29 2 44 23 44 62-24-18-57-19-98-1Z" fill={ink} />
                <path d="m65 234 39-23m151-7 29-27M58 143l39 14m140-78 25-22" stroke={paper} strokeWidth="7" />
              </>
            )}
            <path d="M31 292h238v47H31Z" fill={`url(#${ids.hatch})`} opacity=".85" />
            <path d="m36 48 43-13m177 273-49 18" stroke={paper} strokeWidth="5" opacity=".6" />
          </g>
        )}
      </svg>

      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: isCoin ? '18%' : '10%',
          right: isCoin ? '18%' : '10%',
          bottom: isCoin ? '12%' : '7%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '.35em',
          minHeight: isCoin ? '18%' : '12%',
          padding: isCoin ? '.3em .55em' : '.4em .55em',
          color: isCoin ? ink : paper,
          background: isCoin ? 'rgba(231, 223, 201, .88)' : ink,
          border: `2px solid ${isCoin ? ink : paper}`,
          boxShadow: `3px 3px 0 ${accent}`,
          fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif',
          fontSize: isCoin ? 'clamp(.55rem, 3vw, .9rem)' : 'clamp(.6rem, 3.5vw, 1rem)',
          lineHeight: 1,
          letterSpacing: '.07em',
          textAlign: 'center',
          textTransform: 'uppercase',
          transform: isCoin ? 'rotate(-2deg)' : 'rotate(-1deg)',
        }}
      >
        <span style={{ color: isCoin ? accent : paper, fontSize: '1.05em' }}>{mark}</span>
        <span>{displayName}</span>
      </span>
    </div>
  )
}

/** A compact field-guide illustration of mycelial spread and infection stages. */
export function FungalDiagram({
  color = '#c89b45',
  secondaryColor = '#82916b',
  label = 'Branching mycelium and fictional infection pathway diagram',
  showLabels = true,
  className,
  style,
}) {
  const ids = useArchiveIds('fungal')

  return (
    <svg
      viewBox="0 0 720 380"
      className={className}
      style={{ display: 'block', width: '100%', height: 'auto', ...style }}
      role="img"
      aria-labelledby={ids.title}
    >
      <title id={ids.title}>{label}</title>
      <defs>
        <pattern id={ids.dots} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.35" fill={ink} opacity=".28" />
        </pattern>
        <pattern id={ids.hatch} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(24)">
          <path d="M0 1h9" stroke={paper} strokeWidth="1.6" opacity=".3" />
        </pattern>
        <linearGradient id={ids.wash} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#31372e" />
          <stop offset=".55" stopColor="#1c1e1a" />
          <stop offset="1" stopColor="#11120f" />
        </linearGradient>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={color} stopOpacity=".85" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.grain} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency=".4" numOctaves="2" seed="34" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" />
        </filter>
      </defs>

      <path d="M18 30 698 14l7 338-687 16Z" fill={`url(#${ids.wash})`} stroke={paper} strokeWidth="5" />
      <path d="M18 30 698 14l7 338-687 16Z" fill={`url(#${ids.dots})`} />
      <path d="M44 320c114-8 173-38 226-93 43-45 88-76 155-83 70-7 139 4 241-74" fill="none" stroke={color} strokeWidth="28" opacity=".09" />

      <g filter={`url(#${ids.grain})`}>
        <g fill="none" stroke={secondaryColor} strokeLinecap="round">
          <path d="M91 273c67 0 107-23 147-67 34-38 66-55 114-53 50 2 83 30 126 26 44-4 75-29 116-74" strokeWidth="9" />
          <path d="M153 254c-34-36-56-68-62-111m96 86c-1-48 12-92 47-131m14 99c42 12 78 7 110-18m-53-27c15-34 35-59 67-77m27 85c34-31 43-67 43-108m46 119c36 11 66 6 92-15m-49-1c10-29 28-51 51-68" strokeWidth="5" />
          <path d="M90 143c-20-24-34-45-39-71m40 71c15-24 25-48 27-77m116 32c-9-27-7-49 8-70m116 151c-9 34-4 67 18 100m-1-101c37 28 61 58 69 93m14-219c23 17 37 39 41 66m99 38c26 19 46 41 55 70" strokeWidth="3" />
        </g>

        <g fill={color} stroke={ink} strokeWidth="4">
          <circle cx="91" cy="273" r="20" />
          <circle cx="238" cy="206" r="23" />
          <circle cx="352" cy="153" r="27" />
          <circle cx="478" cy="179" r="31" />
          <circle cx="594" cy="105" r="37" />
        </g>
        <g fill={paper} opacity=".62">
          <circle cx="86" cy="268" r="5" /><circle cx="232" cy="200" r="6" /><circle cx="344" cy="146" r="7" />
          <circle cx="469" cy="169" r="8" /><circle cx="582" cy="92" r="10" />
        </g>

        <g fill={color} opacity=".6">
          <circle cx="51" cy="72" r="7" /><circle cx="118" cy="66" r="5" /><circle cx="242" cy="28" r="6" />
          <circle cx="372" cy="75" r="8" /><circle cx="438" cy="52" r="6" /><circle cx="537" cy="87" r="5" />
          <circle cx="633" cy="226" r="8" /><circle cx="424" cy="271" r="6" /><circle cx="376" cy="279" r="5" />
        </g>

        <g fill={paper} stroke={ink} strokeWidth="4">
          <path d="M576 96c-18-25-17-48 1-61 17 8 23 25 18 47 7-25 23-36 43-31 4 20-8 37-30 48 25-11 44-5 52 14-12 18-31 22-56 11 17 19 17 38 1 53-21-7-30-23-26-48-10 23-27 32-47 24-2-21 12-37 38-47Z" fill={`url(#${ids.hatch})`} />
          <path d="M456 175c-11-19-8-36 7-47 16 7 21 20 17 38 9-18 23-24 39-17 0 16-10 27-30 34 18-4 31 2 36 18-11 12-25 13-42 3 9 16 6 29-8 38-15-8-19-21-14-38-11 13-24 17-38 8 2-16 13-27 33-31Z" fill={`url(#${ids.hatch})`} />
        </g>
      </g>

      {[91, 238, 352, 478, 594].map((cx, index) => (
        <circle key={cx} cx={cx} cy={[273, 206, 153, 179, 105][index]} r={[34, 39, 44, 49, 57][index]} fill={`url(#${ids.glow})`} opacity=".28" />
      ))}

      {showLabels && (
        <g fill={paper} fontFamily="Arial Narrow, Arial, sans-serif" fontWeight="700" letterSpacing="1.5">
          <g transform="translate(56 320)">
            <path d="M0-11h72" stroke={paper} strokeWidth="2" />
            <text y="8" fontSize="13">EXPOSURE</text>
          </g>
          <g transform="translate(196 267)">
            <path d="M0-11h84" stroke={paper} strokeWidth="2" />
            <text y="8" fontSize="13">COLONISE</text>
          </g>
          <g transform="translate(319 214)">
            <path d="M0-11h75" stroke={paper} strokeWidth="2" />
            <text y="8" fontSize="13">SPREAD</text>
          </g>
          <g transform="translate(439 247)">
            <path d="M0-11h85" stroke={paper} strokeWidth="2" />
            <text y="8" fontSize="13">ADAPTATION</text>
          </g>
          <g transform="translate(556 199)">
            <path d="M0-11h89" stroke={paper} strokeWidth="2" />
            <text y="8" fontSize="13">FRUITING</text>
          </g>
        </g>
      )}

      <path d="M39 53h109M39 65h68M618 326h62M643 338h37" stroke={paper} strokeWidth="4" opacity=".55" />
      <path d="m36 338 28-29m601-263-30 32" stroke={color} strokeWidth="6" />
      <path d="M18 30 698 14l7 338-687 16Z" fill="none" stroke={ink} strokeWidth="10" />
      <path d="M18 30 698 14l7 338-687 16Z" fill="none" stroke={paper} strokeWidth="3" />
    </svg>
  )
}
