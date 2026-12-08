import { useCallback, useEffect, useRef, useState } from "react";

export function useShoreline() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const nodesRef = useRef(null);

  const stop = useCallback(() => {
    const nodes = nodesRef.current;
    if (!nodes) return false;

    nodesRef.current = null;
    const now = nodes.context.currentTime;
    nodes.gain.gain.cancelScheduledValues(now);
    nodes.gain.gain.setTargetAtTime(0.0001, now, 0.2);
    nodes.source.stop(now + 0.8);
    nodes.modulator.stop(now + 0.8);
    window.setTimeout(() => { void nodes.context.close(); }, 900);
    setPlaying(false);
    return false;
  }, []);

  const toggle = useCallback(async () => {
    setError("");
    if (nodesRef.current) return stop();

    if (typeof window.AudioContext !== "function") {
      setError("Shoreline ambience is not supported in this browser.");
      return false;
    }

    let context;
    let source;
    let modulator;
    let sourceStarted = false;
    let modulatorStarted = false;

    try {
      context = new window.AudioContext();
      const buffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

      source = context.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;
      filter.Q.value = 0.7;

      const gain = context.createGain();
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.055, context.currentTime + 1.2);

      modulator = context.createOscillator();
      modulator.frequency.value = 0.09;
      const depth = context.createGain();
      depth.gain.value = 170;

      modulator.connect(depth);
      depth.connect(filter.frequency);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);

      await context.resume();
      source.start();
      sourceStarted = true;
      modulator.start();
      modulatorStarted = true;
      nodesRef.current = { context, source, modulator, gain };
      setPlaying(true);
      return true;
    } catch (audioError) {
      if (sourceStarted) source.stop();
      if (modulatorStarted) modulator.stop();
      if (context && context.state !== "closed") await context.close();
      setError(audioError instanceof Error ? audioError.message : "Shoreline ambience could not start.");
      return false;
    }
  }, [stop]);

  const clearError = useCallback(() => setError(""), []);

  useEffect(() => () => {
    const nodes = nodesRef.current;
    if (!nodes) return;
    nodes.source.stop();
    nodes.modulator.stop();
    void nodes.context.close();
  }, []);

  return { playing, toggle, error, clearError };
}
