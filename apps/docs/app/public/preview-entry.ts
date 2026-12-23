// The name an example module's preview entry answers to, after the module's
// own URL, such as `…/badge-example.tsx#DocsExamplePreview`. The site's
// browser entry reads it to build that entry with `examplePreviewEntry()`
// from example-guard.tsx, which it loads only for a page that has a preview.
export const previewExport = 'DocsExamplePreview'

// The name of a module's entry for its right-to-left examples, whose readers
// pick their language. The browser entry builds it with
// `languagePreviewEntry()` from example-languages.tsx.
export const languagePreviewExport = 'DocsLanguagePreview'
