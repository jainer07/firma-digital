const canvas = document.getElementById('signatureCanvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const thickness = document.getElementById('thickness');
const thicknessValue = document.getElementById('thicknessValue');
const formatSelect = document.getElementById('formatSelect');
const base64Output = document.getElementById('base64Output');
const base64Label = document.getElementById('base64Label');

let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Configurar canvas
ctx.lineJoin = 'round';
ctx.lineCap = 'round';

// Actualizar valor del grosor
thickness.addEventListener('input', (e) => {
    thicknessValue.textContent = e.target.value;
});

// Funciones de dibujo para mouse
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Funciones de dibujo para touch
canvas.addEventListener('touchstart', handleTouchStart);
canvas.addEventListener('touchmove', handleTouchMove);
canvas.addEventListener('touchend', stopDrawing);

function startDrawing(e) {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    lastX = e.clientX - rect.left;
    lastY = e.clientY - rect.top;
}

function draw(e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    ctx.strokeStyle = colorPicker.value;
    ctx.lineWidth = thickness.value;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();

    lastX = currentX;
    lastY = currentY;
}

function stopDrawing() {
    isDrawing = false;
}

function handleTouchStart(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    isDrawing = true;
    lastX = touch.clientX - rect.left;
    lastY = touch.clientY - rect.top;
}

function handleTouchMove(e) {
    e.preventDefault();
    if (!isDrawing) return;

    const touch = e.touches[0];
    const rect = canvas.getBoundingClientRect();
    const currentX = touch.clientX - rect.left;
    const currentY = touch.clientY - rect.top;

    ctx.strokeStyle = colorPicker.value;
    ctx.lineWidth = thickness.value;

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(currentX, currentY);
    ctx.stroke();

    lastX = currentX;
    lastY = currentY;
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    base64Output.style.display = 'none';
    base64Label.style.display = 'none';
}

function downloadSignature() {
    const format = formatSelect.value;
    let dataURL;

    if (format === 'jpeg') {
        // Para JPEG, agregar fondo blanco
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');

        tempCtx.fillStyle = 'white';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        tempCtx.drawImage(canvas, 0, 0);

        dataURL = tempCanvas.toDataURL('image/jpeg', 0.95);
    } else if (format === 'webp') {
        dataURL = canvas.toDataURL('image/webp', 0.95);
    } else {
        dataURL = canvas.toDataURL('image/png');
    }

    const link = document.createElement('a');
    link.download = `firma.${format}`;
    link.href = dataURL;
    link.click();
}

function showBase64() {
    const format = formatSelect.value;
    let dataURL;

    if (format === 'jpeg') {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');

        tempCtx.fillStyle = 'white';
        tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        tempCtx.drawImage(canvas, 0, 0);

        dataURL = tempCanvas.toDataURL('image/jpeg', 0.95);
    } else if (format === 'webp') {
        dataURL = canvas.toDataURL('image/webp', 0.95);
    } else {
        dataURL = canvas.toDataURL('image/png');
    }

    base64Output.value = dataURL;
    base64Output.style.display = 'block';
    base64Label.style.display = 'block';

    // Auto-seleccionar el texto para fácil copia
    base64Output.select();
}