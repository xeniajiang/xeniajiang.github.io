import { getTranslationMetadata } from "@/src/seo/translationMetadata";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { TranslationPage } from "@/components/TranslationPage";
import { selectedWriting } from "@/src/data/siteContent";
import articleMarkdown from "@/translations/tefu-temple.en.md?raw";

const article = selectedWriting.find(
  (item) => item.id === "tefu-temple",
)!;

export const metadata = getTranslationMetadata(article);

export default function TefuTempleTranslationPage() {
  return (
    <TranslationPage item={article}>
      <ArticleMarkdown source={articleMarkdown} />
    </TranslationPage>
  );
}
