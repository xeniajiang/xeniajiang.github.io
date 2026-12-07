import { getTranslationMetadata } from "@/src/seo/translationMetadata";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { TranslationPage } from "@/components/TranslationPage";
import { selectedWriting } from "@/src/data/siteContent";
import articleMarkdown from "@/translations/nanniang-no-future.en.md?raw";

const article = selectedWriting.find(
  (item) => item.id === "nanniang-no-future",
)!;

export const metadata = getTranslationMetadata(article);

export default function NanniangNoFutureTranslationPage() {
  return (
    <TranslationPage item={article}>
      <ArticleMarkdown source={articleMarkdown} />
    </TranslationPage>
  );
}
