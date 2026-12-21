# @vaad/hooks

Shared client-side behavior for forms and uploads.

- `useMultiStepForm` tracks step navigation locally or accepts a controlled `value` and `onChange` for caller-owned state.
- `useAutoReset` calls `onReset` after the configured delay while active and cancels the timer on cleanup.
- `useFilePreviewUrls` creates and revokes object URLs for local files identified by stable IDs. Existing URL strings remain the caller's responsibility.
- `useMultipleFileUpload` tracks file progress, errors and cancellation. It exposes actions to add, retry, remove and replace files.

## Upload transport

Wrap upload consumers with `UploadProvider` from `@vaad/hooks/upload-provider`. Supply an `upload` function accepting a file, abort signal and progress callback and returning a URL promise. [createFileUploader](../api-client/README.md) supplies a compatible transport.

Most hooks are exported from `@vaad/hooks`. Import `useFilePreviewUrls` from `@vaad/hooks/use-file-preview-urls`.
