import { getTranslationMetadata } from "@/src/seo/translationMetadata";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { TranslationPage } from "@/components/TranslationPage";
import { selectedWriting } from "@/src/data/siteContent";
import articleMarkdown from "@/translations/body-theory-toolbox.en.md?raw";

const article = selectedWriting.find(
  (item) => item.id === "body-theory-toolbox",
)!;

export const metadata = getTranslationMetadata(article);

export default function BodyTheoryToolboxTranslationPage() {
  return (
    <TranslationPage item={article}>
      <ArticleMarkdown source={articleMarkdown} />
    </TranslationPage>
  );
}
