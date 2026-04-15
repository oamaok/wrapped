import { createNoise2D } from 'simplex-noise'

const backgroundCanvas = document.querySelector(
  '#background'
) as HTMLCanvasElement

const context = backgroundCanvas.getContext('2d')!
let scale = Math.min(window.innerHeight, window.innerWidth)

const onResize = () => {
  scale = Math.min(window.innerHeight, window.innerWidth)
  backgroundCanvas.width = window.innerWidth
  backgroundCanvas.height = window.innerHeight
}

onResize()

window.addEventListener('resize', onResize)

const createSmoothNoiseInTime = (speed = 1.0) => {
  const randomStart = Math.random() * 10000
  const noise = createNoise2D()
  return () => {
    return (
      noise(0, randomStart + performance.now() * 0.00001 * speed) * 0.5 + 0.5
    )
  }
}

const NUM_ENTITIES = 42
const entities = Array(NUM_ENTITIES)
  .fill(null)
  .map((_, i) => ({
    pos: {
      x: createSmoothNoiseInTime(0.7),
      y: (() => {
        const noise = createSmoothNoiseInTime(0.7)
        const offset = Math.random()
        return () => noise() + offset
      })(),
    },

    depth: 2 + Math.random() * 10,

    colorShift: createSmoothNoiseInTime(),
  }))

const entitySizes = Array(NUM_ENTITIES / 2)
  .fill(null)
  .map(() => createSmoothNoiseInTime(3))

const getEntitySize = (index: number) => {
  return entitySizes[Math.floor(index / 2)]!()
}

const getSize = (x: number) => (0.2 + x * 3.2) * (80.0 + scale / 30)

const render = () => {
  context.globalCompositeOperation = 'source-over'
  context.fillStyle = '#000'
  context.fillRect(0, 0, window.innerWidth, window.innerHeight)

  context.globalCompositeOperation = 'lighter'

  let numEntities = NUM_ENTITIES
  if (window.innerWidth < 1200) numEntities = 24
  if (window.innerWidth < 800) numEntities = 20

  const maxSize = getSize(1)
  for (let i = 0; i < numEntities; i++) {
    const entity = entities[i]!
    const padding = -maxSize

    const x = entity.pos.x() * (window.innerWidth - padding * 2) + padding
    let y = entity.pos.y() * (window.innerHeight - padding * 2)
    y -= document.documentElement.scrollTop / entity.depth
    y %= window.innerHeight - padding * 2
    y += window.innerHeight - padding * 2
    y %= window.innerHeight - padding * 2
    y += padding

    const rawSize = getEntitySize(i)
    const size = getSize(rawSize)

    const color = i * 120 + (entity.colorShift() * 50 + 45)
    const gradient = context.createRadialGradient(x, y, 0, x, y, size)
    gradient.addColorStop(0, `hsl(${color} 100% 50% / ${0.8 * rawSize})`)
    gradient.addColorStop(0.5, `hsl(${color} 100% 50% / 0.2)`)
    gradient.addColorStop(0.7, `hsl(${color} 100% 50% / 0.1)`)
    gradient.addColorStop(0.9, `hsl(${color} 100% 50% / 0.03)`)
    gradient.addColorStop(1, `hsl(${color} 100% 50% / 0)`)

    const path = context.beginPath()
    context.arc(x, y, size, 0, Math.PI * 2)
    context.fillStyle = gradient
    context.fill()
  }
}

const update = () => {}

const loop = () => {
  render()
  requestAnimationFrame(loop)
}

loop()
