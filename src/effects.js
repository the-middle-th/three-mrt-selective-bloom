import { Fn, screenUV, float, time } from 'three/tsl'

export const vignetteGrain = Fn(([color, intensity = 0.4, grainAmount = 0.05]) => {
  const suv = screenUV
  const dist = suv.sub(0.5).length()
  const vignette = float(1).sub(dist.mul(intensity).smoothstep(0.3, 0.8))

  const grain = float(screenUV.x).mul(12.9898)
    .add(screenUV.y.mul(78.233))
    .add(time.mul(10))
    .sin()
    .mul(43758.5453)
    .fract()
    .sub(0.5)
    .mul(grainAmount)

  return color.mul(vignette).add(grain)
})
