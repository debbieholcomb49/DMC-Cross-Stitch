// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const thresholdSlider = document.getElementById('threshold');
const thresholdValue = document.getElementById('thresholdValue');
const outputFormat = document.getElementById('outputFormat');
const previewSection = document.getElementById('previewSection');
const resultsSection = document.getElementById('resultsSection');
const progressSection = document.getElementById('progressSection');
const imagesGrid = document.getElementById('imagesGrid');
const resultsGrid = document.getElementById('resultsGrid');
const imageCount = document.getElementById('imageCount');
const clearBtn = document.getElementById('clearBtn');
const convertBtn = document.getElementById('convertBtn');
const downloadAllBtn = document.getElementById('downloadAllBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// State
let selectedFiles = [];
let convertedImages = [];

// Initialize Event Listeners
function init() {
    // Upload area interactions
    uploadArea.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Threshold slider
    thresholdSlider.addEventListener('input', (e) => {
        thresholdValue.textContent = e.target.value;
    });

    // Buttons
    clearBtn.addEventListener('click', clearAll);
    convertBtn.addEventListener('click', convertAllImages);
    downloadAllBtn.addEventListener('click', downloadAll);

    // Keyboard shortcuts
    document.addEventListener('keydown', handleKeyPress);
}

// File Selection
function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    processFiles(files);
}

// Drag and Drop Handlers
function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const files = Array.from(e.dataTransfer.files).filter(file =>
        file.type.startsWith('image/')
    );
    processFiles(files);
}

// Process Selected Files
function processFiles(files) {
    if (files.length === 0) return;

    // Filter only image files
    const imageFiles = files.filter(file => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
        alert('Please select valid image files.');
        return;
    }

    selectedFiles = [...selectedFiles, ...imageFiles];
    displayPreviews();
    showSection(previewSection);
}

// Display Image Previews
function displayPreviews() {
    imagesGrid.innerHTML = '';
    imageCount.textContent = selectedFiles.length;

    selectedFiles.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const item = createImageItem(e.target.result, file.name, file.size, index);
            imagesGrid.appendChild(item);
        };
        reader.readAsDataURL(file);
    });
}

// Create Image Preview Item
function createImageItem(src, name, size, index) {
    const item = document.createElement('div');
    item.className = 'image-item';
    item.innerHTML = `
        <img src="${src}" alt="${name}" class="image-preview">
        <div class="image-info">
            <div class="image-name" title="${name}">${name}</div>
            <div class="image-size">${formatFileSize(size)}</div>
        </div>
    `;
    return item;
}

// Convert All Images
async function convertAllImages() {
    if (selectedFiles.length === 0) return;

    const threshold = parseInt(thresholdSlider.value);
    const format = outputFormat.value;

    convertedImages = [];
    resultsGrid.innerHTML = '';

    showSection(progressSection);
    hideSection(resultsSection);
    convertBtn.disabled = true;

    for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const progress = ((i + 1) / selectedFiles.length) * 100;

        updateProgress(progress, `Processing ${i + 1} of ${selectedFiles.length}...`);

        try {
            const convertedImage = await convertImage(file, threshold, format);
            convertedImages.push(convertedImage);
        } catch (error) {
            console.error(`Error converting ${file.name}:`, error);
        }
    }

    hideSection(progressSection);
    displayResults();
    showSection(resultsSection);
    convertBtn.disabled = false;
}

// Convert Single Image to Pure Black & White
function convertImage(file, threshold, format) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
            const img = new Image();

            img.onload = () => {
                try {
                    // Create canvas
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    canvas.width = img.width;
                    canvas.height = img.height;

                    // Draw image
                    ctx.drawImage(img, 0, 0);

                    // Get image data
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = imageData.data;

                    // Convert to pure black & white (binary)
                    for (let i = 0; i < data.length; i += 4) {
                        // Calculate grayscale value using luminosity method
                        const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];

                        // Apply threshold - pure black or pure white only
                        const bw = gray > threshold ? 255 : 0;

                        data[i] = bw;     // Red
                        data[i + 1] = bw; // Green
                        data[i + 2] = bw; // Blue
                        // Alpha (i + 3) remains unchanged
                    }

                    // Put processed data back
                    ctx.putImageData(imageData, 0, 0);

                    // Convert to blob
                    const mimeType = format === 'png' ? 'image/png' : 'image/jpeg';
                    const quality = format === 'jpeg' ? 0.95 : undefined;

                    canvas.toBlob((blob) => {
                        const newFileName = file.name.replace(/\.[^/.]+$/, '') + '_bw.' + format;
                        const dataUrl = canvas.toDataURL(mimeType, quality);

                        resolve({
                            blob: blob,
                            dataUrl: dataUrl,
                            name: newFileName,
                            originalName: file.name,
                            size: blob.size
                        });
                    }, mimeType, quality);

                } catch (error) {
                    reject(error);
                }
            };

            img.onerror = () => reject(new Error('Failed to load image'));
            img.src = e.target.result;
        };

        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
    });
}

// Display Conversion Results
function displayResults() {
    resultsGrid.innerHTML = '';

    convertedImages.forEach((image, index) => {
        const item = createResultItem(image, index);
        resultsGrid.appendChild(item);
    });
}

// Create Result Item
function createResultItem(image, index) {
    const item = document.createElement('div');
    item.className = 'result-item';
    item.innerHTML = `
        <img src="${image.dataUrl}" alt="${image.name}" class="result-preview">
        <div class="result-info">
            <div class="result-name" title="${image.name}">${image.name}</div>
            <div class="result-size">${formatFileSize(image.size)}</div>
        </div>
        <div class="result-actions">
            <button class="download-btn" title="Download">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
            </button>
        </div>
    `;

    // Download single image
    const downloadBtn = item.querySelector('.download-btn');
    downloadBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadImage(image);
    });

    // Click to download
    item.addEventListener('click', () => downloadImage(image));

    return item;
}

// Download Single Image
function downloadImage(image) {
    const link = document.createElement('a');
    link.href = image.dataUrl;
    link.download = image.name;
    link.click();
}

// Download All Images
async function downloadAll() {
    if (convertedImages.length === 0) return;

    // If only one image, download directly
    if (convertedImages.length === 1) {
        downloadImage(convertedImages[0]);
        return;
    }

    // For multiple images, download them one by one with a small delay
    for (let i = 0; i < convertedImages.length; i++) {
        downloadImage(convertedImages[i]);
        // Small delay to prevent browser blocking multiple downloads
        await new Promise(resolve => setTimeout(resolve, 300));
    }
}

// Clear All
function clearAll() {
    selectedFiles = [];
    convertedImages = [];
    imagesGrid.innerHTML = '';
    resultsGrid.innerHTML = '';
    fileInput.value = '';
    hideSection(previewSection);
    hideSection(resultsSection);
    hideSection(progressSection);
}

// Progress Updates
function updateProgress(percentage, text) {
    progressFill.style.width = percentage + '%';
    progressText.textContent = text;
}

// UI Helpers
function showSection(section) {
    section.style.display = 'block';
}

function hideSection(section) {
    section.style.display = 'none';
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Keyboard Shortcuts
function handleKeyPress(e) {
    // Escape key - clear all
    if (e.key === 'Escape') {
        clearAll();
    }
    // Enter key - convert if images are loaded
    if (e.key === 'Enter' && selectedFiles.length > 0 && !convertBtn.disabled) {
        convertAllImages();
    }
}

// Initialize App
init();
