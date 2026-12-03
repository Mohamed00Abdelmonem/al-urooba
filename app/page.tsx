import { getDictionary } from "@/i18n";
import { MotionProvider } from "@/components/animations/MotionPrimitives";
import { LocaleSync } from "@/components/layout/LocaleSync";
import { TripleMPageClient } from "@/components/TripleMPageClient";

export default function RootPage() {
  const dict = getDictionary("en");

  return (
    <MotionProvider>
      <LocaleSync locale="en" dir="ltr" />
      <div dir="ltr" lang="en" className="min-h-screen flex flex-col">
        <TripleMPageClient dict={dict} locale="en" />
      </div>
    </MotionProvider>
  );
}
