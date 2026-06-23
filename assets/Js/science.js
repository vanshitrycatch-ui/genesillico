// // section 1 js
// const canvas = document.getElementById('science-page-section-1-network-canvas');
// const ctx = canvas.getContext('2d');

// let width, height, centerX, centerY;
// let dpr = window.devicePixelRatio || 2;
// let maxDistance = 240;

// function resize() {
//     width = canvas.offsetWidth;
//     height = canvas.offsetHeight;

//     canvas.width = width * dpr;
//     canvas.height = height * dpr;
//     ctx.scale(dpr, dpr);

//     const hubRect = document.querySelector('.science-page-section-1-hub-center').getBoundingClientRect();
//     const canvasRect = canvas.getBoundingClientRect();

//     centerX = (hubRect.left - canvasRect.left) + hubRect.width / 2;
//     centerY = (hubRect.top - canvasRect.top) + hubRect.height / 2;

//     maxDistance = Math.min(180, Math.min(width, height) * 0.38);
// }

// window.addEventListener('resize', resize);

// const NODE_LABELS = [
//     { label: "NGS", color: "#a855f7" },
//     { label: "Guidelines", color: "#10b981" },
//     { label: "EHR", color: "#22d3ee" },
//     { label: "EHR", color: "#10b981" },
//     { label: "WSI", color: "#22d3ee" },
//     { label: "IoT Vitals", color: "#a855f7" },
//     { label: "Pathology", color: "#10b981" },
//     { label: "ctDNA", color: "#a855f7" },
//     { label: "Literature", color: "#22d3ee" },
//     { label: "Clinical Notes", color: "#10b981" },
//     { label: "DICOM Imaging", color: "#a855f7" },
//     { label: "Labs", color: "#22d3ee" }
// ];

// // class HexNode {
// //     constructor(data) {
// //         this.label = data.label;
// //         this.color = data.color;
// //         this.angle = data.angle;
// //         this.distanceOffset = 0;
// //         this.pulse = Math.random() * Math.PI * 2;
// //         this.pulseSpeed = 0.015 + Math.random() * 0.015;
// //     }

// //     update() {
// //         this.pulse += this.pulseSpeed;
// //         const dynamicDistance = maxDistance + this.distanceOffset + Math.sin(this.pulse) * 6;
// //         this.x = centerX + Math.cos(this.angle) * dynamicDistance;
// //         this.y = centerY + Math.sin(this.angle) * dynamicDistance;
// //     }

// //     draw() {
// //         const size = window.innerWidth <= 500 ? 22 : 28;

// //         ctx.beginPath();
// //         ctx.moveTo(centerX, centerY);
// //         ctx.lineTo(this.x, this.y);
// //         ctx.strokeStyle = `${this.color}22`;
// //         ctx.setLineDash([2, 4]);
// //         ctx.stroke();
// //         ctx.setLineDash([]);

// //         ctx.beginPath();
// //         for (let i = 0; i < 6; i++) {
// //             const a = (Math.PI / 3) * i;
// //             const hx = this.x + Math.cos(a) * size;
// //             const hy = this.y + Math.sin(a) * size;
// //             if (i === 0) ctx.moveTo(hx, hy);
// //             else ctx.lineTo(hx, hy);
// //         }
// //         ctx.closePath();

// //         ctx.fillStyle = `${this.color}1e`;
// //         ctx.fill();
// //         ctx.strokeStyle = `${this.color}aa`;
// //         ctx.lineWidth = 1.5;
// //         ctx.stroke();

// //         ctx.fillStyle = "#ffffff";
// //         ctx.font = window.innerWidth <= 500 ? "600 8px 'Inter', sans-serif" : "600 9px 'Inter', sans-serif";
// //         ctx.textAlign = "center";
// //         ctx.textBaseline = "middle";

// //         if (this.label.includes(" ")) {
// //             const words = this.label.split(" ");
// //             ctx.fillText(words[0], this.x, this.y - 5);
// //             ctx.fillText(words[1], this.x, this.y + 5);
// //         } else {
// //             ctx.fillText(this.label, this.x, this.y);
// //         }
// //     }
// // }




// // --- 1. Keep hexagons Static (Remove distance pulsation oscillation) ---
// class HexNode {
//     constructor(data) {
//         this.label = data.label;
//         this.color = data.color;
//         this.angle = data.angle;
//         this.distanceOffset = 0;
//         this.pulse = Math.random() * Math.PI * 2;
//         this.pulseSpeed = 0.015 + Math.random() * 0.015;
//     }

//     update() {
//         this.pulse += this.pulseSpeed;
//         // Removed "+ Math.sin(this.pulse) * 6" to make positions completely static
//         const dynamicDistance = maxDistance + this.distanceOffset; 
//         this.x = centerX + Math.cos(this.angle) * dynamicDistance;
//         this.y = centerY + Math.sin(this.angle) * dynamicDistance;
//     }

//     draw() {
//         const size = window.innerWidth <= 500 ? 22 : 28;

//         ctx.beginPath();
//         ctx.moveTo(centerX, centerY);
//         ctx.lineTo(this.x, this.y);
//         ctx.strokeStyle = `${this.color}22`;
//         ctx.setLineDash([2, 4]);
//         ctx.stroke();
//         ctx.setLineDash([]);

//         ctx.beginPath();
//         for (let i = 0; i < 6; i++) {
//             const a = (Math.PI / 3) * i;
//             const hx = this.x + Math.cos(a) * size;
//             const hy = this.y + Math.sin(a) * size;
//             if (i === 0) ctx.moveTo(hx, hy);
//             else ctx.lineTo(hx, hy);
//         }
//         ctx.closePath();

//         ctx.fillStyle = `${this.color}1e`;
//         ctx.fill();
//         ctx.strokeStyle = `${this.color}aa`;
//         ctx.lineWidth = 1.5;
//         ctx.stroke();

//         ctx.fillStyle = "#ffffff";
//         ctx.font = window.innerWidth <= 500 ? "600 8px 'Inter', sans-serif" : "600 9px 'Inter', sans-serif";
//         ctx.textAlign = "center";
//         ctx.textBaseline = "middle";

//         if (this.label.includes(" ")) {
//             const words = this.label.split(" ");
//             ctx.fillText(words[0], this.x, this.y - 5);
//             ctx.fillText(words[1], this.x, this.y + 5);
//         } else {
//             ctx.fillText(this.label, this.x, this.y);
//         }
//     }

// }

// // --- 2. Fully connect the dotted line from center-to-center behind components ---
// function animate() {
//     ctx.clearRect(0, 0, width, height);

//     rotation += 0.003;
//     // (Keep the central ring pulsing animation block here)
//     for (let i = 0; i < 3; i++) {
//         const r = 60 + ((rotation * 50 + i * 20) % 60);
//         const alpha = 1 - (r - 60) / 60;
//         ctx.beginPath();
//         ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
//         ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.15})`;
//         ctx.stroke();
//     }

//     // UPDATED: Fully connect the line directly between gSage and Digital Twin centers
//     // UPDATED: Fully connect the line directly between gSage and Digital Twin centers
//     // UPDATED: Perfectly connect the line directly between gSage and Digital Twin centers
//     // UPDATED: Dynamic dual-bounding box calculation for a flawless link
//     const gSageHub = document.querySelector('.science-page-section-1-hub-center');
//     const twinContainer = document.querySelector('.science-page-section-1-digital-twin-container');
    
//     if (gSageHub && twinContainer && window.innerWidth > 800) {
//         const gSageRect = gSageHub.getBoundingClientRect();
//         const twinRect = twinContainer.getBoundingClientRect();
//         const canvasRect = canvas.getBoundingClientRect();
        
//         // 1. Calculate the exact visual center of gSage AI element relative to canvas layout
//         const startX = (gSageRect.left - canvasRect.left) + gSageRect.width / 2;
//         const startY = (gSageRect.top - canvasRect.top) + gSageRect.height / 2;

//         // 2. Calculate the exact visual center of Digital Twin relative to canvas layout
//         const endX = (twinRect.left - canvasRect.left) + twinRect.width / 2;
//         const endY = (twinRect.top - canvasRect.top) + twinRect.height / 2;

//         // 3. Render the perfectly bridged connector path
//         ctx.beginPath();
//         ctx.setLineDash([8, 8]); // Cleaner dash cadence for thick pipelines
        
//         ctx.moveTo(startX, startY); // Locked to gSage core center
//         ctx.lineTo(endX, endY);     // Locked to Skeleton core center
        
//         ctx.strokeStyle = "rgba(56, 189, 248, 0.85)"; 
//         ctx.lineWidth = 4.0;       // Strong, clear thickness
//         ctx.lineCap = "round";     // Sleek pill-shaped dashes instead of blocky edges
        
//         ctx.stroke();
        
//         // Reset canvas context states to defaults
//         ctx.lineWidth = 1; 
//         ctx.lineCap = "butt";
//         ctx.setLineDash([]);
//     }

//     const rotatingSvg = document.querySelector('.science-page-section-1-rotating-text-ring');
//     if (rotatingSvg) {
//         rotatingSvg.style.transform = `rotate(${rotation * 15}deg)`;
//     }

//     if (twinCanvas) {
//         const size = twinCanvas.offsetWidth;
//         twinCtx.clearRect(0, 0, size, size);
//         twinDots.forEach(dot => dot.draw(twinCtx));
//     }

//     requestAnimationFrame(animate);
// }
// const twinCanvas = document.getElementById('science-page-section-1-twin-particle-canvas');
// const twinCtx = twinCanvas.getContext('2d');
// let twinDpr = window.devicePixelRatio || 2;

// function resizeTwinCanvas() {
//     if (!twinCanvas) return;
//     const size = twinCanvas.offsetWidth;
//     twinCanvas.width = size * twinDpr;
//     twinCanvas.height = size * twinDpr;
//     twinCtx.scale(twinDpr, twinDpr);
// }
// window.addEventListener('resize', resizeTwinCanvas);

// const DOT_DATA = [
//     { x: 82, y: 105, baseRadius: 4 },
//     { x: 162, y: 88, baseRadius: 3 },
//     { x: 118, y: 204, baseRadius: 4.5 },
//     { x: 185, y: 175, baseRadius: 5 },
//     { x: 140, y: 190, baseRadius: 3.5 },
//     { x: 142, y: 145, baseRadius: 4 }
// ];

// class GlowingDot {
//     constructor(config) {
//         this.x = config.x;
//         this.y = config.y;
//         this.baseRadius = config.baseRadius;
//         this.pulseSeed = Math.random() * Math.PI * 2;
//         this.pulseSpeed = 0.03 + Math.random() * 0.02;
//     }

//     draw(ctx) {
//         this.pulseSeed += this.pulseSpeed;
//         const currentRadius = this.baseRadius + Math.sin(this.pulseSeed) * 1.2;
//         const alpha = 0.6 + Math.sin(this.pulseSeed) * 0.3;

//         ctx.save();
//         const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentRadius * 3);
//         gradient.addColorStop(0, `rgba(244, 114, 182, ${alpha})`);
//         gradient.addColorStop(0.4, `rgba(244, 114, 182, ${alpha * 0.3})`);
//         gradient.addColorStop(1, 'rgba(244, 114, 182, 0)');

//         ctx.fillStyle = gradient;
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, currentRadius * 3, 0, Math.PI * 2);
//         ctx.fill();

//         ctx.fillStyle = '#ffffff';
//         ctx.beginPath();
//         ctx.arc(this.x, this.y, currentRadius * 0.6, 0, Math.PI * 2);
//         ctx.fill();
//         ctx.restore();
//     }
// }

// resize();
// resizeTwinCanvas();

// const totalNodes = NODE_LABELS.length;
// const nodes = NODE_LABELS.map((data, index) => {
//     const evenlyDistributedAngle = (Math.PI * 2 / totalNodes) * index;
//     return new HexNode({
//         label: data.label,
//         color: data.color,
//         angle: evenlyDistributedAngle
//     });
// });

// const twinDots = DOT_DATA.map(config => new GlowingDot(config));

// let rotation = 0;
// function animate() {
//     ctx.clearRect(0, 0, width, height);

//     rotation += 0.003;
//     for (let i = 0; i < 3; i++) {
//         const r = 60 + ((rotation * 50 + i * 20) % 60);
//         const alpha = 1 - (r - 60) / 60;
//         ctx.beginPath();
//         ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
//         ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.15})`;
//         ctx.stroke();
//     }

//     const twinContainer = document.querySelector('.science-page-section-1-digital-twin-container');
//     if (twinContainer && window.innerWidth > 800) {
//         const twinRect = twinContainer.getBoundingClientRect();
//         const canvasRect = canvas.getBoundingClientRect();
//         const twinX = (twinRect.left - canvasRect.left) + twinRect.width / 2;
//         const twinY = (twinRect.top - canvasRect.top) + twinRect.height / 2;

//         ctx.beginPath();
//         ctx.setLineDash([4, 4]);
//         ctx.moveTo(centerX + 60, centerY);
//         ctx.lineTo(twinX - 160, twinY);
//         ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
//         ctx.stroke();
//         ctx.setLineDash([]);
//     }

//     nodes.forEach(node => {
//         node.update();
//         node.draw();
//     });

//     const rotatingSvg = document.querySelector('.science-page-section-1-rotating-text-ring');
//     if (rotatingSvg) {
//         rotatingSvg.style.transform = `rotate(${rotation * 15}deg)`;
//     }

//     if (twinCanvas) {
//         const size = twinCanvas.offsetWidth;
//         twinCtx.clearRect(0, 0, size, size);
//         twinDots.forEach(dot => dot.draw(twinCtx));
//     }

//     requestAnimationFrame(animate);
// }

// animate();



















// section 1 js
const canvas = document.getElementById('science-page-section-1-network-canvas');
const ctx = canvas.getContext('2d');

let width, height, centerX, centerY;
let dpr = window.devicePixelRatio || 2;
let maxDistance = 240;

function resize() {
    width = canvas.offsetWidth;
    height = canvas.offsetHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    const hubRect = document.querySelector('.science-page-section-1-hub-center').getBoundingClientRect();
    const canvasRect = canvas.getBoundingClientRect();

    centerX = (hubRect.left - canvasRect.left) + hubRect.width / 2;
    centerY = (hubRect.top - canvasRect.top) + hubRect.height / 2;

    maxDistance = Math.min(180, Math.min(width, height) * 0.38);
}

window.addEventListener('resize', resize);

const NODE_LABELS = [
    { label: "NGS", color: "#a855f7" },
    { label: "Guidelines", color: "#10b981" },
    { label: "EHR", color: "#22d3ee" },
    { label: "EHR", color: "#10b981" },
    { label: "WSI", color: "#22d3ee" },
    { label: "IoT Vitals", color: "#a855f7" },
    { label: "Pathology", color: "#10b981" },
    { label: "ctDNA", color: "#a855f7" },
    { label: "Literature", color: "#22d3ee" },
    { label: "Clinical Notes", color: "#10b981" },
    { label: "DICOM Imaging", color: "#a855f7" },
    { label: "Labs", color: "#22d3ee" }
];

// --- 1. Keep hexagons Static (Remove distance pulsation oscillation) ---
class HexNode {
    constructor(data) {
        this.label = data.label;
        this.color = data.color;
        this.angle = data.angle;
        this.distanceOffset = 0;
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.015 + Math.random() * 0.015;
    }

    update() {
        this.pulse += this.pulseSpeed;
        const dynamicDistance = maxDistance + this.distanceOffset; 
        this.x = centerX + Math.cos(this.angle) * dynamicDistance;
        this.y = centerY + Math.sin(this.angle) * dynamicDistance;
    }

    draw() {
        const size = window.innerWidth <= 500 ? 22 : 28;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = `${this.color}22`;
        ctx.setLineDash([2, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i;
            const hx = this.x + Math.cos(a) * size;
            const hy = this.y + Math.sin(a) * size;
            if (i === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
        }
        ctx.closePath();

        ctx.fillStyle = `${this.color}1e`;
        ctx.fill();
        ctx.strokeStyle = `${this.color}aa`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = window.innerWidth <= 500 ? "600 8px 'Inter', sans-serif" : "600 9px 'Inter', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (this.label.includes(" ")) {
            const words = this.label.split(" ");
            ctx.fillText(words[0], this.x, this.y - 5);
            ctx.fillText(words[1], this.x, this.y + 5);
        } else {
            ctx.fillText(this.label, this.x, this.y);
        }
    }
}

const twinCanvas = document.getElementById('science-page-section-1-twin-particle-canvas');
const twinCtx = twinCanvas.getContext('2d');
let twinDpr = window.devicePixelRatio || 2;

function resizeTwinCanvas() {
    if (!twinCanvas) return;
    const size = twinCanvas.offsetWidth;
    twinCanvas.width = size * twinDpr;
    twinCanvas.height = size * twinDpr;
    twinCtx.scale(twinDpr, twinDpr);
}
window.addEventListener('resize', resizeTwinCanvas);

const DOT_DATA = [
    { x: 82, y: 105, baseRadius: 4 },
    { x: 162, y: 88, baseRadius: 3 },
    { x: 118, y: 204, baseRadius: 4.5 },
    { x: 185, y: 175, baseRadius: 5 },
    { x: 140, y: 190, baseRadius: 3.5 },
    { x: 142, y: 145, baseRadius: 4 }
];

class GlowingDot {
    constructor(config) {
        this.x = config.x;
        this.y = config.y;
        this.baseRadius = config.baseRadius;
        this.pulseSeed = Math.random() * Math.PI * 2;
        this.pulseSpeed = 0.03 + Math.random() * 0.02;
    }

    draw(ctx) {
        this.pulseSeed += this.pulseSpeed;
        const currentRadius = this.baseRadius + Math.sin(this.pulseSeed) * 1.2;
        const alpha = 0.6 + Math.sin(this.pulseSeed) * 0.3;

        ctx.save();
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentRadius * 3);
        gradient.addColorStop(0, `rgba(244, 114, 182, ${alpha})`);
        gradient.addColorStop(0.4, `rgba(244, 114, 182, ${alpha * 0.3})`);
        gradient.addColorStop(1, 'rgba(244, 114, 182, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(this.x, this.y, currentRadius * 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

// Initialization calls
resize();
resizeTwinCanvas();

const totalNodes = NODE_LABELS.length;
const nodes = NODE_LABELS.map((data, index) => {
    const evenlyDistributedAngle = (Math.PI * 2 / totalNodes) * index;
    return new HexNode({
        label: data.label,
        color: data.color,
        angle: evenlyDistributedAngle
    });
});

const twinDots = DOT_DATA.map(config => new GlowingDot(config));
let rotation = 0;

// --- 2. Master animation loop fixing coordinate spaces perfectly ---
// --- 2. Master animation loop fixing coordinate spaces perfectly ---
function animate() {
    ctx.clearRect(0, 0, width, height);

    rotation += 0.003;
    
    // Ambient Central Hub Pulse
    for (let i = 0; i < 3; i++) {
        const r = 60 + ((rotation * 50 + i * 20) % 60);
        const alpha = 1 - (r - 60) / 60;
        ctx.beginPath();
        ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.15})`;
        ctx.stroke();
    }

    // Dynamic bounding box math normalizing coordinates to the canvas plane
    const gSageHub = document.querySelector('.science-page-section-1-hub-center');
    const twinContainer = document.querySelector('.science-page-section-1-digital-twin-container');
    
    if (gSageHub && twinContainer && window.innerWidth > 800) {
        const gSageRect = gSageHub.getBoundingClientRect();
        const twinRect = twinContainer.getBoundingClientRect();
        const canvasRect = canvas.getBoundingClientRect();
        
        // CORRECTION: Subtracting canvasRect coordinates normalizes the points to 0,0 of the canvas space
        const startX = (gSageRect.left - canvasRect.left) + (gSageRect.width / 2);
        const startY = (gSageRect.top - canvasRect.top) + (gSageRect.height / 2);

        const endX = (twinRect.left - canvasRect.left) + (twinRect.width / 2);
        const endY = (twinRect.top - canvasRect.top) + (twinRect.height / 2);

        // Render the perfectly bridged connector path
        ctx.beginPath();
        ctx.setLineDash([8, 8]); 
        
        ctx.moveTo(startX, startY); // Locked to gSage core center
        ctx.lineTo(endX, endY);     // Locked to Skeleton core center
        
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)"; 
        ctx.lineWidth = 2;       
        ctx.lineCap = "round";     
        
        ctx.stroke();
        
        // Reset canvas context states to defaults
        ctx.lineWidth = 1; 
        ctx.lineCap = "butt";
        ctx.setLineDash([]);
    }

    // Update and draw hexagons
    nodes.forEach(node => {
        node.update();
        node.draw();
    });

    const rotatingSvg = document.querySelector('.science-page-section-1-rotating-text-ring');
    if (rotatingSvg) {
        rotatingSvg.style.transform = `rotate(${rotation * 15}deg)`;
    }

    if (twinCanvas) {
        const size = twinCanvas.offsetWidth;
        twinCtx.clearRect(0, 0, size, size);
        twinDots.forEach(dot => dot.draw(twinCtx));
    }

    requestAnimationFrame(animate);
}

// Start the animation
animate();
// section 1 js end


// section 3 js
document.addEventListener("DOMContentLoaded", () => {
    const scienceNodes = document.querySelectorAll(".science-page-section-2-node");
    const arrowChannels = document.querySelectorAll(".science-page-section-2-arrow-channel");
    const ambientGlow = document.getElementById("scienceSectionGlow");

    scienceNodes.forEach((node) => {
        const card = node.querySelector(".science-page-section-2-glass-card");
        const colorHex = node.getAttribute("data-color");
        const nodeIdx = parseInt(node.getAttribute("data-node-idx"));

        // --- 3D Floating Vector Matrix: Desktop Limit Check ---
        node.addEventListener("mousemove", (e) => {
            if (window.innerWidth <= 1025) return;

            const rect = node.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const tiltX = -(y - rect.height / 2) / 12;
            const tiltY = (x - rect.width / 2) / 12;

            card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.015)`;
        });

        // --- Active Laser Accelerator System ---
        const activateFlowElements = () => {
            if (ambientGlow) {
                ambientGlow.style.background = `radial-gradient(circle at center, ${colorHex}1a 0%, transparent 70%)`;
            }

            // Target previous incoming arrow vector
            if (nodeIdx > 0) {
                const prevArrow = arrowChannels[nodeIdx - 1];
                if (prevArrow) prevArrow.classList.add("active-boost");
            }

            // Target next outgoing arrow vector
            if (nodeIdx < scienceNodes.length - 1) {
                const nextArrow = arrowChannels[nodeIdx];
                if (nextArrow) nextArrow.classList.add("active-boost");
            }
        };

        const deactivateFlowElements = () => {
            if (window.innerWidth > 1025) {
                card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
            }

            if (ambientGlow) {
                ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
            }

            arrowChannels.forEach(channel => channel.classList.remove("active-boost"));
        };

        // Desktop Listener Mapping
        node.addEventListener("mouseenter", activateFlowElements);
        node.addEventListener("mouseleave", deactivateFlowElements);

        // Mobile Safe Touch Mapping
        node.addEventListener("touchstart", () => {
            arrowChannels.forEach(channel => channel.classList.remove("active-boost"));
            activateFlowElements();
        }, { passive: true });
    });

    // (Legacy cascade removed in favor of Master Scroll Reveal Engine)
});
// section 3 js end


// section 4

// document.addEventListener("DOMContentLoaded", () => {
//     const flowContainer = document.querySelector('.science-page-section-3-flow-container');
//     const nodes = document.querySelectorAll('.science-page-section-3-step-node');
//     const arrows = document.querySelectorAll('.science-page-section-3-vector-arrow');
//     const ambientGlow = document.getElementById('scienceSection3Glow');

//     if (!flowContainer) return;

//     // 1. Configure initial states for entry performance cascade
//     nodes.forEach(node => {
//         node.style.opacity = "0";
//         node.style.transform = "scale(0.85) translateY(20px)";
//         node.style.transition = "all 0.7s cubic-bezier(0.16, 1, 0.3, 1)";
//     });

//     arrows.forEach(arrow => {
//         arrow.style.opacity = "0";
//         arrow.style.transition = "opacity 0.5s ease";
//     });

//     // (Legacy observer removed in favor of Master Scroll Reveal Engine)

//     // 3. Optional interactive background ambient color engine tracking on node hovers
//     nodes.forEach(node => {
//         const structuralColorGlow = node.getAttribute('data-glow');

//         node.addEventListener('mouseenter', () => {
//             if (ambientGlow && structuralColorGlow) {
//                 ambientGlow.style.background = `radial-gradient(circle at center, ${structuralColorGlow} 0%, transparent 70%)`;
//             }
//         });

//         node.addEventListener('mouseleave', () => {
//             if (ambientGlow) {
//                 ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
//             }
//         });
//     });
// });

document.addEventListener("DOMContentLoaded", () => {
    const flowContainer = document.querySelector('.science-page-section-3-flow-container');
    const nodes = document.querySelectorAll('.science-page-section-3-step-node');
    const arrows = document.querySelectorAll('.science-page-section-3-vector-arrow');
    const ambientGlow = document.getElementById('scienceSection3Glow');

    if (!flowContainer) return;

    // 1. Configure initial states for entry performance cascade
    nodes.forEach(node => {
        node.style.opacity = "0";
        // CHANGED: Changed translateX from a negative/zero to positive 30px so it drifts from right to left
        // Also adjusted translateY for a smoother combination
        node.style.transform = "scale(0.85) translateX(30px) translateY(10px)";
        // CHANGED: Increased duration from 0.7s to 1.4s to slow down the animation
        node.style.transition = "all 1.4s cubic-bezier(0.16, 1, 0.3, 1)";
    });

    arrows.forEach(arrow => {
        arrow.style.opacity = "0";
        // CHANGED: Increased duration from 0.5s to 1.0s to slow down the arrow fade-in
        arrow.style.transition = "opacity 1.0s ease";
    });

    // (Legacy observer removed in favor of Master Scroll Reveal Engine)

    // 3. Optional interactive background ambient color engine tracking on node hovers
    nodes.forEach(node => {
        const structuralColorGlow = node.getAttribute('data-glow');

        node.addEventListener('mouseenter', () => {
            if (ambientGlow && structuralColorGlow) {
                ambientGlow.style.background = `radial-gradient(circle at center, ${structuralColorGlow} 0%, transparent 70%)`;
            }
        });

        node.addEventListener('mouseleave', () => {
            if (ambientGlow) {
                ambientGlow.style.background = "radial-gradient(circle at center, rgba(56, 189, 248, 0.04) 0%, transparent 70%)";
            }
        });
    });
});
// section 5
// --- Section 4: Premium GSAP Card Carousel ---
/* Carousel disabled as per user request for static layout
const scienceSec4Deck = document.getElementById('science-page-sec-4-deck');
if (scienceSec4Deck) {
    ... (omitted for brevity in replacement chunk) ...
}
*/

// Master Scroll Reveal Engine
window.addEventListener('load', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // 1. Single Reveals (Headings, Lead paragraphs, etc.)
        const reveals = [
            '.science-page-section-1-hero-content > *',
            '.science-page-section-2-header > *',
            '.science-page-section-3-header > *',
            '.science-page-sec-4-header > *',
            '.science-page-sec-5-reveal-element',
            '.science-page-sec-7-reveal',
            '.gs-reveal'
        ];

        reveals.forEach(selector => {
            gsap.utils.toArray(selector).forEach(el => {
                gsap.fromTo(el,
                    { opacity: 0, y: 30, visibility: "hidden" },
                    {
                        opacity: 1,
                        y: 0,
                        visibility: "visible",
                        duration: 0.7,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 105%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            });
        });

        // 2. Staggered Reveals (Cards, Grid Items, etc.)
        const staggerGroups = [
            { parent: '.science-page-section-2-container', items: '.science-page-section-2-node' },
            { parent: '.science-page-section-3-flow-container', items: '.science-page-section-3-step-node, .science-page-section-3-vector-arrow' },
            { parent: '.science-page-sec-4-deck-container', items: '.science-page-sec-4-card' },
            { parent: '.science-page-sec-6-list', items: '.science-page-sec-6-item' },
            { parent: '.science-page-sec-7-matrix-grid', items: '.science-page-sec-7-matrix-card' }
        ];

        staggerGroups.forEach(group => {
            const container = document.querySelector(group.parent);
            if (container) {
                gsap.fromTo(gsap.utils.toArray(group.items),
                    { opacity: 0, y: 40, visibility: "hidden" },
                    {
                        opacity: 1,
                        y: 0,
                        visibility: "visible",
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: container,
                            start: "top 105%",
                            toggleActions: "play none none none"
                        }
                    }
                );
            }
        });

        // Special Case: Closed Loop Feedback Path Animation
        const feedbackLoop = document.querySelector('.science-page-section-3-loop-pulse');
        if (feedbackLoop) {
            gsap.fromTo(feedbackLoop,
                { strokeDashoffset: 1000, opacity: 0 },
                {
                    strokeDashoffset: 0,
                    opacity: 1,
                    duration: 3,
                    ease: "power1.inOut",
                    scrollTrigger: {
                        trigger: '.science-page-section-3-flow-container',
                        start: "top 50%"
                    }
                }
            );
        }
    }
});



// section 6

/* IntersectionObserver disabled in favor of Master Scroll Reveal Engine
document.addEventListener("DOMContentLoaded", () => {
    const revealTargets = document.querySelectorAll('.science-page-sec-5-reveal-element');
    ...
});
*/


// section 6

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Dynamic Intersection Cascade Observer ---
    const cascadeTargets = document.querySelectorAll('.science-page-sec-6-scroll-reveal');

    const cascadeObserverOptions = {
        root: null,
        rootMargin: "0px 0px -60px 0px",
        threshold: 0.05
    };

    const cascadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('science-page-sec-6-triggered');
                observer.unobserve(entry.target);
            }
        });
    }, cascadeObserverOptions);

    cascadeTargets.forEach(target => cascadeObserver.observe(target));


    // --- 2. Interactive 3D Card Parallax Tilt Matrix ---
    const cards = document.querySelectorAll('.science-page-sec-6-item');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Only apply 3D tilt movement on desktop screens (> 800px) to prevent layout shifting on mobile touch
            if (window.innerWidth <= 800) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
        });
    });
});
// (Legacy observers consolidated into Master Scroll Reveal Engine)