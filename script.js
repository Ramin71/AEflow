document.addEventListener('DOMContentLoaded', () => {
    const loadImageBtn = document.getElementById('loadImageBtn');
    const displayedImage = document.getElementById('displayedImage');
    const imageCanvas = document.getElementById('imageCanvas'); // Get the canvas element
    const ctx = imageCanvas.getContext('2d');
    let model = undefined; // Variable to hold the COCO-SSD model
    let lastPredictions = []; // To store the last set of predictions for other functions to use
    let sessionAnalysisData = []; // To store all analysis data for export

    // Scale setting variables
    let isSettingScaleMode = false;
    let scalePoints = [];
    let pixelsPerMillimeter = null;
    let scaleLengthMm = null; // User-defined length for the scale line

    // Hidden file input
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';

    loadImageBtn.addEventListener('click', () => {
        fileInput.click(); // Trigger click on hidden file input
    });

    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                displayedImage.src = e.target.result;
                displayedImage.style.display = 'block';
                imageCanvas.style.display = 'none'; // Hide canvas when new image is loaded

                // Clear previous drawings on canvas
                ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

                // Reset file input to allow loading the same file again if needed
                fileInput.value = '';
            }
            reader.readAsDataURL(file);
        }
    });

    // Placeholder for other button functionalities
    const processImageBtn = document.getElementById('processImageBtn');
    processImageBtn.addEventListener('click', () => {
        if (!displayedImage.src || displayedImage.src.endsWith('#')) {
            alert('لطفا ابتدا یک تصویر بارگزاری کنید.');
            return;
        }
        console.log('AI Image Processing button clicked');
        // TODO: Implement AI image processing
        // For now, let's draw the image to canvas as a placeholder
        // drawImageOnCanvas(); // This will be handled by detectObjects
        detectObjects();
        // alert('پردازش تصویر (نمونه اولیه). اشیاء شناسایی خواهند شد.');
    });

    // Load COCO-SSD model
    async function loadModel() {
        try {
            model = await cocoSsd.load();
            console.log('Model loaded successfully');
            // Enable the process button once the model is loaded
            processImageBtn.disabled = false;
            processImageBtn.textContent = 'پردازش هوش مصنوعی تصویر';
        } catch (err) {
            console.error('Failed to load the model', err);
            alert('خطا در بارگزاری مدل هوش مصنوعی.');
        }
    }
    // Call loadModel when the script loads
    // Disable button until model is loaded
    if (processImageBtn) {
        processImageBtn.disabled = true;
        processImageBtn.textContent = 'در حال بارگزاری مدل...';
    }
    loadModel();


    async function detectObjects() {
        if (!model) {
            alert('مدل هنوز بارگذاری نشده است. لطفا کمی صبر کنید.');
            return;
        }
        if (!displayedImage.src || displayedImage.src.endsWith('#') || displayedImage.naturalWidth === 0) {
            alert('لطفا ابتدا یک تصویر معتبر بارگزاری کنید.');
            return;
        }

        // Set canvas dimensions to image dimensions
        imageCanvas.width = displayedImage.naturalWidth;
        imageCanvas.height = displayedImage.naturalHeight;

        // Draw image onto canvas
        ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
        displayedImage.style.display = 'none'; // Hide original image
        imageCanvas.style.display = 'block'; // Show canvas

        try {
            const allPredictions = await model.detect(imageCanvas);
            lastPredictions = allPredictions.filter(p => p.score >= modelConfidenceThreshold); // Apply sensitivity

            console.log('All Detections: ', allPredictions.length, 'Filtered by threshold (', modelConfidenceThreshold, '):', lastPredictions.length);
            drawBoundingBoxes(lastPredictions);

            if (lastPredictions.length === 0) {
                if (allPredictions.length > 0) {
                    alert(`هیچ شیء با درجه اطمینان ${modelConfidenceThreshold * 100}% یا بالاتر شناسایی نشد. (اشیاء با اطمینان کمتر یافت شدند، حساسیت را افزایش دهید)`);
                } else {
                    alert('هیچ شیء در تصویر شناسایی نشد.');
                }
            }
             // Clear previous results when new processing is done
            document.getElementById('relativeFrequencyResults').innerHTML = '';
            document.getElementById('countResults').innerHTML = '';
            document.getElementById('qualityDetectionResults').innerHTML = '';
        } catch (err) {
            console.error('Error during object detection:', err);
            alert('خطا در هنگام تشخیص اشیاء.');
        }
    }

    function drawBoundingBoxes(predictions) {
        // Clear previous drawings (image is redrawn in detectObjects)
        // ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        // ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height); // Redraw original image

        predictions.forEach(prediction => {
            // Bounding box
            ctx.beginPath();
            ctx.rect(...prediction.bbox);
            ctx.lineWidth = 2;
            ctx.strokeStyle = 'red'; // Color of the bounding box
            ctx.fillStyle = 'red'; // Color for the text background
            ctx.stroke();

            // Label
            const className = prediction.class.toLowerCase();
            const displayName = customLabels[className] || prediction.class; // Use custom label if available
            const scoreText = `(${(prediction.score * 100).toFixed(0)}%)`;
            const fullText = `${displayName} ${scoreText}`;

            ctx.font = '16px Arial'; // Slightly smaller font for potentially longer custom labels + score
            const textWidth = ctx.measureText(fullText).width;
            const textHeight = 18; // Approximation for font size

            // Draw a filled rectangle for text background
            ctx.fillRect(prediction.bbox[0], prediction.bbox[1] > textHeight ? prediction.bbox[1] - textHeight : prediction.bbox[1], textWidth + 4, textHeight + 4);

            // Draw the text
            ctx.fillStyle = 'white'; // Color of the text
            let yPos = prediction.bbox[1] > textHeight ? prediction.bbox[1] - 2 : prediction.bbox[1] + textHeight - 2;
            ctx.fillText(fullText, prediction.bbox[0] + 2, yPos);

            if (pixelsPerMillimeter) {
                const realWidth = (prediction.bbox[2] / pixelsPerMillimeter).toFixed(1);
                const realHeight = (prediction.bbox[3] / pixelsPerMillimeter).toFixed(1);
                const dimensionText = `${realWidth}mm x ${realHeight}mm`;
                ctx.font = '12px Arial'; // Smaller font for dimensions
                const dimTextWidth = ctx.measureText(dimensionText).width;
                const dimTextHeight = 12;

                // Position dimension text below the main label
                let dimYPos = (prediction.bbox[1] > textHeight) ? prediction.bbox[1] + dimTextHeight -2 : prediction.bbox[1] + textHeight + dimTextHeight -2 ;

                // Adjust background for dimension text if necessary (could get complex if labels are at bottom of bbox)
                // For simplicity, just drawing text. A proper solution might extend the background rect.
                ctx.fillStyle = 'rgba(0,0,0,0.5)'; // Semi-transparent black background for dimension text
                ctx.fillRect(prediction.bbox[0], yPos + 2, Math.max(textWidth, dimTextWidth) + 4, dimTextHeight + 4); // A bit of hacky positioning
                ctx.fillStyle = 'white';
                ctx.fillText(dimensionText, prediction.bbox[0] + 2, yPos + dimTextHeight);

            }
        });

        // If scale points are set, redraw them
        if (scalePoints.length > 0) {
            drawScaleLineAndPoints();
        }
    }

    function drawScaleLineAndPoints() {
        if (!imageCanvas.getContext) return; // Ensure canvas is active
        // const tempCtx = imageCanvas.getContext('2d'); // Use the main context

        // Redraw the image first if it's supposed to be there.
        // This might be complex if other drawings are on top.
        // For simplicity, assume detectObjects or a similar function has drawn the base image.

        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(0, 0, 255, 0.7)'; // Blue for scale line
        ctx.fillStyle = 'rgba(0, 0, 255, 0.7)';

        scalePoints.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 5, 0, 2 * Math.PI);
            ctx.fill();
        });

        if (scalePoints.length === 2) {
            ctx.beginPath();
            ctx.moveTo(scalePoints[0].x, scalePoints[0].y);
            ctx.lineTo(scalePoints[1].x, scalePoints[1].y);
            ctx.stroke();
            if (scaleLengthMm) {
                const midX = (scalePoints[0].x + scalePoints[1].x) / 2;
                const midY = (scalePoints[0].y + scalePoints[1].y) / 2;
                ctx.fillStyle = 'blue';
                ctx.font = '14px Arial';
                ctx.fillText(`${scaleLengthMm} mm`, midX + 5, midY - 5);
            }
        }
    }


    // function drawImageOnCanvas() { // This function is now integrated into detectObjects
    //     // Ensure the image is loaded before drawing
    //     if (displayedImage.complete && displayedImage.naturalHeight !== 0) {
    //         imageCanvas.width = displayedImage.naturalWidth;
    //         imageCanvas.height = displayedImage.naturalHeight;
    //         ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
    //         displayedImage.style.display = 'none'; // Hide original image
    //         imageCanvas.style.display = 'block'; // Show canvas
    //     } else {
    //         // If the image isn't loaded yet, wait for it
    //         displayedImage.onload = () => {
    //             imageCanvas.width = displayedImage.naturalWidth;
    //             imageCanvas.height = displayedImage.naturalHeight;
    //             ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
    //             displayedImage.style.display = 'none';
    //             imageCanvas.style.display = 'block';
    //         };
    //     }
    // }


    const relativeFrequencyBtn = document.getElementById('relativeFrequencyBtn');
    relativeFrequencyBtn.addEventListener('click', () => {
        console.log('Relative Frequency button clicked');
        if (lastPredictions.length === 0) {
            alert('ابتدا تصویر را پردازش کنید و یا مطمئن شوید اشیائی شناسایی شده‌اند.');
            return;
        }
        calculateAndDisplayRelativeFrequency(lastPredictions);
    });

    function calculateAndDisplayRelativeFrequency(predictions) {
        const resultsContainer = document.getElementById('relativeFrequencyResults');
        resultsContainer.innerHTML = '<h3>فراوانی نسبی بر اساس مساحت:</h3>';

        if (!imageCanvas.width || !imageCanvas.height) {
            resultsContainer.innerHTML += '<p>ابعاد تصویر برای محاسبه در دسترس نیست.</p>';
            return;
        }
        const totalImageArea = imageCanvas.width * imageCanvas.height;

        // Define thresholds for size categories.
        // If scale is set, use mm^2, otherwise use percentage of total image area.
        let largeThreshold, smallThreshold;
        let usingMmScaleForArea = false;

        if (pixelsPerMillimeter && pixelsPerMillimeter > 0) {
            // Example thresholds in mm^2 - these need to be defined based on expected object sizes
            // Let's say "large" is > 500 mm^2, "small" is < 50 mm^2
            largeThreshold = 500; // mm^2
            smallThreshold = 50;  // mm^2
            usingMmScaleForArea = true;
            resultsContainer.innerHTML = '<h3>فراوانی نسبی بر اساس مساحت (میلیمتر مربع):</h3>';
        } else {
            if (!imageCanvas.width || !imageCanvas.height) {
                resultsContainer.innerHTML += '<p>ابعاد تصویر برای محاسبه در دسترس نیست.</p>';
                return;
            }
            const totalImageArea = imageCanvas.width * imageCanvas.height;
            largeThreshold = totalImageArea * 0.1; // More than 10% of image area
            smallThreshold = totalImageArea * 0.01; // Less than 1% of image area
            resultsContainer.innerHTML = '<h3>فراوانی نسبی بر اساس مساحت (پیکسل):</h3>';
        }


        let sizes = {
            large: { count: 0, totalArea: 0, objects: [] },
            medium: { count: 0, totalArea: 0, objects: [] },
            small: { count: 0, totalArea: 0, objects: [] }
        };

        predictions.forEach(p => {
            let area;
            if (usingMmScaleForArea) {
                const realWidth = p.bbox[2] / pixelsPerMillimeter;
                const realHeight = p.bbox[3] / pixelsPerMillimeter;
                area = realWidth * realHeight; // Area in mm^2
            } else {
                area = p.bbox[2] * p.bbox[3]; // Area in pixels
            }

            if (area >= largeThreshold) {
                sizes.large.count++;
                sizes.large.totalArea += area;
                sizes.large.objects.push(p);
            } else if (area < smallThreshold) {
                sizes.small.count++;
                sizes.small.totalArea += area;
                sizes.small.objects.push(p);
            } else {
                sizes.medium.count++;
                sizes.medium.totalArea += area;
                sizes.medium.objects.push(p);
            }
        });

        const totalObjects = predictions.length;
        if (totalObjects === 0) {
            resultsContainer.innerHTML += '<p>هیچ شیئی برای تحلیل وجود ندارد.</p>';
            return;
        }

        const graphContainer = document.createElement('div');
        graphContainer.className = 'bar-graph-container';

        for (const category in sizes) {
            const percentage = totalObjects > 0 ? (sizes[category].count / totalObjects) * 100 : 0;
            const p = document.createElement('p');
            p.innerHTML = `<b>${translateCategory(category)}:</b> ${sizes[category].count} شیء (${percentage.toFixed(1)}%)`;
            resultsContainer.appendChild(p);

            // Create bar for graph
            const bar = document.createElement('div');
            bar.className = `bar ${category.toLowerCase()}`; // CSS classes: bar large, bar medium, bar small
            bar.style.width = `${percentage}%`; // Width of bar based on percentage
            bar.textContent = `${sizes[category].count} (${percentage.toFixed(1)}%)`;
            graphContainer.appendChild(bar);
        }
        resultsContainer.appendChild(graphContainer);

        // Store calculated sizes for other functions (e.g., quality detection)
        // This could be a global variable or passed around if state management becomes more complex
        window.calculatedSizes = sizes;
    }

    function translateCategory(category) {
        switch (category) {
            case 'large': return 'بزرگ';
            case 'medium': return 'متوسط (مطلوب)';
            case 'small': return 'ریز';
            default: return category;
        }
    }

    const countBtn = document.getElementById('countBtn');
    countBtn.addEventListener('click', () => {
        console.log('Count button clicked');
        const resultsContainer = document.getElementById('countResults');
        resultsContainer.innerHTML = ''; // Clear previous results

        if (lastPredictions.length === 0 && displayedImage.src.endsWith('#')) {
            alert('ابتدا تصویر را پردازش کنید.');
            resultsContainer.innerHTML = '<p>ابتدا تصویر را پردازش کنید.</p>';
            return;
        }
        if (lastPredictions.length === 0 && !displayedImage.src.endsWith('#')) {
             alert('هیچ شیئی در تصویر شناسایی نشده است.');
             resultsContainer.innerHTML = '<p>هیچ شیئی در تصویر شناسایی نشده است.</p>';
             return;
        }

        resultsContainer.innerHTML = `<h3>تعداد کل اشیاء شناسایی شده:</h3><p>${lastPredictions.length} عدد</p>`;
    });

    const qualityDetectionBtn = document.getElementById('qualityDetectionBtn');
    qualityDetectionBtn.addEventListener('click', () => {
        console.log('Quality Detection button clicked');
        const resultsContainer = document.getElementById('qualityDetectionResults');
        resultsContainer.innerHTML = ''; // Clear previous results

        if (!window.calculatedSizes) {
            alert('ابتدا فراوانی نسبی را محاسبه کنید.');
            resultsContainer.innerHTML = '<p>ابتدا فراوانی نسبی را محاسبه کنید.</p>';
            return;
        }

        const { large, medium, small } = window.calculatedSizes;
        const totalObjects = large.count + medium.count + small.count;

        if (totalObjects === 0) {
            resultsContainer.innerHTML = '<p>هیچ شیئی برای تحلیل کیفیت وجود ندارد.</p>';
            return;
        }

        const mediumPercentage = (medium.count / totalObjects) * 100;
        const largePercentage = (large.count / totalObjects) * 100;
        const smallPercentage = (small.count / totalObjects) * 100;

        resultsContainer.innerHTML = `<h3>تشخیص کیفیت بر اساس اندازه:</h3>`;

        // Condition: if the relative frequency of medium-sized objects is 20% more than OTHER categories.
        // This means medium% > large% + 20  AND medium% > small% + 20
        // OR, more simply, medium count is significantly higher.
        // Let's interpret "20 درصد بیشتر بود" as medium percentage is at least 20 percentage points higher than both large and small.

        let qualityMessage = '<p>کیفیت بر اساس توزیع اندازه، بهینه نیست.</p>'; // Default message

        if (medium.count > 0 && mediumPercentage > largePercentage + 20 && mediumPercentage > smallPercentage + 20) {
            qualityMessage = `<p style="color: green;">غلظت و اندازه شی در کیفیت مناسب (فراوانی اشیاء متوسط: ${medium.count} عدد - ${mediumPercentage.toFixed(1)}%)</p>`;
        } else if (medium.count > 0 && mediumPercentage > largePercentage && mediumPercentage > smallPercentage) {
            // If medium is the most frequent, but not by a 20 percentage point margin
             qualityMessage = `<p style="color: orange;">غلظت اشیاء متوسط بیشتر است، اما نه با اختلاف قابل توجه برای کیفیت ایده‌آل. (متوسط: ${mediumPercentage.toFixed(1)}%, بزرگ: ${largePercentage.toFixed(1)}%, ریز: ${smallPercentage.toFixed(1)}%)</p>`;
        } else if (large.count > medium.count && large.count > small.count) {
            qualityMessage = `<p style="color: red;">غلظت اشیاء بزرگ غالب است. (بزرگ: ${largePercentage.toFixed(1)}%, متوسط: ${mediumPercentage.toFixed(1)}%, ریز: ${smallPercentage.toFixed(1)}%)</p>`;
        } else if (small.count > medium.count && small.count > large.count) {
            qualityMessage = `<p style="color: blue;">غلظت اشیاء ریز غالب است. (ریز: ${smallPercentage.toFixed(1)}%, متوسط: ${mediumPercentage.toFixed(1)}%, بزرگ: ${largePercentage.toFixed(1)}%)</p>`;
        }

        resultsContainer.innerHTML += qualityMessage;
        resultsContainer.innerHTML += `<p>جزئیات فراوانی: بزرگ: ${large.count} (${largePercentage.toFixed(1)}%), متوسط: ${medium.count} (${mediumPercentage.toFixed(1)}%), ریز: ${small.count} (${smallPercentage.toFixed(1)}%)</p>`;

        // After displaying, store this analysis data for potential export
        // Ensure all necessary data is available before trying to push
        if (lastPredictions && lastPredictions.length > 0 && window.calculatedSizes) {
            const currentAnalysis = {
                timestamp: new Date().toLocaleString('fa-IR'),
                totalObjects: lastPredictions.length,
                largeCount: large.count,
                largePercentage: largePercentage.toFixed(1),
                mediumCount: medium.count,
                mediumPercentage: mediumPercentage.toFixed(1),
                smallCount: small.count,
                smallPercentage: smallPercentage.toFixed(1),
                qualityMessage: qualityMessage.replace(/<[^>]+>/g, '') // Strip HTML tags for Excel
            };
            sessionAnalysisData.push(currentAnalysis);
            console.log("Analysis data added for export:", currentAnalysis);
            console.log("Total session data for export:", sessionAnalysisData);
        }

    });

    const exportResultsBtn = document.getElementById('exportResultsBtn');
    exportResultsBtn.addEventListener('click', () => {
        console.log('Export Results button clicked');
        if (sessionAnalysisData.length === 0) {
            alert('هیچ داده تحلیلی برای خروجی گرفتن وجود ندارد. ابتدا یک یا چند تصویر را پردازش و تحلیل کنید.');
            return;
        }

        // Define Excel headers based on your requirements
        const headers = [
            "ردیف",
            "زمان ثبت",
            "تعداد کل اشیاء",
            "تعداد اشیاء بزرگ",
            "درصد اشیاء بزرگ",
            "تعداد اشیاء متوسط",
            "درصد اشیاء متوسط",
            "تعداد اشیاء ریز",
            "درصد اشیاء ریز",
            "پیام کیفیت"
        ];

        const dataForSheet = sessionAnalysisData.map((analysis, index) => ({
            "ردیف": index + 1,
            "زمان ثبت": analysis.timestamp,
            "تعداد کل اشیاء": analysis.totalObjects,
            "تعداد اشیاء بزرگ": analysis.largeCount,
            "درصد اشیاء بزرگ": analysis.largePercentage,
            "تعداد اشیاء متوسط": analysis.mediumCount,
            "درصد اشیاء متوسط": analysis.mediumPercentage,
            "تعداد اشیاء ریز": analysis.smallCount,
            "درصد اشیاء ریز": analysis.smallPercentage,
            "پیام کیفیت": analysis.qualityMessage
        }));

        // Create worksheet and workbook
        const ws = XLSX.utils.json_to_sheet(dataForSheet, { header: headers });
        // Adjust column widths (optional, but good for readability)
        const colWidths = headers.map(header => ({ wch: header.length + 5 })); // Base width on header length + some padding
        // More specific widths:
        colWidths[0].wch = 5; // ردیف
        colWidths[1].wch = 20; // زمان ثبت
        colWidths[9].wch = 50; // پیام کیفیت
        ws['!cols'] = colWidths;


        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "نتایج تحلیل تصویر");

        // Generate Excel file and trigger download
        XLSX.writeFile(wb, "نتایج_تحلیل_تصویر.xlsx");
        alert('فایل اکسل با موفقیت تولید و دانلود شد.');
    });

    const setScaleBtn = document.getElementById('setScaleBtn');
    setScaleBtn.addEventListener('click', () => {
        isSettingScaleMode = !isSettingScaleMode;
        if (isSettingScaleMode) {
            setScaleBtn.textContent = 'لغو تنظیم مقیاس (نقطه اول)';
            setScaleBtn.style.backgroundColor = '#ffc107'; // Yellowish color for active mode
            imageCanvas.style.cursor = 'crosshair';
            scalePoints = [];
            pixelsPerMillimeter = null; // Reset existing scale
            scaleLengthMm = null;
            alert('حالت تنظیم مقیاس فعال شد. روی تصویر در نقطه شروع خط مقیاس کلیک کنید.');
             // Redraw canvas to clear old scale lines if any, then redraw predictions
            if (lastPredictions.length > 0) {
                ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
                ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height); // Assumes displayedImage holds the clean image
                drawBoundingBoxes(lastPredictions); // Redraw predictions without old scale
            } else if (imageCanvas.style.display === 'block') { // Image might be on canvas without predictions
                 ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
                 ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
            }

        } else {
            setScaleBtn.textContent = 'تنظیم مقیاس اندازه';
            setScaleBtn.style.backgroundColor = '#007bff'; // Original color
            imageCanvas.style.cursor = 'default';
            if (scalePoints.length !== 2 && scalePoints.length !== 0) { // Canceled mid-process
                 alert('تنظیم مقیاس لغو شد.');
            }
            scalePoints = []; // Clear points if exiting mode
            // Redraw to remove any visual cues like points if not finalized
            if (lastPredictions.length > 0) {
                drawBoundingBoxes(lastPredictions); // Redraw predictions
            } else if (imageCanvas.style.display === 'block' && displayedImage.src !== '#' && displayedImage.src !== '') {
                 ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
                 ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
            }
        }
        console.log('Set Scale Mode:', isSettingScaleMode);
    });

    imageCanvas.addEventListener('click', (event) => {
        if (!isSettingScaleMode || imageCanvas.style.display === 'none') return;

        const rect = imageCanvas.getBoundingClientRect();
        const scaleX = imageCanvas.width / rect.width;
        const scaleY = imageCanvas.height / rect.height;
        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        scalePoints.push({ x, y });
        // Redraw current image content and then the scale line/points
        if (lastPredictions.length > 0) {
            // To avoid flicker or multiple redraws, it's better if drawBoundingBoxes handles drawing scale points
            // For now, simple redraw:
            ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height); // Redraw base image
            drawBoundingBoxes(lastPredictions); // This will now also call drawScaleLineAndPoints
        } else {
            ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height); // Redraw base image
            drawScaleLineAndPoints(); // Draw points/line on clean image
        }


        if (scalePoints.length === 1) {
            setScaleBtn.textContent = 'لغو تنظیم مقیاس (نقطه دوم)';
            alert('نقطه اول ثبت شد. روی نقطه دوم کلیک کنید.');
        } else if (scalePoints.length === 2) {
            const userLengthInput = prompt('طول خط کشیده شده به میلیمتر (mm) چقدر است؟', '10');
            if (userLengthInput && !isNaN(parseFloat(userLengthInput)) && parseFloat(userLengthInput) > 0) {
                scaleLengthMm = parseFloat(userLengthInput);
                const dx = scalePoints[1].x - scalePoints[0].x;
                const dy = scalePoints[1].y - scalePoints[0].y;
                const pixelDistance = Math.sqrt(dx * dx + dy * dy);
                pixelsPerMillimeter = pixelDistance / scaleLengthMm;
                alert(`مقیاس تنظیم شد: هر ${pixelsPerMillimeter.toFixed(2)} پیکسل معادل 1 میلیمتر است.`);

                // Redraw with new scale info
                if (lastPredictions.length > 0) {
                    drawBoundingBoxes(lastPredictions);
                } else {
                     drawScaleLineAndPoints(); // Redraw the scale line with its label
                }

            } else {
                alert('ورودی نامعتبر بود. تنظیم مقیاس لغو شد.');
                scalePoints = []; // Reset points
                pixelsPerMillimeter = null;
                scaleLengthMm = null;
                 if (lastPredictions.length > 0) {
                    drawBoundingBoxes(lastPredictions); // Redraw without scale attempts
                } else {
                     ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height); // Redraw base image
                }
            }
            isSettingScaleMode = false;
            imageCanvas.style.cursor = 'default';
            setScaleBtn.textContent = 'تنظیم مقیاس اندازه';
            setScaleBtn.style.backgroundColor = '#007bff';
        }
    });


    // Settings functionality placeholders
    const sensitivitySlider = document.getElementById('sensitivitySlider');
    let modelConfidenceThreshold = 0.5; // Default coco-ssd confidence, maps to slider 50

    sensitivitySlider.addEventListener('input', (event) => {
        // COCO-SSD default confidence threshold is often around 0.5.
        // Slider value is 0-100. We can map this to a suitable range, e.g., 0.01 to 0.99 for model.
        // A higher "sensitivity" on slider means LOWER confidence threshold for the model (detects more, less certain objects)
        // A lower "sensitivity" on slider means HIGHER confidence threshold (detects fewer, more certain objects)
        modelConfidenceThreshold = 1.0 - (event.target.value / 100);
        if (modelConfidenceThreshold < 0.01) modelConfidenceThreshold = 0.01; // Min threshold
        if (modelConfidenceThreshold > 0.99) modelConfidenceThreshold = 0.99; // Max threshold

        console.log('Sensitivity slider changed to:', event.target.value, 'Model confidence threshold set to:', modelConfidenceThreshold.toFixed(2));

        // If a model is loaded and predictions exist, re-process with new sensitivity
        // This requires the model.detect() to accept a confidence score or re-filtering predictions.
        // COCO-SSD model.detect() itself doesn't take a confidence parameter directly in its call.
        // We would typically filter the `predictions` array *after* detection based on `prediction.score`.
        // So, if we want immediate effect, we need to re-run detection or re-filter and re-draw.
        if (model && lastPredictions.length > 0 && imageCanvas.style.display === 'block') {
            console.log("Re-filtering predictions with new threshold.");
            // Re-draw with new sensitivity (filter predictions)
            // We need to draw the original image first, then the filtered predictions.
            ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
            ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
            const filteredPredictions = lastPredictions.filter(p => p.score >= modelConfidenceThreshold);
            drawBoundingBoxes(filteredPredictions); // Draw only boxes that meet new threshold
            // Note: This does not re-run the AI, just re-filters the display of the last AI run.
            // For a "true" sensitivity change affecting the model's internal detection,
            // the model itself would need to support it, or we'd need a different model type.
            // For COCO-SSD, filtering output by score is the standard way.
        } else if (model && displayedImage.src !== '#' && !displayedImage.src.endsWith('#') && imageCanvas.style.display === 'block') {
            // If image is on canvas but no predictions yet (e.g. just loaded and drawn),
            // user might expect sensitivity to apply on next "Process" click.
            // This is implicitly handled as detectObjects will use the current modelConfidenceThreshold.
            console.log("Sensitivity will be applied on the next AI processing run.");
        }
        // The actual `model.detect` will need to be modified or its results filtered.
        // For now, we'll store the threshold and apply it during the `drawBoundingBoxes` or after `model.detect`.
    });

    const contrastSlider = document.getElementById('contrastSlider');
    contrastSlider.addEventListener('input', (event) => {
        console.log('Contrast changed to:', event.target.value);
        // TODO: Apply contrast to the image (visual only or affects processing)
        // For visual only:
        if (displayedImage.src && !displayedImage.src.endsWith('#')) {
            displayedImage.style.filter = `contrast(${event.target.value}%)`;
        }
        if (imageCanvas.style.display === 'block') {
            imageCanvas.style.filter = `contrast(${event.target.value}%)`;
        }
    });

    const process3DBtn = document.getElementById('process3DBtn');
    process3DBtn.addEventListener('click', () => {
        console.log('3D Image Processing button clicked');
        alert('پردازش سه بعدی تصویر (پیاده سازی نشده).');
    });

    const setLabelBtn = document.getElementById('setLabelBtn');
    let customLabels = {}; // className: 'Custom Label'

    setLabelBtn.addEventListener('click', () => {
        console.log('Set Label button clicked');
        const objectClass = prompt("نام کلاس شیئی که می‌خواهید برچسبش را تغییر دهید وارد کنید (مثلاً 'person', 'car', 'dog'):\nبرای مشاهده لیست کلاس‌های موجود، به کنسول مرورگر نگاه کنید بعد از یک پردازش تصویر.");
        if (!objectClass) return;

        const newLabel = prompt(`برچسب جدید برای "${objectClass}" وارد کنید:`);
        if (newLabel === null) return; // User cancelled

        if (newLabel === "") {
            delete customLabels[objectClass.toLowerCase().trim()];
            alert(`برچسب سفارشی برای "${objectClass}" حذف شد.`);
        } else {
            customLabels[objectClass.toLowerCase().trim()] = newLabel.trim();
            alert(`برچسب برای "${objectClass}" به "${newLabel}" تغییر یافت. این تغییر در پردازش بعدی تصویر اعمال خواهد شد.`);
        }
        console.log("Custom labels:", customLabels);

        // If predictions exist, redraw them with new labels
        if (lastPredictions.length > 0 && imageCanvas.style.display === 'block') {
            ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
            ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
            drawBoundingBoxes(lastPredictions);
        }
    });

    // Modify drawBoundingBoxes to use custom labels
    // (Need to replace the existing drawBoundingBoxes function or modify it.
    // For this tool, it's easier to show the change in the relevant part of drawBoundingBoxes)
    // In drawBoundingBoxes, find: const text = `${prediction.class} (${Math.round(prediction.score * 100)}%)`;
    // And replace with:
    // const className = prediction.class.toLowerCase();
    // const_displayName = customLabels[className] || prediction.class;
    // const text = `${displayName} (${Math.round(prediction.score * 100)}%)`;
    // This change is incorporated into the next application of replace_with_git_merge_diff for drawBoundingBoxes.


    const saveImageBtn = document.getElementById('saveImageBtn');
    saveImageBtn.addEventListener('click', () => {
        console.log('Save Processed Image button clicked');
        if (imageCanvas.style.display === 'block') {
            const imageURL = imageCanvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = imageURL;
            a.download = 'processed_image.png';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            alert('تصویر پردازش شده ذخیره شد.');
        } else {
            alert('ابتدا تصویر را پردازش کنید تا بتوانید آن را ذخیره نمایید.');
        }
    });

    const hoverDisplayRadio = document.getElementById('hoverDisplayRadio');
    let isHoverDisplayMode = false;
    let currentlyHoveredPrediction = null;

    hoverDisplayRadio.addEventListener('change', (event) => {
        isHoverDisplayMode = event.target.checked;
        console.log('Display on Hover mode:', isHoverDisplayMode);
        if (!isHoverDisplayMode) {
            currentlyHoveredPrediction = null; // Clear any active hover
            // Redraw to remove any hover effects if needed (if they are persistent)
            if (lastPredictions.length > 0 && imageCanvas.style.display === 'block') {
                 ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
                 ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
                 drawBoundingBoxes(lastPredictions);
            }
        } else {
            alert('نمایش با هاور فعال شد. اطلاعات شیء زیر نشانگر ماوس نمایش داده خواهد شد (در صورت وجود شیء).');
        }
    });

    imageCanvas.addEventListener('mousemove', (event) => {
        if (!isHoverDisplayMode || !model || lastPredictions.length === 0 || imageCanvas.style.display === 'none') {
            if (currentlyHoveredPrediction) { // Clear if mouse moves out of a hovered box while mode is still on but no longer valid
                currentlyHoveredPrediction = null;
                ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
                ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
                drawBoundingBoxes(lastPredictions);
            }
            return;
        }

        const rect = imageCanvas.getBoundingClientRect();
        const scaleX = imageCanvas.width / rect.width;
        const scaleY = imageCanvas.height / rect.height;
        const x = (event.clientX - rect.left) * scaleX;
        const y = (event.clientY - rect.top) * scaleY;

        let foundPrediction = null;
        for (const prediction of lastPredictions) {
            const [pX, pY, pWidth, pHeight] = prediction.bbox;
            if (x >= pX && x <= pX + pWidth && y >= pY && y <= pY + pHeight) {
                foundPrediction = prediction;
                break;
            }
        }

        if (foundPrediction) {
            if (currentlyHoveredPrediction !== foundPrediction) { // New prediction hovered
                currentlyHoveredPrediction = foundPrediction;
                // Redraw all boxes, then highlight the hovered one
                ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
                ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
                drawBoundingBoxes(lastPredictions); // Draws all standard boxes

                // Highlight the hovered prediction's box
                ctx.beginPath();
                ctx.rect(...foundPrediction.bbox);
                ctx.lineWidth = 4; // Thicker line for hover
                ctx.strokeStyle = 'yellow'; // Highlight color
                ctx.stroke();

                // Optionally, display more detailed info for the hovered item
                // This could be in a separate div or drawn on canvas. For simplicity, just highlighting box.
                 const className = foundPrediction.class.toLowerCase();
                 const displayName = customLabels[className] || foundPrediction.class;
                 const scoreText = `(${(foundPrediction.score * 100).toFixed(0)}%)`;
                 let infoText = `${displayName} ${scoreText}`;
                 if (pixelsPerMillimeter) {
                    const realWidth = (foundPrediction.bbox[2] / pixelsPerMillimeter).toFixed(1);
                    const realHeight = (foundPrediction.bbox[3] / pixelsPerMillimeter).toFixed(1);
                    infoText += ` | ${realWidth}mm x ${realHeight}mm`;
                 }
                 // Draw this info text near the cursor or in a fixed position
                 ctx.fillStyle = 'rgba(0,0,0,0.7)';
                 ctx.fillRect(x + 10, y + 10, ctx.measureText(infoText).width + 10, 25);
                 ctx.fillStyle = 'white';
                 ctx.font = '14px Arial';
                 ctx.fillText(infoText, x + 15, y + 25);

            }
        } else if (currentlyHoveredPrediction) { // Mouse moved out of any prediction box
            currentlyHoveredPrediction = null;
            // Redraw to remove highlight
            ctx.clearRect(0,0, imageCanvas.width, imageCanvas.height);
            ctx.drawImage(displayedImage, 0, 0, imageCanvas.width, imageCanvas.height);
            drawBoundingBoxes(lastPredictions);
        }
    });


    const restartBtn = document.getElementById('restartBtn');
    restartBtn.addEventListener('click', () => {
        console.log('Restart button clicked');
        displayedImage.src = '#';
        displayedImage.style.display = 'none';
        displayedImage.style.filter = 'none'; // Reset contrast
        ctx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
        imageCanvas.style.display = 'none';
        imageCanvas.style.filter = 'none'; // Reset contrast

        // Clear results (assuming these are the IDs of result containers)
        const resultsContainers = ['relativeFrequencyResults', 'countResults', 'qualityDetectionResults'];
        resultsContainers.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.innerHTML = '';
        });

        // Reset sliders to default values
        if(sensitivitySlider) {
            sensitivitySlider.value = 50; // Default sensitivity
            modelConfidenceThreshold = 0.5; // Reset to default
        }
        if(contrastSlider) contrastSlider.value = 100;


        // Reset custom labels
        customLabels = {};

        // Reset file input to ensure 'change' event fires even if same file is selected
        fileInput.value = '';

        // Clear session analysis data on restart
        sessionAnalysisData = [];
        console.log('Session analysis data cleared on restart.');

        // Reset scale settings on restart
        isSettingScaleMode = false;
        scalePoints = [];
        pixelsPerMillimeter = null;
        scaleLengthMm = null;
        if(setScaleBtn) {
            setScaleBtn.textContent = 'تنظیم مقیاس اندازه';
            setScaleBtn.style.backgroundColor = '#007bff';
        }
        if(imageCanvas) imageCanvas.style.cursor = 'default';
        console.log('Scale settings cleared on restart.');


        alert('برنامه مجددا راه اندازی شد. تصویر و نتایج پاک شدند.');
    });
});
