import {
  AudioPauseIcon,
  AudioPlayIcon,
  CancelIcon,
  DownloadIcon,
  FavouriteIcon,
  SeekBackIcon,
  SeekForwardIcon,
} from "@/components/icons";
import StyledTextHel from "@/components/texts/StyledTextHel";
import Slider from "@react-native-community/slider";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { useFocusEffect, useRouter } from "expo-router";
import { setStatusBarStyle } from "expo-status-bar";
import { useCallback, useState } from "react";
import {
  ImageBackground,
  Pressable,
  TouchableOpacity,
  View,
} from "react-native";

function fmt(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

const PlayMusic = () => {
  const [like, setLike] = useState(false);
  const router = useRouter();
  const player = useAudioPlayer(require("@/assets/audio.mp3"));
  const status = useAudioPlayerStatus(player);
  const { currentTime = 0, duration = 0, playing = false } = status;


   useFocusEffect(
      useCallback(() => {
        setStatusBarStyle("light");
  
        return () => {
          setStatusBarStyle("dark");
        };
      }, []),
    );

  const handlePlay = () => {
    if (playing) {
      player.pause();
    } else {
      player.play();
    }
  };

  const handleSeekBack = () => {
    player.seekTo(Math.max(0, currentTime - 15));
  };

  const handleSeekForward = () => {
    player.seekTo(Math.min(duration, currentTime + 15));
  };

  return (
    <ImageBackground
      source={require("@/assets/images/dark-music.png")}
      style={{
        flex: 1,
        backgroundColor: "#03174C",
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 166,
      }}
    >
      {/* top-icons */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Pressable
          style={{ backgroundColor: "#fff", borderRadius: "100%" }}
          onPress={() => router.back()}
        >
          <CancelIcon />
        </Pressable>
        <View style={{ flexDirection: "row", gap: 15, alignItems: "center" }}>
          <TouchableOpacity onPress={() => setLike((prev) => !prev)}>
            <FavouriteIcon
              color={like ? "#FF84A2" : "none"}
              bgColor="#03174C"
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <DownloadIcon bgColor="#03174C" />
          </TouchableOpacity>
        </View>
      </View>

      {/* song-details */}
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        {/* song-name */}
        <View style={{ marginBottom: 70 }}>
          <StyledTextHel
            style={{ fontSize: 34, textAlign: "center", color: "#E6E7F2" }}
          >
            Night Island
          </StyledTextHel>

          <StyledTextHel
            style={{
              textAlign: "center",
              color: "#98A1BD",
              letterSpacing: 0.7,
              fontFamily: "HelveticaNeue-Light",
            }}
          >
            SLEEP MUSIC
          </StyledTextHel>
        </View>

        {/* song-controls */}
        <View
          style={{
            flexDirection: "row",
            gap: 50,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 58,
          }}
        >
          {/* seek-backward */}
          <Pressable onPress={handleSeekBack}>
            <SeekBackIcon color="#E6E7F2" />
          </Pressable>
          {/* play-pause */}

          <Pressable onPress={handlePlay}>
            {playing ? (
              <AudioPauseIcon bgColor="#E6E7F2" color="#3F414E" />
            ) : (
              <AudioPlayIcon bgColor="#E6E7F2" color="#3F414E" />
            )}
          </Pressable>
          {/* seek-forward */}
          <Pressable onPress={handleSeekForward}>
            <SeekForwardIcon color="#E6E7F2" />
          </Pressable>
        </View>

        {/* slider */}
        <Slider
          style={{ width: "100%" }}
          minimumValue={0}
          maximumValue={duration}
          value={currentTime}
          minimumTrackTintColor="#E6E7F2"
          maximumTrackTintColor="#47557E"
          thumbTintColor="#8E97FD"
          onSlidingComplete={(val) => player.seekTo(val)}
        />

        {/* Time */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 20,
          }}
        >
          <StyledTextHel
            style={{
              fontFamily: "HelveticaNeue-Light",
              color: "#E6E7F2",
            }}
          >
            {fmt(currentTime)}
          </StyledTextHel>
          <StyledTextHel
            style={{
              fontFamily: "HelveticaNeue-Light",
              color: "#E6E7F2",
            }}
          >
            {fmt(duration)}
          </StyledTextHel>
        </View>
      </View>
    </ImageBackground>
  );
};

export default PlayMusic;
