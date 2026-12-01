import { GameApp } from './components/GameApp';
import { LanguageProvider } from './i18n';

export default function App() {
  return (
    <LanguageProvider>
      <GameApp />
    </LanguageProvider>
  );
}
