import { LanguageProvider } from '@/context/LanguageContext';
import { TabsomPlatform } from '@/components/TabsomPlatform';

export default function HomePage() {
  return (
    <LanguageProvider>
      <TabsomPlatform />
    </LanguageProvider>
  );
}
