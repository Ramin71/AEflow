// worker.js

// These will be defined in the main thread and passed to the worker
var cv = null;
var tf = null;
var model = null;

// Since we cannot access the DOM from a worker, we will just pass the values
var negativeImageCheckbox = { checked: false };
var contrastSlider = { value: 100 };
var sensitivitySlider = { value: 50 };
var adaptiveThresholdCheckbox = { checked: false };


self.onmessage = async (e) => {
    const { type, data } = e.data;

    if (type === 'init') {
        importScripts('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js');
        importScripts('https://docs.opencv.org/4.x/opencv.js');
        self.postMessage({ type: 'ready' });
    } else if (type === 'process') {
        const { imageData, useAI, settings } = data;

        // Update settings from main thread
        negativeImageCheckbox.checked = settings.negative;
        contrastSlider.value = settings.contrast;
        sensitivitySlider.value = settings.sensitivity;
        adaptiveThresholdCheckbox.checked = settings.adaptive;


        if (useAI) {
            await processImageWithAI(imageData);
        } else {
            await processImageWithOpenCV(imageData);
        }
    }
};

async function processImageWithAI(imageData) {
    const { data, width, height } = imageData;
    const tfImg = tf.tensor3d(data, [height, width, 4]).slice([0, 0, 0], [height, width, 3]);

    const modelWidth = 640, modelHeight = 640;
    const resizedImg = tf.image.resizeBilinear(tfImg, [modelHeight, modelWidth]);
    const expandedImg = resizedImg.expandDims(0);
    const normalizedImg = expandedImg.toFloat().div(255.0);

    const predictions = await model.executeAsync(normalizedImg);
    tf.dispose([tfImg, resizedImg, expandedImg, normalizedImg]);

    const boxes = await predictions[0].data();
    const scores = await predictions[1].data();
    const numDetections = predictions.length > 3 ? (await predictions[3].data())[0] : scores.length;
    tf.dispose(predictions);

    let processedBubbles = [];
    let bubbleCount = 0, largeBubbles = 0, mediumBubbles = 0, smallBubbles = 0;
    const largeThreshold = 500, mediumThreshold = 150, confidenceThreshold = 0.5;

    for (let i = 0; i < numDetections; i++) {
        if (scores[i] > confidenceThreshold) {
            const [y1, x1, y2, x2] = [boxes[i*4]*height, boxes[i*4+1]*width, boxes[i*4+2]*height, boxes[i*4+3]*width];
            const area = (x2 - x1) * (y2 - y1);
            bubbleCount++;
            let category = 'کوچک', colorVec = [255, 165, 0, 255];
            if (area >= largeThreshold) { category = 'بزرگ'; colorVec = [255, 0, 0, 255]; largeBubbles++; }
            else if (area >= mediumThreshold) { category = 'متوسط'; colorVec = [0, 255, 0, 255]; mediumBubbles++; }
            else { smallBubbles++; }
            processedBubbles.push({ box: [x1, y1, x2, y2], area, category, colorVec, score: scores[i], source: 'ai' });
        }
    }

    self.postMessage({ type: 'result', data: { processedBubbles, bubbleCount, largeBubbles, mediumBubbles, smallBubbles } });
}

async function processImageWithOpenCV(imageData) {
    let src = cv.matFromImageData(imageData);

    if (negativeImageCheckbox.checked) {
        cv.cvtColor(src, src, cv.COLOR_RGBA2RGB);
        cv.bitwise_not(src, src);
        cv.cvtColor(src, src, cv.COLOR_RGB2RGBA);
    }

    const dst = new cv.Mat(), gray = new cv.Mat(), contours = new cv.MatVector(), hierarchy = new cv.Mat();
    let processedBubbles = [];

    try {
        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY, 0);

        if (adaptiveThresholdCheckbox.checked) {
            cv.adaptiveThreshold(gray, dst, 255, cv.ADAPTIVE_THRESH_GAUSSIAN_C, cv.THRESH_BINARY_INV, 11, 2);
        } else {
            let alpha = parseFloat(contrastSlider.value) / 100.0;
            gray.convertTo(gray, -1, alpha, 0);
            let thresholdValue = 128 - (parseInt(sensitivitySlider.value) - 50);
            cv.threshold(gray, dst, Math.max(0, Math.min(255, thresholdValue)), 255, cv.THRESH_BINARY_INV);
        }

        let M = cv.Mat.ones(3, 3, cv.CV_8U);
        cv.morphologyEx(dst, dst, cv.MORPH_OPEN, M);
        M.delete();

        cv.findContours(dst, contours, hierarchy, cv.RETR_CCOMP, cv.CHAIN_APPROX_SIMPLE);

        let bubbleCount = 0, largeBubbles = 0, mediumBubbles = 0, smallBubbles = 0;
        const minArea = 50, largeThreshold = 500, mediumThreshold = 150;

        for (let i = 0; i < contours.size(); ++i) {
            let contour = contours.get(i);
            let area = cv.contourArea(contour);
            if (area > minArea) {
                bubbleCount++;
                let category = 'کوچک', colorVec = [255, 165, 0, 255];
                if (area >= largeThreshold) { category = 'بزرگ'; colorVec = [255, 0, 0, 255]; largeBubbles++; }
                else if (area >= mediumThreshold) { category = 'متوسط'; colorVec = [0, 255, 0, 255]; mediumBubbles++; }
                else { smallBubbles++; }
                const rect = cv.boundingRect(contour);
                const box = [rect.x, rect.y, rect.x + rect.width, rect.y + rect.height];
                processedBubbles.push({ contour: contour.clone(), area, category, colorVec, source: 'opencv', box: box });
            }
        }

        self.postMessage({ type: 'result', data: { processedBubbles, bubbleCount, largeBubbles, mediumBubbles, smallBubbles } });

    } finally {
        src.delete(); dst.delete(); gray.delete(); hierarchy.delete();
    }
}
