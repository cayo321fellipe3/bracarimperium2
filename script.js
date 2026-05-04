// 1. MOTOR 3D (Fundo de Partículas)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas-3d'), alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const particlesGeo = new THREE.BufferGeometry();
const pCount = 2000;
const posArray = new Float32Array(pCount * 3);

for(let i=0; i < pCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 10;
}
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({ size: 0.005, color: 0xd4af37 });
const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
scene.add(particlesMesh);
camera.position.z = 3;

function animate() {
    requestAnimationFrame(animate);
    particlesMesh.rotation.y += 0.001;
    renderer.render(scene, camera);
}
animate();

// 2. CURSOR MOUSE
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// 3. CATALOGO COM FOTOS REAIS
const CARROS = [
    { nome: "Porsche 911 GT3 RS", preco: "R$ 2.100.000", img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" },
    { nome: "Lamborghini Aventador SVJ", preco: "R$ 4.800.000", img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800" },
    { nome: "Ferrari SF90 Stradale", preco: "R$ 6.200.000", img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800" },
    { nome: "McLaren 720S", preco: "R$ 3.200.000", img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800" },
    { nome: "Aston Martin Valkyrie", preco: "R$ 18.500.000", img: "https://images.unsplash.com/photo-1603584173870-7f37fe4eac4f?w=800" },
    { nome: "Rolls-Royce Spectre", preco: "R$ 5.900.000", img: "https://images.unsplash.com/photo-1631215333159-8664684b069d?w=800" },
    { nome: "Bugatti Chiron Sport", preco: "R$ 29.000.000", img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800" },
    { nome: "Mercedes-AMG ONE", preco: "R$ 16.000.000", img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800" },
    { nome: "Bentley Batur", preco: "R$ 10.500.000", img: "https://images.unsplash.com/photo-1621359953476-b16299ca2761?w=800" },
    { nome: "Audi R8 V10 Performance", preco: "R$ 1.500.000", img: "https://images.unsplash.com/photo-1606152424101-ad2f9a287bd6?w=800" }
];

const grid = document.getElementById('car-display');
CARROS.forEach(car => {
    grid.innerHTML += `
        <div class="car-card">
            <img src="${car.img}" alt="${car.nome}">
            <div class="car-info">
                <p style="color: #666; font-size: 0.7rem; letter-spacing: 2px;">EDITION 2026</p>
                <h3>${car.nome}</h3>
                <p class="price">${car.preco}</p>
                <button class="btn-signin" style="width:100%; margin-top:20px" onclick="openModal()">RESERVAR</button>
            </div>
        </div>
    `;
});

// 4. FUNÇÕES MODAL E TABS
function openModal() { document.getElementById('modal-auth').style.display = 'flex'; }
function closeModal() { document.getElementById('modal-auth').style.display = 'none'; }

function switchTab(type) {
    document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
    document.querySelectorAll('.modal-tabs button').forEach(b => b.classList.remove('active'));
    
    if(type === 'login') {
        document.getElementById('form-login').classList.add('active');
        document.getElementById('tab-login').classList.add('active');
    } else {
        document.getElementById('form-reg').classList.add('active');
        document.getElementById('tab-reg').classList.add('active');
    }
}

function scrollToId(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}