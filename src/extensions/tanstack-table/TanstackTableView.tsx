import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react';
import React from 'react';
import { TableComponent } from './TableComponent';
import type { TableData } from './types';

const TanstackTableView = ({ node }: NodeViewProps) => {
  return (
    <NodeViewWrapper>
      <TableComponent data={node.attrs.data as TableData[]} />
    </NodeViewWrapper>
  );
};

export default TanstackTableView;
