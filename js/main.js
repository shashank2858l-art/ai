// main.js - application entrypoint
console.log('hackaloics: main.js loaded');

// Example: simple voice animation toggle (connects to assets/voice.gif)
function showVoiceIndicator(show) {
  let img = document.getElementById('voice-gif');
  if (!img) {
    img = document.createElement('img');
    img.id = 'voice-gif';
    img.src = 'assets/voice.gif';
    img.alt = 'voice';
    img.style.width = '80px';
    document.body.appendChild(img);
  }
  img.style.display = show ? 'block' : 'none';
}

// export for debugging if modules used
window.hackaloics = { showVoiceIndicator };
