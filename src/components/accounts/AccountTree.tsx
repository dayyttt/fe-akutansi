import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen, FileText, Edit2, Trash2 } from 'lucide-react';
import type { Account } from '@/types';
import { ICON_STROKE } from '@/utils/constants';

interface AccountTreeProps {
  accounts: Account[];
  onSelectAccount?: (account: Account) => void;
  onEditAccount?: (account: Account) => void;
  onDeleteAccount?: (account: Account) => void;
  selectedAccountId?: string;
}

interface TreeNode extends Account {
  children: TreeNode[];
  level: number;
}

export default function AccountTree({ accounts, onSelectAccount, onEditAccount, onDeleteAccount, selectedAccountId }: AccountTreeProps) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Build tree structure
  const buildTree = (accounts: Account[]): TreeNode[] => {
    const accountMap = new Map<string, TreeNode>();
    const rootNodes: TreeNode[] = [];

    // Initialize all accounts as tree nodes
    accounts.forEach(account => {
      accountMap.set(account.id, { ...account, children: [], level: 0 });
    });

    // Build parent-child relationships
    accounts.forEach(account => {
      const node = accountMap.get(account.id)!;
      
      if (account.parent_id) {
        const parent = accountMap.get(account.parent_id);
        if (parent) {
          parent.children.push(node);
          node.level = parent.level + 1;
        } else {
          rootNodes.push(node);
        }
      } else {
        rootNodes.push(node);
      }
    });

    // Sort by code
    const sortNodes = (nodes: TreeNode[]) => {
      nodes.sort((a, b) => a.code.localeCompare(b.code));
      nodes.forEach(node => sortNodes(node.children));
    };
    sortNodes(rootNodes);

    return rootNodes;
  };

  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
      } else {
        newSet.add(nodeId);
      }
      return newSet;
    });
  };

  const renderNode = (node: TreeNode) => {
    const isExpanded = expandedNodes.has(node.id);
    const hasChildren = node.children.length > 0;
    const isSelected = node.id === selectedAccountId;
    const isHovered = node.id === hoveredNode;
    const isHeader = hasChildren; // Header account if has children

    return (
      <div key={node.id}>
        {/* Node Row */}
        <div
          className={`group flex items-center gap-2 py-2 px-3 hover:bg-navy-50 transition-colors relative ${
            isSelected ? 'bg-emerald-50 border-l-4 border-emerald-600' : ''
          }`}
          style={{ paddingLeft: `${node.level * 24 + 12}px` }}
          onMouseEnter={() => setHoveredNode(node.id)}
          onMouseLeave={() => setHoveredNode(null)}
        >
          {/* Expand/Collapse Icon */}
          {hasChildren ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleNode(node.id);
              }}
              className="p-1 hover:bg-navy-100 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown size={16} strokeWidth={ICON_STROKE} className="text-navy-600" />
              ) : (
                <ChevronRight size={16} strokeWidth={ICON_STROKE} className="text-navy-600" />
              )}
            </button>
          ) : (
            <div className="w-6" /> // Spacer for alignment
          )}

          {/* Folder/File Icon */}
          {isHeader ? (
            isExpanded ? (
              <FolderOpen size={18} strokeWidth={ICON_STROKE} className="text-amber-600" />
            ) : (
              <Folder size={18} strokeWidth={ICON_STROKE} className="text-amber-600" />
            )
          ) : (
            <FileText size={18} strokeWidth={ICON_STROKE} className="text-navy-400" />
          )}

          {/* Account Code */}
          <span 
            className={`font-mono text-sm ${isHeader ? 'font-bold' : 'font-medium'} text-navy-900 min-w-[80px] cursor-pointer hover:text-emerald-600 transition-colors`}
            onClick={() => onSelectAccount?.(node)}
          >
            {node.code}
          </span>

          {/* Account Name */}
          <span 
            className={`text-sm ${isHeader ? 'font-bold' : ''} text-navy-900 flex-1 cursor-pointer hover:text-emerald-600 transition-colors`}
            onClick={() => onSelectAccount?.(node)}
          >
            {node.name}
          </span>

          {/* Account Type Badge */}
          <span className={`text-xs px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-medium ${isHeader ? 'font-bold' : ''}`}>
            {node.type || 'N/A'}
          </span>

          {/* Balance */}
          <span className={`text-sm ${isHeader ? 'font-bold' : 'font-medium'} text-navy-900 min-w-[120px] text-right`}>
            Rp {(node.balance || 0).toLocaleString('id-ID')}
          </span>

          {/* Action Buttons - Show on hover */}
          {(isHovered || isSelected) && (
            <div className="flex items-center gap-1 ml-2">
              {onEditAccount && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEditAccount(node);
                  }}
                  className="p-1.5 text-navy-600 hover:bg-emerald-100 hover:text-emerald-700 rounded transition-colors"
                  title="Edit akun"
                >
                  <Edit2 size={14} strokeWidth={ICON_STROKE} />
                </button>
              )}
              {onDeleteAccount && (
                hasChildren ? (
                  <button
                    disabled
                    className="p-1.5 text-navy-300 cursor-not-allowed rounded"
                    title="Tidak bisa hapus akun yang memiliki sub-account"
                  >
                    <Trash2 size={14} strokeWidth={ICON_STROKE} />
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteAccount(node);
                    }}
                    className="p-1.5 text-navy-600 hover:bg-red-100 hover:text-red-700 rounded transition-colors"
                    title="Hapus akun"
                  >
                    <Trash2 size={14} strokeWidth={ICON_STROKE} />
                  </button>
                )
              )}
            </div>
          )}
        </div>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div>
            {node.children.map(child => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  const tree = buildTree(accounts);

  return (
    <div className="bg-white rounded-lg border border-navy-100">
      {tree.length === 0 ? (
        <div className="text-center py-8 text-navy-500">
          Tidak ada akun
        </div>
      ) : (
        <div className="divide-y divide-navy-50">
          {tree.map(node => renderNode(node))}
        </div>
      )}
    </div>
  );
}
