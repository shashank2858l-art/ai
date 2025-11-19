// voice.js - simple microphone demo (no external libs)
// This will request microphone permissions and print levels to console.
async function initMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    source.connect(analyser);
    analyser.fftSize = 256;
    const data = new Uint8Array(analyser.frequencyBinCount);

    function tick() {
      analyser.getByteFrequencyData(data);
      let sum = 0;
      for (let i=0;i<data.length;i++) sum += data[i];
      const avg = sum / data.length;
      console.log('mic level', avg);
      requestAnimationFrame(tick);
    }
    tick();
  } catch (err) {
    console.warn('Microphone unavailable', err);
  }
}

// Call initMic() from the app to enable demo.
export { initMic };
