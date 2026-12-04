import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import Slider from '@react-native-community/slider';
import {
  AudioContext,
  AudioRecorder,
  AudioBufferSourceNode,
  FileFormat,
  FilePreset,
} from 'react-native-audio-api';
import { colors } from '../theme/colors';
import { VuMeter } from '../components/VuMeter';
import { MicButton } from '../components/MicButton';
import { TrackRow } from '../components/TrackRow';

interface Track {
  name: string;
  path: string;
  favorite: boolean;
}

const RECORDING_DURATION = 10;

export function SessionScreen() {
  const [isRecording, setIsRecording] = useState(false);
  const [level, setLevel] = useState(0);
  const [noiseGate, setNoiseGate] = useState(0.25);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [playingTrack, setPlayingTrack] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(RECORDING_DURATION);

  const contextRef = useRef<AudioContext | null>(null);
  const recorderRef = useRef<AudioRecorder | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const context = new AudioContext();
    const recorder = new AudioRecorder();

    contextRef.current = context;
    recorderRef.current = recorder;

    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
      recorder.clearOnAudioReady();
      recorderRef.current = null;
      context.close();
      contextRef.current = null;
      sourceRef.current = null;
    };
  }, []);

  const stopRecording = useCallback(() => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    countdownRef.current = null;

    const recorder = recorderRef.current;
    if (!recorder) return;

    recorder.clearOnAudioReady();

    recorder.stop().then((result) => {
      setIsRecording(false);
      setLevel(0);

      if (result.status === 'success') {
        const filePath = result.paths[0];
        if (filePath) {
          setTracks((prev) => [
            ...prev,
            { name: `TRACK ${prev.length}`, path: filePath, favorite: false },
          ]);
        }
      } else {
        Alert.alert('Recording Error', result.message);
      }
    });
  }, []);

  const startRecording = useCallback(async () => {
    if (isRecording) {
      stopRecording();
      return;
    }

    const recorder = recorderRef.current;
    const context = contextRef.current;
    if (!recorder || !context) return;

    setIsRecording(true);
    setCountdown(RECORDING_DURATION);

    try {
      recorder.enableFileOutput({
        format: FileFormat.M4A,
        preset: FilePreset.High,
        channelCount: 1,
      });
    } catch (e) {
      setIsRecording(false);
      Alert.alert('Recording Error', String(e));
      return;
    }

    recorder.onAudioReady(
      { sampleRate: 44100, bufferLength: 1024, channelCount: 1 },
      (event) => {
        const data = event.buffer.getChannelData(0);
        let sum = 0;
        for (let i = 0; i < data.length; i++) {
          sum += data[i] * data[i];
        }
        const rms = Math.sqrt(sum / data.length);
        setLevel(Math.min(1, rms * 4));
      }
    );

    const result = await recorder.start();

    if (result.status === 'error') {
      setIsRecording(false);
      setLevel(0);
      recorder.clearOnAudioReady();
      Alert.alert('Recording Error', result.message);
      return;
    }

    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        const next = Math.max(0, prev - 0.1);
        if (next <= 0) {
          stopRecording();
        }
        return next;
      });
    }, 100);
  }, [isRecording, stopRecording]);

  const stopPlayback = useCallback(() => {
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    setPlayingTrack(null);
  }, []);

  const playTrack = useCallback(
    async (index: number) => {
      if (playingTrack === index) {
        stopPlayback();
        return;
      }

      stopPlayback();

      const context = contextRef.current;
      const track = tracks[index];
      if (!context || !track) return;

      setPlayingTrack(index);

      try {
        const buffer = await context.decodeAudioData(track.path);
        if (!buffer) {
          setPlayingTrack(null);
          return;
        }

        const source = new AudioBufferSourceNode(context);
        source.buffer = buffer;
        source.connect(context.destination);
        source.onended = () => {
          setPlayingTrack(null);
          sourceRef.current = null;
        };
        source.start();
        sourceRef.current = source;
      } catch (e) {
        setPlayingTrack(null);
      }
    },
    [tracks, playingTrack, stopPlayback]
  );

  const toggleFavorite = useCallback((index: number) => {
    setTracks((prev) =>
      prev.map((track, i) =>
        i === index ? { ...track, favorite: !track.favorite } : track
      )
    );
  }, []);

  const vuLevel = level > noiseGate ? level : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.noiseLabel}>NOISE LEVEL</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={1}
        value={noiseGate}
        onValueChange={setNoiseGate}
        minimumTrackTintColor={colors.orange}
        maximumTrackTintColor={colors.grayMedium}
        thumbTintColor={colors.orange}
      />

      <View style={styles.middleSection}>
        <VuMeter level={vuLevel} />
        <View style={styles.micSection}>
          <MicButton onPress={startRecording} isRecording={isRecording} />
          {isRecording && (
            <Text style={styles.timerText}>{countdown.toFixed(1)}s</Text>
          )}
        </View>
      </View>

      <ScrollView style={styles.tracksList}>
        {tracks.map((track, index) => (
          <TrackRow
            key={index}
            name={track.name}
            isPlaying={playingTrack === index}
            isFavorite={track.favorite}
            onPlay={() => playTrack(index)}
            onFavorite={() => toggleFavorite(index)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  noiseLabel: {
    color: colors.whiteTransparent,
    fontSize: 11,
    letterSpacing: 1,
    marginBottom: 4,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  middleSection: {
    flexDirection: 'row',
    marginTop: 16,
    alignItems: 'center',
  },
  micSection: {
    flex: 1,
    alignItems: 'center',
  },
  timerText: {
    color: colors.orange,
    fontSize: 14,
    marginTop: 8,
  },
  tracksList: {
    marginTop: 16,
  },
});
