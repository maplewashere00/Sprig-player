function writeAscii(view: DataView, offset: number, value: string) {
  for (let index = 0; index < value.length; index += 1) {
    view.setUint8(offset + index, value.charCodeAt(index));
  }
}

function createToneDataUri(frequency: number) {
  const sampleRate = 8_000;
  const sampleCount = 1_600;
  const bytes = new Uint8Array(44 + sampleCount);
  const view = new DataView(bytes.buffer);

  writeAscii(view, 0, "RIFF");
  view.setUint32(4, 36 + sampleCount, true);
  writeAscii(view, 8, "WAVEfmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  writeAscii(view, 36, "data");
  view.setUint32(40, sampleCount, true);

  for (let index = 0; index < sampleCount; index += 1) {
    const envelope = Math.min(1, index / 80, (sampleCount - index) / 120);
    const sample = 128 + 34 * envelope * Math.sin((2 * Math.PI * frequency * index) / sampleRate);
    bytes[44 + index] = Math.max(0, Math.min(255, Math.round(sample)));
  }

  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return `data:audio/wav;base64,${window.btoa(binary)}`;
}

export const meadowChime = createToneDataUri(523.25);
export const starlightPing = createToneDataUri(659.25);
