const video = document.getElementById("camera");
const overlay = document.getElementById("overlay");
const moodText = document.getElementById("mood-text");
const ctx = overlay.getContext("2d");

async function startCamera() {
    const stream = await navigator.mediaDevices.getUserMedia({ video: {} });
    video.srcObject = stream;
}

async function loadModels() {
    await faceapi.nets.tinyFaceDetector.loadFromUri("https://cdn.jsdelivr.net/npm/face-api.js/weights");
    await faceapi.nets.faceExpressionNet.loadFromUri("https://cdn.jsdelivr.net/npm/face-api.js/weights");
}

video.addEventListener("playing", () => {
    overlay.width = video.width;
    overlay.height = video.height;

    setInterval(async () => {
        const detections = await faceapi
            .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions())
            .withFaceExpressions();

        ctx.clearRect(0, 0, overlay.width, overlay.height);

        if (detections) {
            const mood = Object.entries(detections.expressions)
                .sort((a, b) => b[1] - a[1])[0][0];

            moodText.textContent = mood.toUpperCase();
        }
    }, 150);
});

loadModels();
startCamera();
