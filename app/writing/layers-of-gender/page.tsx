import { getTranslationMetadata } from "@/src/seo/translationMetadata";
import { ArticleMarkdown } from "@/components/ArticleMarkdown";
import { TranslationPage } from "@/components/TranslationPage";
import { selectedWriting } from "@/src/data/siteContent";
import articleMarkdown from "@/translations/layers-of-gender.en.md?raw";
import frameworkSvg from "@/translations/layers-of-gender-framework.en.svg?raw";

const article = selectedWriting[1];

export const metadata = getTranslationMetadata(article);

export default function LayersOfGenderTranslationPage() {
  return (
    <TranslationPage item={article}>
      <ArticleMarkdown
        source={articleMarkdown}
        figure={
          <figure
            className="article-figure"
            dangerouslySetInnerHTML={{ __html: frameworkSvg }}
          />
        }
      />
    </TranslationPage>
  );
}
