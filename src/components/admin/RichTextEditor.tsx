'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Quote,
  Link2,
  Image as ImageIcon,
  Heading2,
  Heading3,
  Pilcrow,
} from 'lucide-react';
import { AssetPickerModal } from './AssetPickerModal';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Converts legacy Markdown-style blog content (## headings, ### subheadings,
 * - bullets, 1. numbered lists, paragraphs) into clean HTML for the visual editor.
 * If the content already looks like HTML, returns it as-is.
 */
function toEditorHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '<p><br></p>';
  if (/^<(p|h2|h3|ul|ol|blockquote|div|img)\b/i.test(trimmed)) {
    return trimmed;
  }

  const blocks = trimmed
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      if (block.startsWith('### ')) {
        return `<h3>${escapeHtml(block.replace(/^###\s+/, ''))}</h3>`;
      }
      if (block.startsWith('## ')) {
        return `<h2>${escapeHtml(block.replace(/^##\s+/, ''))}</h2>`;
      }
      const lines = block.split('\n').map((l) => l.trim());
      if (lines.every((l) => /^-\s+/.test(l))) {
        const lis = lines
          .map((l) => `<li>${escapeHtml(l.replace(/^-\s+/, ''))}</li>`)
          .join('');
        return `<ul>${lis}</ul>`;
      }
      if (lines.every((l) => /^\d+\.\s+/.test(l))) {
        const lis = lines
          .map((l) => `<li>${escapeHtml(l.replace(/^\d+\.\s+/, ''))}</li>`)
          .join('');
        return `<ol>${lis}</ol>`;
      }
      return `<p>${escapeHtml(block).replace(/\n/g, '<br>')}</p>`;
    })
    .join('');
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  const [assetPickerOpen, setAssetPickerOpen] = useState(false);

  useEffect(() => {
    const el = editorRef.current;
    if (!el || initializedRef.current) return;
    initializedRef.current = true;
    el.innerHTML = toEditorHtml(value);
  }, [value]);

  function emitChange() {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }

  function exec(command: string, arg?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, arg);
    emitChange();
  }

  function handleAddLink() {
    const url = window.prompt('Enter link URL (https://... or /path):');
    if (!url) return;
    exec('createLink', url);
  }

  function handleInsertImage(url: string) {
    editorRef.current?.focus();
    document.execCommand(
      'insertHTML',
      false,
      `<p><img src="${url}" alt="Article visual" style="max-width:100%;border-radius:8px;margin:12px 0;" /></p>`
    );
    emitChange();
  }

  return (
    <div className="border border-[#E3E3E8] rounded-xl overflow-hidden bg-white">
      {/* Formatting Toolbar */}
      <div className="bg-[#FAFAFB] border-b border-[#E3E3E8] px-2.5 py-2 flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={() => exec('formatBlock', '<h2>')}
          title="Heading (H2)"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold text-[#171717] hover:bg-white hover:shadow-xs"
        >
          <Heading2 className="w-3.5 h-3.5 text-[#D91C8A]" />
          <span>Heading</span>
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', '<h3>')}
          title="Subheading (H3)"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-semibold text-[#171717] hover:bg-white hover:shadow-xs"
        >
          <Heading3 className="w-3.5 h-3.5 text-[#D91C8A]" />
          <span>Subheading</span>
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', '<p>')}
          title="Normal Paragraph"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium text-[#4A4A55] hover:bg-white"
        >
          <Pilcrow className="w-3.5 h-3.5" />
          <span>Paragraph</span>
        </button>

        <span className="h-4 w-px bg-[#E3E3E8] mx-1" />

        <button
          type="button"
          onClick={() => exec('bold')}
          title="Bold"
          className="p-1.5 rounded-md text-[#171717] hover:bg-white"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => exec('italic')}
          title="Italic"
          className="p-1.5 rounded-md text-[#171717] hover:bg-white"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>

        <span className="h-4 w-px bg-[#E3E3E8] mx-1" />

        <button
          type="button"
          onClick={() => exec('insertUnorderedList')}
          title="Bullet List"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium text-[#171717] hover:bg-white"
        >
          <List className="w-3.5 h-3.5" />
          <span>Bullets</span>
        </button>
        <button
          type="button"
          onClick={() => exec('insertOrderedList')}
          title="Numbered List"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium text-[#171717] hover:bg-white"
        >
          <ListOrdered className="w-3.5 h-3.5" />
          <span>Numbers</span>
        </button>
        <button
          type="button"
          onClick={() => exec('formatBlock', '<blockquote>')}
          title="Quote"
          className="p-1.5 rounded-md text-[#171717] hover:bg-white"
        >
          <Quote className="w-3.5 h-3.5" />
        </button>

        <span className="h-4 w-px bg-[#E3E3E8] mx-1" />

        <button
          type="button"
          onClick={handleAddLink}
          title="Insert Link"
          className="p-1.5 rounded-md text-[#171717] hover:bg-white"
        >
          <Link2 className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setAssetPickerOpen(true)}
          title="Insert Image from Assets"
          className="inline-flex items-center gap-1 px-2 py-1.5 rounded-md text-xs font-medium text-[#D91C8A] hover:bg-[#FDF2F8]"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Insert Image</span>
        </button>
      </div>

      {/* Visual Editable Canvas */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={emitChange}
        className="min-h-[260px] max-h-[420px] overflow-y-auto px-4 py-3 text-sm text-[#171717] focus:outline-none [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-4 [&_h2]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1.5 [&_p]:mb-3 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 [&_li]:mb-1 [&_blockquote]:border-l-4 [&_blockquote]:border-[#D91C8A] [&_blockquote]:pl-3 [&_blockquote]:italic [&_blockquote]:text-[#4A4A55] [&_blockquote]:my-3 [&_a]:text-[#D91C8A] [&_a]:underline"
      />

      <AssetPickerModal
        isOpen={assetPickerOpen}
        onClose={() => setAssetPickerOpen(false)}
        acceptKind="image"
        onSelect={handleInsertImage}
      />
    </div>
  );
}
