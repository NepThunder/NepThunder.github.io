"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ggFamilies } from "../data";

export function useGGStreamState({ showToast }: { showToast: (message: string) => void }) {
  const [ggMode, setGgMode] = useState<"Live stream" | "Recording">("Live stream");
  const [ggLive, setGgLive] = useState(false);
  const [ggRecording, setGgRecording] = useState(false);
  const [ggSettings, setGgSettings] = useState(false);
  const [ggTheme, setGgTheme] = useState<"Dark" | "Light">("Dark");
  const [ggFamily, setGgFamily] = useState(0);
  const [quality, setQuality] = useState<"720p60" | "1080p30">("1080p30");
  const [orientation, setOrientation] = useState<"Horizontal" | "Vertical">("Horizontal");
  const [source, setSource] = useState<"Game (screen)" | "Camera">("Game (screen)");
  const [sound, setSound] = useState<"Internal + Mic" | "Internal only" | "Mic only">("Internal only");
  const [bitrate, setBitrate] = useState(12000);
  const [liveSeconds, setLiveSeconds] = useState(0);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [resolution, setResolution] = useState<"720p" | "1080p" | "1440p" | "Native">("1440p");
  const [recordOrientation, setRecordOrientation] = useState<"Auto" | "Portrait" | "Landscape">("Auto");
  const [fps, setFps] = useState<"60 fps" | "30 fps">("60 fps");
  const [recordBitrate, setRecordBitrate] = useState(16);
  const [chatOpacity, setChatOpacity] = useState(100);
  const [diagnostics, setDiagnostics] = useState<"On" | "Off">("On");
  const [connectMethod, setConnectMethod] = useState<"youtube" | "rtmp">("youtube");
  const [selectedStream, setSelectedStream] = useState<string | null>(null);
  const [livestreamScreen, setLivestreamScreen] = useState<"scheduled" | "create" | "change" | null>(null);
  const [liveChat, setLiveChat] = useState<"On" | "Off">("Off");
  const [chatExpanded, setChatExpanded] = useState(false);
  const [chatVisible, setChatVisible] = useState(true);
  const [chatPos, setChatPos] = useState({ x: 0, y: 0 });
  const chatDrag = useRef<{ startX: number; startY: number; baseX: number; baseY: number; moved: boolean } | null>(null);
  const [codec, setCodec] = useState<"H.264" | "H.265">("H.265");
  const [recordSound, setRecordSound] = useState<"Internal + Mic" | "Internal only" | "Mic only">("Internal only");
  const [streamTitle, setStreamTitle] = useState("");
  const [privacy, setPrivacy] = useState<"Public" | "Unlisted" | "Private">("Public");

  useEffect(() => {
    if (!ggLive && !ggRecording) return;
    const timer = setInterval(() => {
      if (ggLive) setLiveSeconds((value) => value + 1);
      if (ggRecording) setRecordSeconds((value) => value + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [ggLive, ggRecording]);

  const liveStats = useMemo(() => {
    const frameRate = quality === "720p60" ? 60 : 30;
    const sentMb = (bitrate * liveSeconds) / 8000;
    return {
      sent: sentMb < 1 ? `${Math.max(213.3, sentMb * 1024).toFixed(1)} KB` : `${sentMb.toFixed(1)} MB`,
      videoFrames: Math.max(61, liveSeconds * frameRate),
      audioFrames: Math.max(82, liveSeconds * 43),
    };
  }, [bitrate, liveSeconds, quality]);

  const switchGgMode = (mode: "Live stream" | "Recording") => {
    if (ggLive && mode === "Recording") {
      showToast("Stop the prototype stream first");
      return;
    }
    if (ggRecording && mode === "Live stream") {
      showToast("Stop the prototype recording first");
      return;
    }
    setGgMode(mode);
  };

  const bitrateError = quality === "720p60"
    ? bitrate < 4000 ? "720p60 needs at least 4 Mbps" : bitrate > 10000 ? "720p60 max is 10 Mbps" : null
    : bitrate < 6000 ? "1080p30 needs at least 6 Mbps" : bitrate > 14000 ? "1080p30 max is 14 Mbps" : null;
  const bitrateHint = quality === "1080p30" && bitrate < 6000
    ? "1080p needs at least 6 Mbps. YouTube recommends 14 Mbps."
    : bitrate < 4000 ? "Below 4 Mbps, fast motion may look blocky." : null;
  const ggPalette = ggFamilies[ggFamily][ggTheme];
  const ggVars = {
    "--gg-bg": ggPalette.bg,
    "--gg-card": ggPalette.card,
    "--gg-card2": ggPalette.field,
    "--gg-text": ggPalette.text,
    "--gg-muted": ggPalette.muted,
    "--gg-accent": ggPalette.accent,
    "--gg-accent-text": ggPalette.accentText,
    "--gg-accent-dark": ggPalette.accentDark,
    "--gg-on-accent": ggPalette.onAccent,
    "--gg-live": "#FF3B30",
    "--gg-live-dark": "#D92D20",
  };

  return {
    ggMode, setGgMode, ggLive, setGgLive, ggRecording, setGgRecording, ggSettings, setGgSettings,
    ggTheme, setGgTheme, ggFamily, setGgFamily, quality, setQuality, orientation, setOrientation,
    source, setSource, sound, setSound, bitrate, setBitrate, liveSeconds, setLiveSeconds,
    recordSeconds, setRecordSeconds, resolution, setResolution, recordOrientation, setRecordOrientation,
    fps, setFps, recordBitrate, setRecordBitrate, chatOpacity, setChatOpacity, diagnostics, setDiagnostics,
    connectMethod, setConnectMethod, selectedStream, setSelectedStream, livestreamScreen, setLivestreamScreen,
    liveChat, setLiveChat, chatExpanded, setChatExpanded, chatVisible, setChatVisible, chatPos, setChatPos,
    chatDrag, codec, setCodec, recordSound, setRecordSound, streamTitle, setStreamTitle, privacy, setPrivacy,
    liveStats, switchGgMode, bitrateError, bitrateHint, ggPalette, ggVars,
  };
}

export type GGStreamState = ReturnType<typeof useGGStreamState>;
