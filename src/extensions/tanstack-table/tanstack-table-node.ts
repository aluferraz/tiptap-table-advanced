import { Node, mergeAttributes, type Attribute } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import TanstackTableView from './TanstackTableView';
import type { DOMOutputSpec, TagParseRule } from '@tiptap/pm/model';
import type { TanstackTableOptions, TableData } from './types';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    tanstackTable: {
      insertTanstackTable: (data: TableData[]) => ReturnType;
    };
  }
}

export const TanstackTable = Node.create<TanstackTableOptions>({
  name: 'tanstackTable',

  group: 'block',

  atom: true,

  addOptions(): TanstackTableOptions {
    return {
      HTMLAttributes: {},
    };
  },

  addAttributes(): Record<string, Attribute> {
    return {
      data: {
        default: [],
      },
    };
  },

  parseHTML(): readonly TagParseRule[] {
    return [{ tag: 'div[data-type="tanstack-table"]' }];
  },

  renderHTML({ HTMLAttributes }): DOMOutputSpec {
    return ['div', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-type': 'tanstack-table' }), 0];
  },

  addCommands() {
    return {
      insertTanstackTable: (data) => ({ commands }) => {
        return commands.insertContent({
          type: this.name,
          attrs: { data },
        });
      },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(TanstackTableView);
  },
});
