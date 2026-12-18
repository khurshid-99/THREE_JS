import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("canvas");

// SCENE
const scene = new THREE.Scene();

// CAMERA

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.01,
  100,
);

camera.position.z = 5;

// MESH

const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshBasicMaterial({ color: 0xff00ff });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

// RENDERER
const renderer = new THREE.WebGLRenderer({ canvas });

const controls = new OrbitControls(camera, renderer.domElement);

renderer.setSize(window.innerWidth, window.innerHeight);

// ORBITCONTROLS

controls.update();
const animate = () => {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  cube.rotation.z += 0.01;

  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
};

animate();
