    // src/types/html-docx-js.d.ts
declare module "html-docx-js/dist/html-docx" {
  const HtmlDocx: {
    asBlob: (html: string, options?: unknown) => Blob;
    asArrayBuffer?: (html: string, options?: unknown) => ArrayBuffer;
  };
  export default HtmlDocx;
}
