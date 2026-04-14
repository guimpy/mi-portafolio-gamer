import * as THREE from 'https://esm.sh/three';
// Importación del cargador de modelos (Descomentar cuando vayas a cargar tu propio modelo)
// import { GLTFLoader } from 'https://esm.sh/three/examples/jsm/loaders/GLTFLoader.js';

// Configuración básica de la escena
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

// Añadir niebla para dar profundidad al fondo oscuro
scene.fog = new THREE.FogExp2(0x0a0a0f, 0.002);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
container.appendChild(renderer.domElement);

// --- LUCES ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0x00f2fe, 2);
pointLight.position.set(5, 5, 5);
scene.add(pointLight);

const pointLight2 = new THREE.PointLight(0x4facfe, 2);
pointLight2.position.set(-5, -5, -5);
scene.add(pointLight2);

// --- MODELOS 3D ---

/* 
  =============================================================================
  INSTRUCCIONES PARA EL PROFE / ALUMNO:
  =============================================================================
  Para cargar tu modelo hecho en Blender, primero expórtalo como formato .glb o .gltf.
  Guarda el archivo en la misma carpeta que este proyecto (por ejemplo "mi_modelo.glb").
  Luego, borra o comenta la sección "MODELOS DE EJEMPLO" y descomenta el siguiente bloque:
  
  const loader = new GLTFLoader();
  loader.load('mi_modelo.glb', function(gltf) {
      const model = gltf.scene;
      // Puedes escalar y posicionar tu modelo así:
      model.scale.set(1.5, 1.5, 1.5);
      model.position.set(0, 0, 0);
      scene.add(model);
      
      // Si quieres animarlo, guárdalo en una variable global y rótalo en la función animate()
  }, undefined, function(error) {
      console.error('Hubo un error cargando el modelo', error);
  });
  =============================================================================
*/

// --- MODELOS DE EJEMPLO (GEOMETRÍAS PROCEDURALES) ---
// Como marcador de posición hasta que cargues el tuyo desde Blender
const geometryGroup = new THREE.Group();

// Materiales básicos del escritorio gamer
const deskMaterial = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.7 });
const legMaterial = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.2 });
const screenMaterial = new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0x00f2fe, emissiveIntensity: 0.3 });
const screenBackMaterial = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9 });
const pcMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, metalness: 0.5 });
const rgbMaterial = new THREE.MeshStandardMaterial({ color: 0xff0055, emissive: 0xff00aa, emissiveIntensity: 0.9 });

// Mesa (Tablero)
const topDesk = new THREE.Mesh(new THREE.BoxGeometry(4, 0.1, 2), deskMaterial);
topDesk.position.y = 1.5;
geometryGroup.add(topDesk);

// Tira LED bordeando la mesa
const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(4.05, 0.02, 2.05), new THREE.MeshStandardMaterial({ emissive: 0x4facfe, emissiveIntensity: 0.8, transparent: true, opacity: 0.9 }));
ledStrip.position.y = 1.49;
geometryGroup.add(ledStrip);

// Patas
const legGeo = new THREE.BoxGeometry(0.2, 1.5, 0.2);
const positions = [
    [-1.8, 0.75, -0.8], [1.8, 0.75, -0.8], 
    [-1.8, 0.75, 0.8], [1.8, 0.75, 0.8]
];
positions.forEach(pos => {
    const leg = new THREE.Mesh(legGeo, legMaterial);
    leg.position.set(...pos);
    geometryGroup.add(leg);
});

// Monitor principal
const monitorGroup = new THREE.Group();
const screen = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 0.05), screenMaterial);
const screenBack = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.02, 0.04), screenBackMaterial);
screenBack.position.z = -0.05;
const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), legMaterial);
monitorStand.position.set(0, -0.5, -0.1);
const monitorBase = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 0.3), legMaterial);
monitorBase.position.set(0, -0.65, -0.05);

monitorGroup.add(screen, screenBack, monitorStand, monitorBase);
monitorGroup.position.set(0, 2.2, -0.5);
// Girar un poco el monitor
monitorGroup.rotation.x = -0.05;
geometryGroup.add(monitorGroup);

// CPU Torre de PC Gamer
const pcTower = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 1.6), pcMaterial);
pcTower.position.set(1.4, 2.1, -0.1);
// Cristal templado
const pcGlass = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.0, 1.5), new THREE.MeshStandardMaterial({ color: 0x000, transparent: true, opacity: 0.6, roughness: 0.1, metalness: 0.5 }));
pcGlass.position.set(1.4, 2.1, -0.1);
// Ventilador RGB Superior
const pcRgbFan = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 16), rgbMaterial);
pcRgbFan.rotation.z = Math.PI / 2;
pcRgbFan.position.set(1.01, 2.3, 0.2);
// Ventilador RGB Inferior
const pcRgbFan2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 16), rgbMaterial);
pcRgbFan2.rotation.z = Math.PI / 2;
pcRgbFan2.position.set(1.01, 1.8, 0.2);
geometryGroup.add(pcTower, pcGlass, pcRgbFan, pcRgbFan2);

// Teclado
const keyboard = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.3), new THREE.MeshStandardMaterial({ color: 0x111, emissive: 0x00f2fe, emissiveIntensity: 0.4 }));
keyboard.position.set(-0.2, 1.55, 0.4);
geometryGroup.add(keyboard);

// Ratón
const mouse = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.18), new THREE.MeshStandardMaterial({ color: 0x050505, emissive: 0xff0055, emissiveIntensity: 0.4 }));
mouse.position.set(0.4, 1.55, 0.4);
geometryGroup.add(mouse);

// --- SILLA GAMER ---
const chairGroup = new THREE.Group();
const chairMaterial = new THREE.MeshStandardMaterial({ color: 0x0f0f0f, roughness: 0.9, metalness: 0.1 });
const chairAccent = new THREE.MeshStandardMaterial({ color: 0xff0055, emissive: 0xff00aa, emissiveIntensity: 0.4 });

// Asiento
const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.2, 1.2), chairMaterial);
seat.position.set(0, 0.8, 1.6);
// Respaldo
const backrest = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.5, 0.2), chairMaterial);
backrest.position.set(0, 1.6, 2.1);
// Detalles RGB en el respaldo
const rgbStripe1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.4, 0.22), chairAccent);
rgbStripe1.position.set(-0.4, 1.6, 2.1);
const rgbStripe2 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.4, 0.22), chairAccent);
rgbStripe2.position.set(0.4, 1.6, 2.1);
// Reposabrazos
const armrestGeom = new THREE.BoxGeometry(0.2, 0.1, 0.8);
const armrestL = new THREE.Mesh(armrestGeom, chairMaterial);
armrestL.position.set(-0.7, 1.1, 1.6);
const armrestR = new THREE.Mesh(armrestGeom, chairMaterial);
armrestR.position.set(0.7, 1.1, 1.6);
// Base cilíndrica y "ruedas"
const basePole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.8, 16), legMaterial);
basePole.position.set(0, 0.4, 1.6);
const baseStar = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.1, 5), legMaterial);
baseStar.position.set(0, 0.05, 1.6);

chairGroup.add(seat, backrest, rgbStripe1, rgbStripe2, armrestL, armrestR, basePole, baseStar);
// Rotar ligeramente la silla para que parezca natural
chairGroup.rotation.y = -0.15;
geometryGroup.add(chairGroup);

// Ajustar todo el escritorio
geometryGroup.scale.set(1.0, 1.0, 1.0); // Más grande como pediste
geometryGroup.position.y = -1.8; // Bajar un poco más para centrar altura
scene.add(geometryGroup);

// Posicionar la cámara
camera.position.z = 8.5; // Alejar un pelín la cámara para que quepa todo el escritorio + silla
camera.position.y = 2.5; // Vista ligeramente desde arriba
camera.lookAt(0, 0, 0);

geometryGroup.position.x = 0; // Más centrado (antes estaba a la derecha)

// --- ANIMACIÓN ---
// Obtenemos el scroll para interactuar con la cámara/modelo
let scrollY = window.scrollY;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();

    // Movimiento fluido del escritorio "Flotando"
    geometryGroup.position.y = -1.8 + Math.sin(elapsedTime * 1.5) * 0.1;
    
    // Rotación suave de exhibición: Al estar centrado, lo rotamos para que se vea el perfil de la silla y el monitor
    geometryGroup.rotation.y = Math.sin(elapsedTime * 0.4) * 0.4 - 0.5;

    // Reactividad al Scroll
    camera.position.y = 2 - (scrollY * 0.005);
    camera.lookAt(0, 0, 0);
    
    renderer.render(scene, camera);
}

animate();

// --- RESIZE RESPONSE ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
