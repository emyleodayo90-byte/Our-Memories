
// ==========================================================================
// 1. DEDICATED IMAGE CONFIGURATION MATRIX ARRAY
// ==========================================================================
const images = [
    "image/photo1.jpg",  
    "image/photo2.jpg",  
    "image/photo3.jpg",  
    "image/photo4.jpg",  
    "image/photo5.jpg",  
    "image/photo6.jpg",  
    "image/photo7.jpg",  
    "image/photo8.jpg",  
    "image/photo9.jpg",  
    "image/photo10.jpg",  
    "image/photo11.jpg",  
    "image/photo12.jpg",
    "image/photo13.jpg",
    "image/photo14.jpg",
    "image/photo15.jpg",
    "image/photo16.jpg",
    "image/photo17.jpg",
    "image/photo18.jpg",
    "image/photo19.jpg",
    "image/photo20.jpg",
    "image/photo21.jpg",
    "image/photo22.jpg",
    "image/photo23.jpg",
    "image/photo24.jpg",
    "image/photo25.jpg",
    "image/photo26.jpg",
    "image/photo27.jpg",
    "image/photo28.jpg",
    "image/photo29.jpg",
    "image/photo30.jpg",
    "image/photo31.jpg",
    "image/photo32.jpg",
    "image/photo33.jpg",
    "image/photo34.jpg",
    "image/photo35.jpg",
    "image/photo36.jpg",
    "image/photo37.jpg",
    "image/photo38.jpg",
    "image/photo39.jpg",
    "image/photo40.jpg",
    "image/photo41.jpg",
    "image/photo42.jpg",
    "image/photo43.jpg",
    "image/photo44.jpg",
    "image/photo45.jpg",
    "image/photo46.jpg",
    "image/photo47.jpg",
    "image/photo48.jpg",
    "image/photo49.jpg",
    "image/photo50.jpg",
    "image/photo51.jpg",
    "image/photo52.jpg",
    "image/photo53.jpg",
    "image/photo54.jpg",
    "image/photo55.jpg",
    "image/photo56.jpg",
    "image/photo57.jpg",
    "image/photo58.jpg",
    "image/photo59.jpg",
    "image/photo60.jpg",
    "image/photo61.jpg",
    "image/photo62.jpg",
    "image/photo63.jpg",
    "image/photo64.jpg",
    "image/photo65.jpg",
    "image/photo66.jpg",
    "image/photo67.jpg",
    "image/photo68.jpg",
    "image/photo69.jpg",
    "image/photo70.jpg",
    "image/photo71.jpg",
    "image/photo72.jpg",
    "image/photo73.jpg",
    "image/photo74.jpg",
    "image/photo75.jpg",

];
 

// Structural DOM Cache Mappings
const heroView = document.getElementById('hero-view');
const envelopeScreen = document.getElementById('envelope-screen');
const envelope = document.getElementById('envelope');
const galleryView = document.getElementById('gallery-view');
const galleryGrid = document.getElementById('gallery-grid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

let currentActivePhotoIndex = 0;

// ==========================================================================
// 2. INTERACTIVE NAVIGATION FLOW PIPELINES
// ==========================================================================

// Open Envelope Overlay Screen
document.getElementById('btn-open').addEventListener('click', () => {
    envelopeScreen.classList.add('active');
});

// Run Envelope Unwrapping Opening Sequence Animation
envelope.addEventListener('click', () => {
    envelope.classList.add('open');
    
    // Smooth timing execution transit sequence mapping
    setTimeout(() => {
        envelopeScreen.classList.remove('active');
        heroView.classList.add('hidden');
        galleryView.classList.add('active');
    }, 1500); 
});

// Structural Back Transition Handler Restoration
document.getElementById('btn-close').addEventListener('click', () => {
    galleryView.classList.remove('active');
    envelope.classList.remove('open');
    heroView.classList.remove('hidden');
});

// ==========================================================================
// 3. PHOTO GALLERY COMPILE MATRIX ENGINE (With Staggered Delay)
// ==========================================================================
function assemblePhotoGalleryCards() {
    images.forEach((url, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        // Staggered layout entrance structural engine optimization calculation logic
        item.style.transitionDelay = `${index * 0.04}s`;
        
        const img = document.createElement('img');
        img.src = url;
        img.alt = `Premium Botanical Amethyst Frame Portfolio Asset N° ${index + 1}`;
        img.loading = 'lazy'; // Performant architectural image loading enhancement rule

        item.appendChild(img);
        galleryGrid.appendChild(item);

        // Click Routing Handler Mapping Rule
        item.addEventListener('click', () => targetLightboxContext(index));
    });
}

// ==========================================================================
// 4. FULLSCREEN LIGHTBOX NAVIGATION SYSTEM
// ==========================================================================
function targetLightboxContext(index) {
    currentActivePhotoIndex = index;
    lightboxImg.src = images[currentActivePhotoIndex];
    lightbox.classList.add('active');
}

function processNavigationStep(offsetStep) {
    currentActivePhotoIndex += offsetStep;
    
    // Bounds wrapping handling algorithms
    if (currentActivePhotoIndex >= images.length) currentActivePhotoIndex = 0;
    if (currentActivePhotoIndex < 0) currentActivePhotoIndex = images.length - 1;
    
    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        lightboxImg.src = images[currentActivePhotoIndex];
        lightboxImg.style.opacity = '1';
    }, 120);
}

// Global Lightbox Interface Hook Connectors
const dismissLightboxWindow = () => lightbox.classList.remove('active');
document.getElementById('box-close').addEventListener('click', dismissLightboxWindow);
document.getElementById('box-next').addEventListener('click', () => processNavigationStep(1));
document.getElementById('box-prev').addEventListener('click', () => processNavigationStep(-1));

// Overlay Layer Dismiss Verification Layer
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) dismissLightboxWindow();
});

// Native Structural Physical Keyboard Handlers
window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') dismissLightboxWindow();
    if (e.key === 'ArrowRight') processNavigationStep(1);
    if (e.key === 'ArrowLeft') processNavigationStep(-1);
});

// ==========================================================================
// 5. MATH VECTOR SYSTEMS: FLUID PARTICLES & PETAL ENGINE
// ==========================================================================
const canvas = document.getElementById('canvas-ambient');
const ctx = canvas.getContext('2d');
let particlesArray = [];

function adjustCanvasViewportLifecycle() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', adjustCanvasViewportLifecycle);
adjustCanvasViewportLifecycle();

// Object Class Blueprint Template Matrix Modelling
class FloatingFlowerPetal {
    constructor() {
        this.resetCoordinates();
        this.y = Math.random() * canvas.height; // Distribute particles across screen heights initially
    }

    resetCoordinates() {
        this.x = Math.random() * canvas.width;
        this.y = -30;
        this.size = Math.random() * 8 + 6;
        this.speedX = Math.random() * 1.2 - 0.6;
        this.speedY = Math.random() * 0.8 + 0.7;
        this.oscillationWave = Math.random() * 40;
        this.opacity = Math.random() * 0.45 + 0.2;
        this.angleRotation = Math.random() * 360;
        this.spinRateVelocity = Math.random() * 1.5 - 0.75;
    }

    updatePhysics() {
        this.x += this.speedX + Math.sin(this.oscillationWave * 0.02) * 0.5;
        this.y += this.speedY;
        this.angleRotation += this.spinRateVelocity;
        this.oscillationWave++;

        // Recycling system bounds calculation monitoring hooks
        if (this.y > canvas.height + 25 || this.x > canvas.width + 25 || this.x < -25) {
            this.resetCoordinates();
        }
    }

    drawGraphicLayer() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.angleRotation * Math.PI) / 180);
        
        ctx.fillStyle = `rgba(199, 125, 255, ${this.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(224, 170, 255, 0.4)";

        // Vector mapping rendering computations for custom petal curves paths
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size, -this.size / 2, -this.size, this.size, 0, this.size * 1.6);
        ctx.bezierCurveTo(this.size, this.size, this.size, -this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

function initializeSystemEmitters() {
    particlesArray = [];
    const contextCountThreshold = window.innerWidth < 768 ? 20 : 55;
    for (let i = 0; i < contextCountThreshold; i++) {
        particlesArray.push(new FloatingFlowerPetal());
    }
}

function mainRenderLoopEngine() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].updatePhysics();
        particlesArray[i].drawGraphicLayer();
    }
    requestAnimationFrame(mainRenderLoopEngine);
}

// Execution Engine Start Sequence
assemblePhotoGalleryCards();
initializeSystemEmitters();
mainRenderLoopEngine();

// ==========================================================================
// BACKGROUND MUSIC CONTROLLER (PLAY / PAUSE)
// ==========================================================================
const bgMusic = document.getElementById('bg-music');
const btnMusic = document.getElementById('btn-music');

btnMusic.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        btnMusic.innerHTML = "⏸️ Pause Music";
        btnMusic.style.background = "rgba(157, 78, 221, 0.6)"; // Linisin ang unahan ng rgba
    } else {
        bgMusic.pause();
        btnMusic.innerHTML = "🎵 Play Music";
        btnMusic.style.background = "rgba(36, 0, 70, 0.5)"; // Linisin din ang unahan nito
    }
});