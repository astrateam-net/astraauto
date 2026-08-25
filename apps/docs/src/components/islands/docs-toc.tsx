import type { TOCItemType } from 'fumadocs-core/toc';
import { RootProvider } from 'fumadocs-ui/provider/astro';
import type { ReactNode } from 'react';
import { TOC, TOCProvider } from '@/components/docs/toc';
import { TocPageActions } from '@/components/docs/toc-page-actions';
import { I18N } from '@/lib/i18n/ru';

export function DocsToc({
  toc,
  pathname,
  markdownUrl,
  githubUrl,
  title,
}: {
  toc: TOCItemType[];
  pathname: string;
  markdownUrl?: string;
  githubUrl?: string;
  title: string;
}): ReactNode {
  return (
    <RootProvider
      pathname={pathname}
      theme={{ enabled: false }}
      search={{ enabled: false }}
      i18n={I18N}
    >
      <TOCProvider toc={toc}>
        <TOC
          footer={<TocPageActions markdownUrl={markdownUrl} githubUrl={githubUrl} title={title} />}
        />
      </TOCProvider>
    </RootProvider>
  );
}
