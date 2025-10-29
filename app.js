// Initialize Quill Editor
const quill = new Quill('#editor', {
    theme: 'snow',
    placeholder: 'Once upon a time...',
    modules: {
        toolbar: [
            [{ 'header': [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ 'list': 'ordered'}, { 'list': 'bullet' }],
            [{ 'color': [] }, { 'background': [] }],
            [{ 'align': [] }],
            ['clean']
        ]
    }
});

// Initialize Fabric.js Canvas
const canvasElement = document.getElementById('canvas');
const canvas = new fabric.Canvas('canvas', {
    isDrawingMode: true,
    backgroundColor: '#ffffff'
});

// Set initial canvas size
function resizeCanvas() {
    const container = document.querySelector('.canvas-container');
    if (!container) return;
    
    const maxWidth = Math.max(container.clientWidth - 40, 300);
    const maxHeight = Math.max(container.clientHeight - 40, 200);
    
    const width = Math.min(maxWidth, 800);
    const height = Math.min(maxHeight, 600);
    
    canvas.setWidth(width);
    canvas.setHeight(height);
    canvas.renderAll();
}

// Initial resize and listen for window resize
setTimeout(resizeCanvas, 100);
window.addEventListener('resize', resizeCanvas);
window.addEventListener('load', resizeCanvas);

// Drawing tool settings
canvas.freeDrawingBrush.color = '#000000';
canvas.freeDrawingBrush.width = 5;

// Get DOM elements
const drawBtn = document.getElementById('drawBtn');
const eraseBtn = document.getElementById('eraseBtn');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const brushSizeLabel = document.getElementById('brushSizeLabel');
const clearCanvasBtn = document.getElementById('clearCanvasBtn');
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const clearBtn = document.getElementById('clearBtn');
const fileInput = document.getElementById('fileInput');

// Drawing mode toggle
drawBtn.addEventListener('click', () => {
    canvas.isDrawingMode = true;
    canvas.freeDrawingBrush.color = colorPicker.value;
    drawBtn.classList.add('active');
    eraseBtn.classList.remove('active');
});

eraseBtn.addEventListener('click', () => {
    canvas.isDrawingMode = true;
    canvas.freeDrawingBrush.color = '#ffffff';
    drawBtn.classList.remove('active');
    eraseBtn.classList.add('active');
});

// Color picker
colorPicker.addEventListener('change', (e) => {
    canvas.freeDrawingBrush.color = e.target.value;
    if (drawBtn.classList.contains('active')) {
        canvas.isDrawingMode = true;
    }
});

// Brush size
brushSize.addEventListener('input', (e) => {
    const size = e.target.value;
    canvas.freeDrawingBrush.width = parseInt(size);
    brushSizeLabel.textContent = `${size}px`;
});

// Clear canvas
clearCanvasBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear the canvas?')) {
        canvas.clear();
        canvas.backgroundColor = '#ffffff';
        canvas.renderAll();
    }
});

// Save functionality
saveBtn.addEventListener('click', () => {
    const data = {
        story: quill.getContents(),
        sketch: canvas.toJSON(),
        timestamp: new Date().toISOString(),
        version: '1.0'
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `storysketch-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    showNotification('✅ Saved successfully!', 'success');
});

// Load functionality
loadBtn.addEventListener('click', () => {
    fileInput.click();
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            
            // Load story
            if (data.story) {
                quill.setContents(data.story);
            }
            
            // Load sketch
            if (data.sketch) {
                canvas.loadFromJSON(data.sketch, () => {
                    canvas.renderAll();
                    showNotification('✅ Loaded successfully!', 'success');
                });
            }
        } catch (error) {
            showNotification('❌ Error loading file!', 'error');
            console.error('Error loading file:', error);
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    fileInput.value = '';
});

// Clear all
clearBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear everything? This cannot be undone.')) {
        // Clear story
        quill.setText('');
        
        // Clear sketch
        canvas.clear();
        canvas.backgroundColor = '#ffffff';
        canvas.renderAll();
        
        showNotification('🗑️ Everything cleared!', 'info');
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        border-radius: 10px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Auto-save to localStorage every 30 seconds
let autoSaveInterval;

function startAutoSave() {
    autoSaveInterval = setInterval(() => {
        const data = {
            story: quill.getContents(),
            sketch: canvas.toJSON(),
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('storysketch-autosave', JSON.stringify(data));
        console.log('Auto-saved to localStorage');
    }, 30000);
}

// Load auto-saved data on page load
function loadAutoSave() {
    const saved = localStorage.getItem('storysketch-autosave');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            const shouldLoad = confirm('Found auto-saved work. Would you like to restore it?');
            
            if (shouldLoad) {
                if (data.story) {
                    quill.setContents(data.story);
                }
                if (data.sketch) {
                    canvas.loadFromJSON(data.sketch, () => {
                        canvas.renderAll();
                    });
                }
                showNotification('✅ Auto-save restored!', 'success');
            }
        } catch (error) {
            console.error('Error loading auto-save:', error);
        }
    }
}

// Initialize auto-save
startAutoSave();
loadAutoSave();

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + S to save
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveBtn.click();
    }
    
    // Ctrl/Cmd + O to load
    if ((e.ctrlKey || e.metaKey) && e.key === 'o') {
        e.preventDefault();
        loadBtn.click();
    }
});

console.log('StorySketch Book initialized! 📖✨');
console.log('Keyboard shortcuts:');
console.log('- Ctrl/Cmd + S: Save');
console.log('- Ctrl/Cmd + O: Load');
