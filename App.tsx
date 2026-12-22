import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useAudioPlayer } from 'expo-audio';
import {
  IrishGrover_400Regular,
  useFonts,
} from '@expo-google-fonts/irish-grover';
import { RoomScreen } from './src/screens/RoomScreen';
import { MatchingScreen } from './src/screens/MatchingScreen';
import { CrochetScreen } from './src/screens/CrochetScreen';
import { Sudoku } from './src/screens/Sudoku';
import { Arcade } from './src/screens/Arcade';
import { AppState } from 'react-native';
import { isNight, type Item } from './src/config/roomLayout';
const nightNow = () => isNight(new Date().getHours());
export default function App() {
  const [night, setNight] = useState(nightNow);
  useEffect(() => {
    const refresh = () => setNight(nightNow());
    const timer = setInterval(refresh, 30000);
    const sub = AppState.addEventListener('change', refresh);
    return () => {
      clearInterval(timer);
      sub.remove();
    };
  }, []);

  const [game, open] = useState<Item | null>(null);
  const [music, toggle] = useState(true);
  const [volume, setVolume] = useState(4);
  const [loaded] = useFonts({ IrishGrover_400Regular });
  const player = useAudioPlayer(require('./assets/audio/room.mp3'));
  useEffect(() => {
    player.volume = volume / 10;
  }, [player, volume]);
  useEffect(() => {
    player.loop = true;
    if (music) player.play();
    else player.pause();
  }, [music, player]);
  const back = () => open(null);
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <RoomScreen
        night={night}
        hidden={!!game}
        open={open}
        loaded={loaded}
        music={music}
        toggle={toggle}
        volume={volume}
        setVolume={setVolume}
      />
      {game === 'matching' && <MatchingScreen onBack={back} />}
      {game === 'crochet' && <CrochetScreen onBack={back} />}
      {game === 'sudoku' && <Sudoku onBack={back} />}
      {(game === 'brick' || game === 'console') && (
        <Arcade night={night} mode={game} onBack={back} />
      )}
    </SafeAreaProvider>
  );
}
