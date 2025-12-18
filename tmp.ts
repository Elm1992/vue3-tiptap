import { useEditor } from "@tiptap/vue-3";
import StarterKit, { type StarterKitOptions } from "@tiptap/starter-kit";
import type { AnyExtension, Extensions } from "@tiptap/core";

const starterKitOptions = {
  orderedList: false,
  bulletList: false,
  codeBlock: false,
  link: false,
  underline: false,
  blockquote: { HTMLAttributes: { class: "x-blockquote" } },
} as Partial<StarterKitOptions>;

const extensions: Extensions = [
  StarterKit.configure(starterKitOptions),
].map(item => item as AnyExtension);

useEditor({ extensions });
