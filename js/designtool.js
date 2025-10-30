// Select elements
const stickers = document.querySelectorAll('.sticker');
const canvas = document.getElementById('designCanvas');
const resetBtn = document.getElementById('resetBtn');
const saveBtn = document.getElementById('saveBtn');
const deleteBtn = document.getElementById('deleteBtn');

let selectedSticker = null;

// --------------------------
stickers.forEach(sticker => {
  sticker.addEventListener('dragstart', e => {
    e.dataTransfer.setData('src', e.target.src);
  });
});

canvas.addEventListener('dragover', e => e.preventDefault());

canvas.addEventListener('drop', e => {
  e.preventDefault();
  const src = e.dataTransfer.getData('src');
  const img = document.createElement('img');
  img.src = src;
  img.classList.add('dropped');
  img.style.left = `${e.offsetX - 35}px`;
  img.style.top = `${e.offsetY - 35}px`;
  canvas.appendChild(img);
});

// --------------------------
canvas.addEventListener('mousedown', e => {
  if (e.target.classList.contains('dropped')) {
    const sticker = e.target;
    const shiftX = e.clientX - sticker.getBoundingClientRect().left;
    const shiftY = e.clientY - sticker.getBoundingClientRect().top;

    if (selectedSticker) selectedSticker.style.outline = "none";
    selectedSticker = sticker;
    sticker.style.outline = "3px dashed #FF3D7F";

    function moveAt(pageX, pageY) {
      sticker.style.left = pageX - canvas.getBoundingClientRect().left - shiftX + 'px';
      sticker.style.top = pageY - canvas.getBoundingClientRect().top - shiftY + 'px';
    }

    function onMouseMove(event) {
      moveAt(event.pageX, event.pageY);
    }

    document.addEventListener('mousemove', onMouseMove);

    sticker.onmouseup = () => {
      document.removeEventListener('mousemove', onMouseMove);
      sticker.onmouseup = null;
    };
  }
});

// --------------------------
deleteBtn.addEventListener('click', () => {
  if (selectedSticker) {
    selectedSticker.remove();
    selectedSticker = null;
  } else {
    alert("Please select a sticker to delete.");
  }
});

// --------------------------
resetBtn.addEventListener('click', () => {
  canvas.querySelectorAll('.dropped').forEach(el => el.remove());
  selectedSticker = null;
});

// --------------------------
saveBtn.addEventListener('click', () => {
  html2canvas(canvas).then(canvasExport => {
    const link = document.createElement('a');
    link.download = 'my-truck-design.png';
    link.href = canvasExport.toDataURL();
    link.click();
  });
});