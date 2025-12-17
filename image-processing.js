// image-processing.js

let worker = new Worker('worker.js');
worker.postMessage({ type: 'init' });

worker.onmessage = (e) => {
    const { type, data } = e.data;
    if (type === 'ready') {
        console.log("Worker is ready.");
    } else if (type === 'result') {
        const { processedBubbles, bubbleCount, largeBubbles, mediumBubbles, smallBubbles } = data;

        // Update global state
        window.processedBubbles = processedBubbles;

        // Update UI
        redrawCanvas();
        uploadedImage.style.display = 'none';
        processedCanvas.style.display = 'block';
        updateAndStoreResults(bubbleCount, largeBubbles, mediumBubbles, smallBubbles);

        // Restore the process button
        processImageBtn.disabled = false;
        processImageBtn.innerHTML = '<i class="fa-solid fa-microchip"></i> پردازش هوش مصنوعی';
    }
};

function onOpenCvReady() {
    cvIsReady = true;
    // Enable buttons that depend on OpenCV
    const buttonsToEnable = [processImageBtn, relativeFrequencyBtn, bubbleCountBtn, qualityAssesmentBtn, document.getElementById('export-dropdown-btn'), histogramBtn, porosityBtn, psdBtn, concentrationBtn, concentration3dBtn];
    buttonsToEnable.forEach(btn => {
        if (btn) btn.disabled = false;
    });
}

function onOpenCvError() {
    console.error("Failed to load OpenCV.js. Image processing will not be available.");
    cvIsReady = false;
    alert("خطا در بارگذاری ماژول پردازش تصویر. لطفاً اتصال اینترنت خود را بررسی کرده و صفحه را مجدداً بارگذاری نمایید. عملکردهای پردازش تصویر غیرفعال خواهند بود.");
}

async function loadModel() {
    if (!modelJsonFile || !modelWeightsFiles) {
        modelStatus.textContent = "لطفا فایل‌های مدل و وزنه‌ها را انتخاب کنید.";
        modelStatus.style.color = 'red';
        return;
    }

    try {
        modelStatus.textContent = "در حال بارگذاری مدل...";
        modelStatus.style.color = 'orange';

        model = await tf.loadLayersModel(tf.io.browserFiles([modelJsonFile, ...modelWeightsFiles]));

        const warmupResult = tf.tidy(() => {
            const smalImg = tf.zeros([1, 128, 128, 3]);
            return model.predict(smalImg);
        });
        tf.dispose(warmupResult);

        modelStatus.textContent = "مدل با موفقیت بارگذاری شد.";
        modelStatus.style.color = 'green';

    } catch (error) {
        console.error("Error loading the model:", error);
        modelStatus.textContent = "خطا در بارگذاری مدل.";
        modelStatus.style.color = 'red';
        alert(`خطا در بارگذاری مدل: ${error.message}`);
    }
}

async function processImage() {
    if (!uploadedImage || !uploadedImage.complete || typeof uploadedImage.naturalWidth === "undefined" || uploadedImage.naturalWidth === 0) {
        alert("تصویر به درستی بارگذاری نشده است.");
        return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = uploadedImage.naturalWidth;
    canvas.height = uploadedImage.naturalHeight;
    ctx.drawImage(uploadedImage, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

    const useAI = model ? true : false;

    const settings = {
        negative: document.getElementById('negative-image-checkbox').checked,
        contrast: document.getElementById('contrast-slider').value,
        sensitivity: document.getElementById('sensitivity-slider').value,
        adaptive: document.getElementById('adaptive-threshold-checkbox').checked,
    };

    worker.postMessage({ type: 'process', data: { imageData, useAI, settings } });
}
