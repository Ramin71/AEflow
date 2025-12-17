// ui.js

// --- Global DOM Element Variables ---
var modelUpload = document.getElementById('model-upload');
var weightsUpload = document.getElementById('weights-upload');
var addBubbleBtn = document.getElementById('add-bubble-btn');
var deleteBubbleBtn = document.getElementById('delete-bubble-btn');
var processedCanvas = document.getElementById('processed-canvas');
var hoverInfoCheckbox = document.getElementById('hover-info-checkbox');
var scaleFactorInput = document.getElementById('scale-factor-input');
var contrastSlider = document.getElementById('contrast-slider');
var contrastValueSpan = document.getElementById('contrast-value');
var sensitivitySlider = document.getElementById('sensitivity-slider');
var sensitivityValueSpan = document.getElementById('sensitivity-value');
var fileUploadInput = document.getElementById('file-upload');
var processImageBtn = document.getElementById('process-image-btn');
var uploadedImage = document.getElementById('uploaded-image');
var editStatus = document.getElementById('edit-status');
var negativeImageCheckbox = document.getElementById('negative-image-checkbox');
var volumeInput = document.getElementById('volume-input');
var modelStatus = document.getElementById('model-status');
var concentrationBtn = document.getElementById('concentration-btn');
var concentration3dBtn = document.getElementById('concentration-3d-btn');
var bubbleCountBtn = document.getElementById('bubble-count-btn');
var relativeFrequencyBtn = document.getElementById('relative-frequency-btn');
var qualityAssesmentBtn = document.getElementById('quality-assesment-btn');
var histogramBtn = document.getElementById('histogram-btn');
var porosityBtn = document.getElementById('porosity-btn');
var psdBtn = document.getElementById('psd-btn');

// --- Chart instances ---
let frequencyChart = null;
let sizeHistogram = null;

document.addEventListener('DOMContentLoaded', () => {
    // --- Model Loading Listeners ---
    if (modelUpload) {
        modelUpload.addEventListener('change', (event) => {
            modelJsonFile = event.target.files[0];
            if (modelJsonFile && modelWeightsFiles) loadModel();
        });
    }

    if (weightsUpload) {
        weightsUpload.addEventListener('change', (event) => {
            modelWeightsFiles = Array.from(event.target.files);
            if (modelJsonFile && modelWeightsFiles) loadModel();
        });
    }

    // --- Edit Mode Button Listeners ---
    if (addBubbleBtn) {
        addBubbleBtn.addEventListener('click', () => {
            isAdding = !isAdding;
            isDeleting = false; // Turn off delete mode
            updateEditUI();
        });
    }

    if (deleteBubbleBtn) {
        deleteBubbleBtn.addEventListener('click', () => {
            isDeleting = !isDeleting;
            isAdding = false; // Turn off add mode
            updateEditUI();
        });
    }

    // --- Canvas Interaction for Editing ---
    if (processedCanvas) {
        processedCanvas.addEventListener('mousedown', (e) => {
            if (!isAdding) return;
            const rect = processedCanvas.getBoundingClientRect();
            startPoint = {
                x: (e.clientX - rect.left) * (processedCanvas.width / rect.width),
                y: (e.clientY - rect.top) * (processedCanvas.height / rect.height)
            };
        });

        processedCanvas.addEventListener('mousemove', (e) => {
            if (!isAdding || !startPoint) return;
            const rect = processedCanvas.getBoundingClientRect();
            const currentPoint = {
                x: (e.clientX - rect.left) * (processedCanvas.width / rect.width),
                y: (e.clientY - rect.top) * (processedCanvas.height / rect.height)
            };

            redrawCanvas(); // Redraw the base image and existing bubbles
            const ctx = processedCanvas.getContext('2d');
            ctx.strokeStyle = 'blue';
            ctx.lineWidth = 2;
            ctx.strokeRect(startPoint.x, startPoint.y, currentPoint.x - startPoint.x, currentPoint.y - startPoint.y);
        });

        processedCanvas.addEventListener('mouseup', (e) => {
            if (!isAdding || !startPoint) return;
            const rect = processedCanvas.getBoundingClientRect();
            const endPoint = {
                x: (e.clientX - rect.left) * (processedCanvas.width / rect.width),
                y: (e.clientY - rect.top) * (processedCanvas.height / rect.height)
            };

            const x1 = Math.min(startPoint.x, endPoint.x);
            const y1 = Math.min(startPoint.y, endPoint.y);
            const x2 = Math.max(startPoint.x, endPoint.x);
            const y2 = Math.max(startPoint.y, endPoint.y);

            // Ignore tiny boxes
            if (x2 - x1 < 5 || y2 - y1 < 5) {
                startPoint = null;
                redrawCanvas();
                return;
            }

            const area = (x2 - x1) * (y2 - y1);
            const largeThreshold = 500;
            const mediumThreshold = 150;
            let category = 'کوچک';
            let colorVec = [255, 165, 0, 255]; // Orange

            if (area >= largeThreshold) {
                category = 'بزرگ';
                colorVec = [255, 0, 0, 255]; // Red
            } else if (area >= mediumThreshold) {
                category = 'متوسط';
                colorVec = [0, 255, 0, 255]; // Green
            }

            processedBubbles.push({
                box: [x1, y1, x2, y2],
                area: area,
                category: category,
                colorVec: colorVec,
                source: 'user' // Mark as user-added
            });

            startPoint = null;
            redrawCanvas();
            refreshAllDisplays();
        });

        processedCanvas.addEventListener('click', (e) => {
            if (!isDeleting) return;
            const rect = processedCanvas.getBoundingClientRect();
            const clickPoint = {
                x: (e.clientX - rect.left) * (processedCanvas.width / rect.width),
                y: (e.clientY - rect.top) * (processedCanvas.height / rect.height)
            };

            let bubbleDeleted = false;
            for (let i = processedBubbles.length - 1; i >= 0; i--) {
                const bubble = processedBubbles[i];
                let [x1, y1, x2, y2] = [0,0,0,0];

                if (bubble.box) {
                    [x1, y1, x2, y2] = bubble.box;
                } else if (bubble.contour) {
                    // Approximate bounding box for contours
                    const rect = cv.boundingRect(bubble.contour);
                    [x1, y1, x2, y2] = [rect.x, rect.y, rect.x + rect.width, rect.y + rect.height];
                }

                if (clickPoint.x >= x1 && clickPoint.x <= x2 && clickPoint.y >= y1 && clickPoint.y <= y2) {
                    processedBubbles.splice(i, 1);
                    bubbleDeleted = true;
                    break; // Only delete one bubble per click
                }
            }

            if (bubbleDeleted) {
                redrawCanvas();
                refreshAllDisplays();
            }
        });
    }

    const bubbleTooltip = document.getElementById('bubble-tooltip');

    if (processedCanvas && bubbleTooltip && hoverInfoCheckbox) {
        hoverInfoCheckbox.disabled = false; // Enable it on load

        processedCanvas.addEventListener('mousemove', (event) => {
            if (!hoverInfoCheckbox.checked || processedBubbles.length === 0) {
                if (bubbleTooltip) bubbleTooltip.style.display = 'none';
                return;
            }

            const rect = processedCanvas.getBoundingClientRect();
            const scaleX = processedCanvas.width / rect.width;
            const scaleY = processedCanvas.height / rect.height;
            const canvasX = (event.clientX - rect.left) * scaleX;
            const canvasY = (event.clientY - rect.top) * scaleY;

            let foundBubble = null;
            for (const bubble of processedBubbles) {
                // Check if the mouse point is within the bounding box for AI/user bubbles
                if (bubble.box) {
                    const [x1, y1, x2, y2] = bubble.box;
                    if (canvasX >= x1 && canvasX <= x2 && canvasY >= y1 && canvasY <= y2) {
                        foundBubble = bubble;
                        break;
                    }
                }
                // Fallback for OpenCV contour-based bubbles
                else if (bubble.contour && cvIsReady && !bubble.contour.isDeleted()) {
                    const mousePoint = new cv.Point(canvasX, canvasY);
                    const distance = cv.pointPolygonTest(bubble.contour, mousePoint, false);
                    if (distance >= 0) {
                        foundBubble = bubble;
                    }
                    mousePoint.delete();
                    if(foundBubble) break;
                }
            }

            if (foundBubble) {
                const scaleFactor = parseFloat(scaleFactorInput.value) || 0;
                const areaInNm2 = foundBubble.area * scaleFactor;
                const areaInPx2 = foundBubble.area;
                let areaText = `مساحت: ${areaInNm2.toLocaleString()} nm²<br>(${areaInPx2.toLocaleString()} px²)`;
                bubbleTooltip.innerHTML = `${areaText}<br>دسته: ${foundBubble.category}`;
                bubbleTooltip.style.left = `${event.pageX + 15}px`;
                bubbleTooltip.style.top = `${event.pageY + 15}px`;
                bubbleTooltip.style.display = 'block';
            } else {
                bubbleTooltip.style.display = 'none';
            }
        });

        processedCanvas.addEventListener('mouseout', () => {
            if (bubbleTooltip) {
                bubbleTooltip.style.display = 'none';
            }
        });

        hoverInfoCheckbox.addEventListener('change', (event) => {
            if (!event.target.checked && bubbleTooltip) {
                bubbleTooltip.style.display = 'none';
            }
        });
    }

    // --- Other UI Listeners ---
    const handleSliderChange = () => {
        if (uploadedImage.src && uploadedImage.src !== '#' && cvIsReady && processingHistory.length > 0) {
            processImage();
        }
    };

    if (contrastSlider) {
        contrastValueSpan.textContent = contrastSlider.value;
        contrastSlider.addEventListener('input', (e) => contrastValueSpan.textContent = e.target.value);
        contrastSlider.addEventListener('change', handleSliderChange);
    }
    if (sensitivitySlider) {
        sensitivityValueSpan.textContent = sensitivitySlider.value;
        sensitivitySlider.addEventListener('input', (e) => sensitivityValueSpan.textContent = e.target.value);
        sensitivitySlider.addEventListener('change', handleSliderChange);
    }
    if (fileUploadInput) {
        fileUploadInput.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    uploadedImage.src = e.target.result;
                    uploadedImage.style.display = 'block';
                    processedCanvas.style.display = 'none';
                    const ctx = processedCanvas.getContext('2d');
                    ctx.clearRect(0, 0, processedCanvas.width, processedCanvas.height);
                    clearResults();
                };
                reader.readAsDataURL(file);
            }
        });
    }
    if (processImageBtn) {
        processImageBtn.addEventListener('click', () => {
            if (uploadedImage.src && uploadedImage.src !== '#' && (uploadedImage.style.display === 'block' || uploadedImage.complete)) {
                processImageBtn.disabled = true;
                processImageBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> در حال پردازش...';
                processImage();
            } else {
                alert("لطفا ابتدا یک تصویر بارگذاری کنید.");
            }
        });
    }
    if (document.getElementById('reset-btn')) {
        document.getElementById('reset-btn').addEventListener('click', () => {
            if(fileUploadInput) fileUploadInput.value = '';
            if(uploadedImage) {
                uploadedImage.style.display = 'none';
                uploadedImage.src = '#';
            }
            if(processedCanvas) {
                processedCanvas.style.display = 'none';
                const ctx = processedCanvas.getContext('2d');
                ctx.clearRect(0, 0, processedCanvas.width, processedCanvas.height);
            }
            clearResults();
            if(contrastSlider) contrastSlider.value = 100;
            if(contrastValueSpan) contrastValueSpan.textContent = '100';
            if(sensitivitySlider) sensitivitySlider.value = 50;
            if(sensitivityValueSpan) sensitivityValueSpan.textContent = '50';

            processingHistory = [];
        });
    }

    // Result buttons
    const resultButtons = [
        { id: 'quality-assesment-btn', action: () => assessQualityByBubbleSize(lastBubbleCount, lastLargeBubbles, lastMediumBubbles, lastSmallBubbles, true) },
        { id: 'bubble-count-btn', action: displayTotalBubbles },
        { id: 'relative-frequency-btn', action: displayRelativeFrequency },
        { id: 'histogram-btn', action: displaySizeHistogram },
        { id: 'porosity-btn', action: calculatePorosity },
        { id: 'psd-btn', action: displayPSD },
        { id: 'concentration-btn', action: calculateConcentration },
        { id: 'concentration-3d-btn', action: calculate3dConcentration }
    ];
    resultButtons.forEach(item => {
        const btn = document.getElementById(item.id);
        if (btn) btn.addEventListener('click', item.action);
    });

    // Export buttons
    const exportButtons = [
        { id: 'export-jpg-btn', action: exportCanvasAsJPG },
        { id: 'export-json-btn', action: exportDataAsJSON },
        { id: 'export-excel-btn', action: exportDataAsXLSX },
        { id: 'export-sql-btn', action: exportDataAsSQL },
        { id: 'export-pdf-btn', action: exportChartToPDF }
    ];
    exportButtons.forEach(item => {
        const btn = document.getElementById(item.id);
        if (btn) btn.addEventListener('click', item.action);
    });

    // Dropdown
    if (document.getElementById('export-dropdown-btn')) {
        document.getElementById('export-dropdown-btn').addEventListener('click', () => {
            document.getElementById('export-dropdown-content').classList.toggle('show');
        });
    }
    window.onclick = (event) => {
        if (!event.target.matches('.dropdown-toggle')) {
            document.querySelectorAll('.dropdown-content.show').forEach(el => el.classList.remove('show'));
        }
    };

    // Collapsibles
    document.querySelectorAll(".collapsible").forEach(coll => {
        coll.addEventListener("click", function() {
            this.classList.toggle("active");
            const content = this.nextElementSibling;
            if (content.style.display === "block") {
                content.style.display = "none";
            } else {
                content.style.display = "block";
            }
        });
    });

    if (document.getElementById('save-image-btn')) {
        document.getElementById('save-image-btn').addEventListener('click', exportCanvasAsJPG);
    }
});

function updateEditUI() {
    if (!addBubbleBtn || !deleteBubbleBtn || !editStatus) return;

    // Update Add Button
    if (isAdding) {
        addBubbleBtn.textContent = 'غیرفعال کردن حالت افزودن';
        addBubbleBtn.classList.add('btn-primary');
        editStatus.textContent = 'حالت افزودن فعال است.';
        processedCanvas.style.cursor = 'crosshair';
    } else {
        addBubbleBtn.innerHTML = '<i class="fa-solid fa-plus-circle"></i> فعال کردن حالت افزودن';
        addBubbleBtn.classList.remove('btn-primary');
    }

    // Update Delete Button
    if (isDeleting) {
        deleteBubbleBtn.textContent = 'غیرفعال کردن حالت حذف';
        deleteBubbleBtn.classList.add('btn-danger');
        editStatus.textContent = 'حالت حذف فعال است.';
        processedCanvas.style.cursor = 'pointer';
    } else {
        deleteBubbleBtn.innerHTML = '<i class="fa-solid fa-trash-alt"></i> فعال کردن حالت حذف';
        deleteBubbleBtn.classList.remove('btn-danger');
    }

    // Reset if neither is active
    if (!isAdding && !isDeleting) {
        editStatus.textContent = 'هیچ حالتی فعال نیست';
        processedCanvas.style.cursor = 'default';
    }
}

function redrawCanvas() {
    if (!cvIsReady || !processedCanvas) return;

    let src = cv.imread(uploadedImage);
    processedCanvas.width = src.cols;
    processedCanvas.height = src.rows;
    let displayMat = src.clone();

    for (const bubble of processedBubbles) {
        const color = new cv.Scalar(...bubble.colorVec);
        // If the bubble is from OpenCV and has a contour, draw the contour
        if (bubble.source === 'opencv' && bubble.contour && !bubble.contour.isDeleted()) {
            const contours = new cv.MatVector();
            contours.push_back(bubble.contour);
            cv.drawContours(displayMat, contours, 0, color, 2, cv.LINE_8);
            contours.delete();
        }
        // Otherwise (AI or user-added), draw the bounding box
        else if (bubble.box) {
            const [x1, y1, x2, y2] = bubble.box;
            let p1 = new cv.Point(x1, y1);
            let p2 = new cv.Point(x2, y2);
            cv.rectangle(displayMat, p1, p2, color, 2, cv.LINE_8, 0);
        }
    }

    cv.imshow(processedCanvas, displayMat);
    src.delete();
    displayMat.delete();
}

function refreshAllDisplays() {
    // 1. Recalculate counts from the current state of processedBubbles
    let bubbleCount = processedBubbles.length;
    let largeBubbles = 0, mediumBubbles = 0, smallBubbles = 0;
    const largeThreshold = 500;
    const mediumThreshold = 150;

    for (const bubble of processedBubbles) {
        if (bubble.area >= largeThreshold) largeBubbles++;
        else if (bubble.area >= mediumThreshold) mediumBubbles++;
        else smallBubbles++;
    }

    // 2. Update global variables
    lastBubbleCount = bubbleCount;
    lastLargeBubbles = largeBubbles;
    lastMediumBubbles = mediumBubbles;
    lastSmallBubbles = smallBubbles;

    // 3. Call all display functions to refresh the UI
    // Note: We are not creating a new history entry here, just updating the view.
    displayTotalBubbles();
    assessQualityByBubbleSize(lastBubbleCount, lastLargeBubbles, lastMediumBubbles, lastSmallBubbles, false); // Don't show section yet
    displayRelativeFrequency();
    displaySizeHistogram();
    calculatePorosity();
    calculateConcentration();
    calculate3dConcentration();
    displayPSD();

    // Make sure the main results panel is visible
    document.getElementById('total-bubble-count').textContent = lastBubbleCount;
    showResultSection('total-count-section');
}

function clearResults() {
    document.getElementById('total-bubble-count').textContent = '-';
    document.getElementById('quality-assessment-value').textContent = '-';
    document.getElementById('large-bubble-count').textContent = '-';
    document.getElementById('large-bubble-percentage').textContent = '-';
    document.getElementById('medium-bubble-count').textContent = '-';
    document.getElementById('medium-bubble-percentage').textContent = '-';
    document.getElementById('small-bubble-count').textContent = '-';
    document.getElementById('small-bubble-percentage').textContent = '-';
    if(document.getElementById('processing-status-msg')) document.getElementById('processing-status-msg').style.display = 'none';
    if (addBubbleBtn) addBubbleBtn.disabled = true;
    if (deleteBubbleBtn) deleteBubbleBtn.disabled = true;
    showResultSection(null);
}

function showResultSection(sectionIdToShow) {
    document.querySelectorAll('.result-section').forEach(s => s.style.display = 'none');
    if (document.getElementById('export-pdf-btn')) {
        const showPdfBtn = ['histogram-section', 'frequency-section', 'psd-section'].includes(sectionIdToShow);
        document.getElementById('export-pdf-btn').style.display = showPdfBtn ? 'inline-block' : 'none';
    }
    if (sectionIdToShow) document.getElementById(sectionIdToShow).style.display = 'block';
}
function assessQualityByBubbleSize(bubbleCount, largeBubbles, mediumBubbles, smallBubbles, displayResult = true) {
    const el = document.getElementById('quality-assessment-value');
    if (!el) return;
    if (bubbleCount === 0) {
        el.textContent = "حباب یافت نشد.";
        return;
    }
    const percMedium = (mediumBubbles / bubbleCount) * 100;
    if (percMedium > ((largeBubbles / bubbleCount)*100 + (smallBubbles / bubbleCount)*100 + 20)) {
        el.textContent = `کیفیت مناسب (${percMedium.toFixed(1)}%)`;
        el.style.color = 'var(--success-color)';
    } else {
        el.textContent = "کیفیت نامناسب";
        el.style.color = 'var(--danger-color)';
    }
    if (displayResult) showResultSection('quality-section');
}
function displayTotalBubbles() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    document.getElementById('total-bubble-count').textContent = lastBubbleCount;
    showResultSection('total-count-section');
}
function displayRelativeFrequency() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    if (typeof Chart === 'undefined') { alert("کتابخانه چارت بارگذاری نشده است."); return; }

    document.getElementById('large-bubble-count').textContent = lastLargeBubbles;
    document.getElementById('medium-bubble-count').textContent = lastMediumBubbles;
    document.getElementById('small-bubble-count').textContent = lastSmallBubbles;
    const percLarge = lastBubbleCount > 0 ? ((lastLargeBubbles / lastBubbleCount) * 100) : 0;
    const percMedium = lastBubbleCount > 0 ? ((lastMediumBubbles / lastBubbleCount) * 100) : 0;
    const percSmall = lastBubbleCount > 0 ? ((lastSmallBubbles / lastBubbleCount) * 100) : 0;
    document.getElementById('large-bubble-percentage').textContent = percLarge.toFixed(1);
    document.getElementById('medium-bubble-percentage').textContent = percMedium.toFixed(1);
    document.getElementById('small-bubble-percentage').textContent = percSmall.toFixed(1);

    if (frequencyChart) frequencyChart.destroy();
    const ctx = document.getElementById('frequencyChartCanvas').getContext('2d');
    frequencyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['بزرگ', 'متوسط', 'کوچک'],
            datasets: [{
                label: 'فراوانی نسبی (%)',
                data: [percLarge, percMedium, percSmall],
                backgroundColor: ['rgba(239, 68, 68, 0.6)', 'rgba(34, 197, 94, 0.6)', 'rgba(245, 158, 11, 0.6)'],
            }]
        },
        options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
    showResultSection('frequency-section');
}
function displaySizeHistogram() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    if (typeof Chart === 'undefined') { return; }
    if (sizeHistogram) sizeHistogram.destroy();

    const scaleFactor = parseFloat(scaleFactorInput.value) || 0;
    const areas = processedBubbles.map(bubble => bubble.area * scaleFactor);
    if (areas.length === 0) { showResultSection('histogram-section'); return; }

    const maxArea = Math.max(...areas);
    const binSize = Math.ceil(maxArea / 15 / 10) * 10 || 10;
    const bins = Array.from({ length: Math.ceil(maxArea / binSize) }, (_, i) => ({
        label: `${i*binSize + 1}-${(i+1)*binSize}`, count: 0
    }));
    areas.forEach(area => {
        const binIndex = Math.floor(area / binSize);
        if (bins[binIndex]) bins[binIndex].count++;
    });

    const ctx = document.getElementById('sizeHistogramCanvas').getContext('2d');
    sizeHistogram = new Chart(ctx, {
        type: 'bar',
        data: { labels: bins.map(b => b.label), datasets: [{ label: 'تعداد حباب‌ها', data: bins.map(b => b.count) }] },
        options: { responsive: true, maintainAspectRatio: false }
    });
    showResultSection('histogram-section');
}
function calculatePorosity() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    const totalBubbleArea = processedBubbles.reduce((acc, b) => acc + b.area, 0);
    const totalImageArea = processedCanvas.width * processedCanvas.height;
    const porosity = totalImageArea > 0 ? (1 - (totalBubbleArea / totalImageArea)) * 100 : 0;
    document.getElementById('porosity-value').textContent = porosity.toFixed(2) + '%';
    showResultSection('porosity-section');
}
function calculateConcentration() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    const totalBubbleArea = processedBubbles.reduce((acc, b) => acc + b.area, 0);
    const totalImageArea = processedCanvas.width * processedCanvas.height;
    const concentration = totalBubbleArea > 0 ? totalImageArea / totalBubbleArea : 0;
    document.getElementById('concentration-value').textContent = concentration.toFixed(2);
    const lastRecord = processingHistory[processingHistory.length - 1];
    if (lastRecord) lastRecord.summary.concentration = parseFloat(concentration.toFixed(2));
    showResultSection('concentration-section');
}
function calculate3dConcentration() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    const totalBubbleVolume = processedBubbles.reduce((acc, b) => {
        const radius = Math.sqrt(b.area / Math.PI);
        return acc + (4/3) * Math.PI * Math.pow(radius, 3);
    }, 0);
    const cuvetteVolume = parseFloat(volumeInput.value) || 0;
    const concentration3d = totalBubbleVolume > 0 ? cuvetteVolume / totalBubbleVolume : 0;
    document.getElementById('concentration-3d-value').textContent = concentration3d.toExponential(2);
    const lastRecord = processingHistory[processingHistory.length - 1];
    if (lastRecord) lastRecord.summary.concentration3d = parseFloat(concentration3d.toExponential(2));
    showResultSection('concentration-3d-section');
}
function displayPSD() {
    if (processingHistory.length === 0 && lastBubbleCount === 0) { return; }
    const scaleFactor = parseFloat(scaleFactorInput.value) || 0;
    const diameters = processedBubbles.map(b => Math.sqrt(4 * b.area / Math.PI) * Math.sqrt(scaleFactor)).sort((a,b) => a-b);
    const psdData = diameters.map((d, i) => ({ x: d, y: (i + 1) / diameters.length * 100 }));

    document.getElementById('d10-value').textContent = (diameters[Math.floor(diameters.length * 0.1)] || 0).toFixed(2);
    document.getElementById('d50-value').textContent = (diameters[Math.floor(diameters.length * 0.5)] || 0).toFixed(2);
    document.getElementById('d90-value').textContent = (diameters[Math.floor(diameters.length * 0.9)] || 0).toFixed(2);

    const ctx = document.getElementById('psd-chart').getContext('2d');
    if (window.psdChart) window.psdChart.destroy();
    window.psdChart = new Chart(ctx, {
        type: 'line',
        data: { datasets: [{ label: 'توزیع تجمعی', data: psdData }] },
        options: { scales: { x: { type: 'linear', position: 'bottom', title: { text: 'قطر (nm)' } }, y: { min: 0, max: 100, title: { text: '% تجمعی' } } } }
    });
    showResultSection('psd-section');
}

function exportChartToPDF() {
    if (typeof window.jspdf?.jsPDF !== 'function' || typeof Chart === 'undefined') {
        alert("کتابخانه PDF یا چارت بارگذاری نشده است."); return;
    }
    let chartInstance = null, chartName = 'Chart';
    if(document.getElementById('histogram-section').style.display !== 'none' && sizeHistogram) { chartInstance = sizeHistogram; chartName = 'Histogram'; }
    else if (document.getElementById('frequency-section').style.display !== 'none' && frequencyChart) { chartInstance = frequencyChart; chartName = 'Frequency'; }
    else if (document.getElementById('psd-section').style.display !== 'none' && window.psdChart) { chartInstance = window.psdChart; chartName = 'PSD'; }
    if (!chartInstance) { alert("نموداری برای خروجی گرفتن فعال نیست."); return; }

    setTimeout(() => {
        try {
            const chartImage = chartInstance.toBase64Image('image/png', 1.0);
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            doc.text(`Chart: ${chartName}`, 10, 10);
            doc.addImage(chartImage, 'PNG', 15, 20, 180, 100);
            doc.save(`${chartName}_${generateTimestamp()}.pdf`);
        } catch(e) { alert(`خطا در تولید PDF: ${e.message}`); }
    }, 200);
}

function updateAndStoreResults(bubbleCount, largeBubbles, mediumBubbles, smallBubbles) {
    lastBubbleCount = bubbleCount;
    lastLargeBubbles = largeBubbles;
    lastMediumBubbles = mediumBubbles;
    lastSmallBubbles = smallBubbles;

    assessQualityByBubbleSize(lastBubbleCount, lastLargeBubbles, lastMediumBubbles, lastSmallBubbles, false);
    const qualityMsg = document.getElementById('quality-assessment-value').textContent;
    const totalBubbleArea = processedBubbles.reduce((acc, bubble) => acc + bubble.area, 0);
    const totalImageArea = processedCanvas.width * processedCanvas.height;
    const porosity = totalImageArea > 0 ? (1 - (totalBubbleArea / totalImageArea)) * 100 : 0;

    const historyEntry = {
        recordId: processingHistory.length + 1,
        gregorianTimestamp: new Date().toISOString(),
        jalaaliTimestamp: getJalaaliDateTimeString(),
        summary: {
            totalBubbles: lastBubbleCount,
            categories: {
                large: { count: lastLargeBubbles, percentage: lastBubbleCount > 0 ? parseFloat(((lastLargeBubbles / lastBubbleCount) * 100).toFixed(1)) : 0 },
                medium: { count: lastMediumBubbles, percentage: lastBubbleCount > 0 ? parseFloat(((lastMediumBubbles / lastBubbleCount) * 100).toFixed(1)) : 0 },
                small: { count: lastSmallBubbles, percentage: lastBubbleCount > 0 ? parseFloat(((lastSmallBubbles / lastBubbleCount) * 100).toFixed(1)) : 0 }
            },
            qualityAssessment: qualityMsg,
            porosity: parseFloat(porosity.toFixed(2))
        },
        detailedBubbles: processedBubbles.map(b => ({
            area: b.area,
            category: b.category,
            source: b.source,
            box: b.box,
        }))
    };
    processingHistory.push(historyEntry);

    if(document.getElementById('processing-status-msg')) {
        document.getElementById('processing-status-msg').textContent = `پردازش با موفقیت انجام شد. ${bubbleCount} حباب شناسایی شد.`;
        document.getElementById('processing-status-msg').style.display = 'block';
    }

    if (addBubbleBtn) addBubbleBtn.disabled = false;
    if (deleteBubbleBtn) deleteBubbleBtn.disabled = false;
    refreshAllDisplays();
}

function getJalaaliDateTimeString() {
    if (typeof jalaali === 'undefined') return new Date().toLocaleString('fa-IR-u-nu-latn');
    try {
        const now = new Date();
        const jd = jalaali.toJalaali(now.getFullYear(), now.getMonth() + 1, now.getDate());
        const time = now.toTimeString().split(' ')[0];
        return `${jd.jy}/${String(jd.jm).padStart(2, '0')}/${String(jd.jd).padStart(2, '0')} ${time}`;
    } catch (e) { return new Date().toLocaleString('fa-IR-u-nu-latn'); }
}
