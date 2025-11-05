"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TanstackTable } from "../extensions/tanstack-table";
import type { TableData } from "../extensions/tanstack-table/types";

const defaultData: TableData[] = [
  {
    firstName: 'tanner',
    lastName: 'linsley',
    age: 24,
    visits: 100,
    status: 'In Relationship',
    progress: 50,
  },
  {
    firstName: 'tandy',
    lastName: 'miller',
    age: 40,
    visits: 40,
    status: 'Single',
    progress: 80,
  },
  {
    firstName: 'joe',
    lastName: 'dirte',
    age: 45,
    visits: 20,
    status: 'Complicated',
    progress: 10,
  },
];

const Tiptap = () => {
  const editor = useEditor({
    extensions: [StarterKit, TanstackTable],
    content: `
      <p>Hello World!</p>
    `,
    immediatelyRender: false,
  });

  return (
    <div style={{ padding: '1rem' }}>
      <div className="button-container">
        <button onClick={() => editor?.chain().focus().insertTanstackTable(defaultData).run()}>
          Insert Tanstack Table
        </button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
};

export default Tiptap;