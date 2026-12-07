import * as THREE from 'three/webgpu'
import { pass, mrt, output, emissive, normalView, directionToColor } from 'three/tsl'
import { bloom } from 'three/addons/tsl/display/BloomNode.js'

const renderer = new THREE.WebGPURenderer({ antialias: false })
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
renderer.setSize(innerWidth, innerHeight)
renderer.toneMapping = THREE.ACESFilmicToneMapping
document.body.appendChild(renderer.domElement)
await renderer.init()

const scene = new THREE.Scene()
scene.background = new THREE.Color(0x111111)

const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100)
camera.position.set(0, 1.5, 4)

// Lights
scene.add(new THREE.AmbientLight(0x404040))
const dirLight = new THREE.DirectionalLight(0xffffff, 2)
dirLight.position.set(5, 5, 5)
scene.add(dirLight)

// Objects
const geo = new THREE.TorusKnotGeometry(0.6, 0.2, 128, 32)
const matGlow = new THREE.MeshStandardNodeMaterial({
  color: 0x222222,
  emissive: 0x00aaff,
  emissiveIntensity: 3,
  roughness: 0.3,
  metalness: 0.1
})
const knot = new THREE.Mesh(geo, matGlow)
scene.add(knot)

const matPlain = new THREE.MeshStandardNodeMaterial({
  color: 0x888888,
  roughness: 0.6,
  metalness: 0.2
})
const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), matPlain)
sphere.position.set(-2, 0, 0)
scene.add(sphere)

const cube = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), matPlain)
cube.position.set(2, 0, 0)
scene.add(cube)

// Floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardNodeMaterial({ color: 0x333333, roughness: 0.8 })
)
floor.rotation.x = -Math.PI / 2
floor.position.y = -1.5
scene.add(floor)

// --- MRT Post-processing ---
const renderPipeline = new THREE.RenderPipeline(renderer)
const scenePass = pass(scene, camera)

scenePass.setMRT(mrt({
  output,
  emissive,
  normal: directionToColor(normalView)
}))

// Optional: lower precision on normal attachment
const normalTex = scenePass.getTexture('normal')
if (normalTex) normalTex.type = THREE.UnsignedByteType

const colorTex = scenePass.getTextureNode('output')
const emissiveTex = scenePass.getTextureNode('emissive')

const bloomPass = bloom(emissiveTex, 1.4, 0.35, 0.0)
renderPipeline.outputNode = colorTex.add(bloomPass)

function onResize() {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)
}
addEventListener('resize', onResize)

renderer.setAnimationLoop((t) => {
  knot.rotation.y = t * 0.0005
  knot.rotation.x = t * 0.0002
  renderPipeline.render()
})

console.log('MRT selective bloom demo running — WebGPU path')
