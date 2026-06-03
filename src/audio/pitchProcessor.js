class PitchProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buffer = new Float32Array(2048);
    this.bufferIndex = 0;
  }

  process(inputs, outputs, parameters) {
    const input = inputs[0];
    if (input.length > 0) {
      const channelData = input[0];
      
      for (let i = 0; i < channelData.length; i++) {
        this.buffer[this.bufferIndex++] = channelData[i];
        
        if (this.bufferIndex >= this.buffer.length) {
          this.analyzePitch(this.buffer);
          this.bufferIndex = 0;
        }
      }
    }
    return true;
  }

  analyzePitch(buffer) {
    let rms = 0;
    for (let i = 0; i < buffer.length; i++) {
      rms += buffer[i] * buffer[i];
    }
    rms = Math.sqrt(rms / buffer.length);
    
    if (rms < 0.01) {
      this.port.postMessage({ pitch: 0, volume: rms });
      return;
    }

    let bestOffset = -1;
    let bestCorrelation = 0;
    let foundGoodCorrelation = false;
    const correlations = new Array(buffer.length).fill(0);

    for (let offset = 0; offset < buffer.length; offset++) {
      let correlation = 0;
      for (let i = 0; i < buffer.length - offset; i++) {
        correlation += buffer[i] * buffer[i + offset];
      }
      correlations[offset] = correlation;

      if (offset > 0) {
        if (correlations[offset] > correlations[offset - 1]) {
          foundGoodCorrelation = true;
        } else if (foundGoodCorrelation) {
          if (correlation > bestCorrelation) {
            bestCorrelation = correlation;
            bestOffset = offset;
          }
        }
      }
    }

    let refinedOffset = bestOffset;
    if (bestOffset > 0 && bestOffset < buffer.length - 1) {
      const yPrev = correlations[bestOffset - 1];
      const yCurr = correlations[bestOffset];
      const yNext = correlations[bestOffset + 1];
      const denom = yPrev - 2 * yCurr + yNext;
      if (denom !== 0) {
        refinedOffset = bestOffset + 0.5 * (yPrev - yNext) / denom;
      }
    }

    if (bestCorrelation > 0.01 && refinedOffset > 0) {
      const pitch = sampleRate / refinedOffset;
      this.port.postMessage({ pitch: pitch, volume: rms });
    } else {
      this.port.postMessage({ pitch: 0, volume: rms });
    }
  }
}

registerProcessor('pitch-processor', PitchProcessor);