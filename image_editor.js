<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mini Image Editor</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
      padding: 1.5rem;
      background: #f2f2f2;
    }
    canvas {
      border: 2px solid #333;
      border-radius: 10px;
      max-width: 90%;
      background: white;
    }
    input[type="range"] {
      width: 200px;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      justify-content: center;
    }
  </style>
</head>
<body>
  <h2>🎨 Simple Image Editor (JavaScript)</h2>
  <input type="file" id="upload" accept="image/*" />
  <canvas id="canvas"></canvas>

  <div class="controls">
    <label>Brightness <input type="range" id="brightness" min="0" max="200" value="100"></label>
    <label>Contrast <input type="range" id="contrast" min="0" max="200" value="100"></label>
    <label>Grayscale <input type="range" id="grayscale" min="0" max="100" value="0"></label>
  </div>

  <button id="download">💾 Download Edited Image</button>

  <script>
    const upload = document.getElementById('upload');
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');

    let img = new Image();

    upload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      drawImage();
    };

    function drawImage() {
      ctx.filter = `
        brightness(${brightness.value}%)
        contrast(${contrast.value}%)
        grayscale(${grayscale.value}%)
      `;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }

    ['brightness', 'contrast', 'grayscale'].forEach(id => {
      document.getElementById(id).addEventListener('input', drawImage);
    });

    document.getElementById('download').addEventListener('click', () => {
      const link = document.createElement('a');
      link.download = 'edited-image.png';
      link.href = canvas.toDataURL();
      link.click();
    });
  </script>
</body>
</html>
