//TÄMÄ EI OLE TOIMIVA, KOSKA PREVIEW EI TOIMI MINKÄÄN KAPPALEEN KANSSA, JOTEN PLAY-NÄPPÄIN EI NÄY MISSÄÄN.

import { Audio } from "expo-av";

let sound: Audio.Sound | null = null;
let isPlaying = false;

export async function playPreview(url: string) {
  if (sound) {
    await sound.unloadAsync();
  }

  const { sound: newSound } = await Audio.Sound.createAsync(
    { uri: url },
    { shouldPlay: true },
  );

  sound = newSound;
  isPlaying = true;
}
export async function pausePreview() {
  if (sound && isPlaying) {
    await sound.pauseAsync();
    isPlaying = false;
  }
}

export async function resumePreview() {
  if (sound && !isPlaying) {
    await sound.playAsync();
    isPlaying = true;
  }
}

export function getIsPlaying() {
  return isPlaying;
}
export async function stopPlayback() {
  if (sound) {
    await sound.stopAsync();
  }
}
