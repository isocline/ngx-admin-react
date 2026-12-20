import { useEffect, useMemo, useState } from 'react';
import { NbIcon } from '../../lib/nb';
import { AngularEl } from './ui';

interface FsEntry {
  name: string;
  size: string;
  kind: string;
  items?: number;
}

interface TreeNode {
  id: string;
  data: FsEntry;
  children?: TreeNode[];
  expanded: boolean;
}

const CUSTOM_COLUMN = 'name';
const DEFAULT_COLUMNS = ['size', 'kind', 'items'];
const ALL_COLUMNS = [CUSTOM_COLUMN, ...DEFAULT_COLUMNS];

function buildNodes(
  nodes: Array<{ data: FsEntry; children?: any[] }>,
  parentId = '',
): TreeNode[] {
  return nodes.map((node) => {
    const id = parentId ? `${parentId}/${node.data.name}` : node.data.name;
    return {
      id,
      data: node.data,
      expanded: false,
      children: node.children ? buildNodes(node.children, id) : undefined,
    };
  });
}

const INITIAL_DATA = (): TreeNode[] =>
  buildNodes([
    {
      data: { name: 'Projects', size: '1.8 MB', items: 5, kind: 'dir' },
      children: [
        { data: { name: 'project-1.doc', kind: 'doc', size: '240 KB' } },
        { data: { name: 'project-2.doc', kind: 'doc', size: '290 KB' } },
        { data: { name: 'project-3', kind: 'txt', size: '466 KB' } },
        { data: { name: 'project-4.docx', kind: 'docx', size: '900 KB' } },
      ],
    },
    {
      data: { name: 'Reports', kind: 'dir', size: '400 KB', items: 2 },
      children: [
        { data: { name: 'Report 1', kind: 'doc', size: '100 KB' } },
        { data: { name: 'Report 2', kind: 'doc', size: '300 KB' } },
      ],
    },
    {
      data: { name: 'Other', kind: 'dir', size: '109 MB', items: 2 },
      children: [
        { data: { name: 'backup.bkp', kind: 'bkp', size: '107 MB' } },
        { data: { name: 'secret-note.txt', kind: 'txt', size: '2 MB' } },
      ],
    },
  ]);

interface DisplayRow {
  id: string;
  data: FsEntry;
  level: number;
  expanded: boolean;
  hasChildren: boolean;
}

function filterPredicate(data: FsEntry, searchQuery: string) {
  const preparedQuery = searchQuery.trim().toLocaleLowerCase();
  for (const value of Object.values(data)) {
    const preparedVal = `${value}`.trim().toLocaleLowerCase();
    if (preparedVal.includes(preparedQuery)) {
      return true;
    }
  }
  return false;
}

function filterNodes(nodes: TreeNode[], query: string): TreeNode[] {
  return nodes.reduce<TreeNode[]>((filtered, node) => {
    let filteredChildren: TreeNode[] | undefined;
    if (node.children) {
      filteredChildren = filterNodes(node.children, query);
    }
    const next: TreeNode = {
      ...node,
      children: filteredChildren,
      expanded: false,
    };
    if (filteredChildren && filteredChildren.length > 0) {
      next.expanded = true;
      filtered.push(next);
    } else if (filterPredicate(node.data, query)) {
      filtered.push(next);
    }
    return filtered;
  }, []);
}

function sortNodes(nodes: TreeNode[], column: string, direction: 'asc' | 'desc'): TreeNode[] {
  const dir = direction === 'asc' ? 1 : -1;
  const comparator = (a: TreeNode, b: TreeNode) => {
    const av = a.data[column as keyof FsEntry];
    const bv = b.data[column as keyof FsEntry];
    let res = 0;
    if ((av as any) > (bv as any)) res = 1;
    if ((av as any) < (bv as any)) res = -1;
    return direction === 'asc' ? res : res * -1;
  };
  void dir;
  const sorted = nodes.slice().sort(comparator);
  return sorted.map((node) => ({
    ...node,
    children: node.children ? sortNodes(node.children, column, direction) : undefined,
  }));
}

function flattenTree(
  nodes: TreeNode[],
  level: number,
  expandedOverrides?: Map<string, boolean>,
): DisplayRow[] {
  const rows: DisplayRow[] = [];
  const walk = (list: TreeNode[], currentLevel: number) => {
    list.forEach((node) => {
      const baseExpanded = node.expanded;
      const expanded = expandedOverrides?.has(node.id) ? expandedOverrides.get(node.id)! : baseExpanded;
      rows.push({
        id: node.id,
        data: node.data,
        level: currentLevel,
        expanded,
        hasChildren: Boolean(node.children && node.children.length > 0),
      });
      if (node.children && expanded) {
        walk(node.children, currentLevel + 1);
      }
    });
  };
  walk(nodes, level);
  return rows;
}

function toggleTreeExpanded(nodes: TreeNode[], id: string): TreeNode[] {
  return nodes.map((node) => {
    if (node.id === id) {
      return { ...node, expanded: !node.expanded };
    }
    if (node.children) {
      return { ...node, children: toggleTreeExpanded(node.children, id) };
    }
    return node;
  });
}

export function TreeGrid() {
  const [tree, setTree] = useState<TreeNode[]>(() => INITIAL_DATA());
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<{ column: string; direction: 'asc' | 'desc' | '' } | null>(null);
  const [filterToggles, setFilterToggles] = useState<Map<string, boolean>>(() => new Map());

  useEffect(() => {
    setFilterToggles(new Map());
  }, [query]);

  const displayRows = useMemo(() => {
    if (query.length > 0) {
      const filtered = filterNodes(tree, query);
      const sorted =
        sort && sort.direction ? sortNodes(filtered, sort.column, sort.direction) : filtered;
      return flattenTree(sorted, 0, filterToggles);
    }
    const sorted = sort && sort.direction ? sortNodes(tree, sort.column, sort.direction) : tree;
    return flattenTree(sorted, 0);
  }, [tree, query, sort, filterToggles]);

  const getSortDirection = (column: string): 'asc' | 'desc' | '' => {
    if (sort && sort.column === column) return sort.direction;
    return '';
  };

  const updateSort = (column: string) => {
    setSort((prev) => {
      const current = prev && prev.column === column ? prev.direction : '';
      let next: 'asc' | 'desc' | '' = '';
      if (current === 'asc') next = 'desc';
      else if (current === 'desc') next = '';
      else next = 'asc';
      return { column, direction: next };
    });
  };

  const toggleRow = (row: DisplayRow) => {
    if (!row.hasChildren) return;
    if (query.length > 0) {
      setFilterToggles((prev) => {
        const next = new Map(prev);
        next.set(row.id, !row.expanded);
        return next;
      });
    } else {
      setTree((prev) => toggleTreeExpanded(prev, row.id));
    }
  };

  return (
    <AngularEl tag="ngx-tree-grid">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-body className="ngx-scope-nb-card-body">
          <label className="search-label" htmlFor="search">
            Search:
          </label>
          <input
            {...({ nbinput: '' } as Record<string, unknown>)}
            id="search"
            className="search-input size-medium status-basic shape-rectangle nb-transition"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <table
            className="cdk-table nb-tree-grid"
            role="table"
            style={{
              tableLayout: 'fixed',
              borderSpacing: 0,
              borderCollapse: 'collapse',
              width: '100%',
              maxWidth: '100%',
              overflow: 'auto',
            }}
          >
            <thead role="rowgroup">
              <tr className="nb-tree-grid-header-row nb-header-row cdk-header-row" role="row">
                {ALL_COLUMNS.map((column) => {
                  const direction = getSortDirection(column);
                  return (
                    <th
                      key={column}
                      role="columnheader"
                      className={`nb-tree-grid-header-cell nb-header-cell cdk-header-cell cdk-column-${column} nb-column-${column}`}
                    >
                      <button
                        type="button"
                        className="nb-tree-grid-header-change-sort-button"
                        onClick={() => updateSort(column)}
                      >
                        {' '}
                        {column}{' '}
                      </button>
                      <nb-sort-icon>
                        {direction === 'asc' && (
                          <NbIcon icon="chevron-down-outline" pack="nebular-essentials" aria-hidden="true" />
                        )}
                        {direction === 'desc' && (
                          <NbIcon icon="chevron-up-outline" pack="nebular-essentials" aria-hidden="true" />
                        )}
                      </nb-sort-icon>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody role="rowgroup">
              {displayRows.map((row) => (
                <tr key={row.id} role="row" className="nb-tree-grid-row nb-row cdk-row">
                  <td
                    role="gridcell"
                    className="nb-tree-grid-cell nb-cell cdk-cell cdk-column-name nb-column-name"
                    style={row.level > 0 ? { paddingLeft: `calc(${row.level * 40}px)` } : undefined}
                  >
                    <AngularEl tag="ngx-fs-icon" scope={false}>
                      {row.data.kind === 'dir' ? (
                        <nb-tree-grid-row-toggle>
                          <button
                            type="button"
                            className="row-toggle-button"
                            aria-label={row.expanded ? 'collapse' : 'expand'}
                            onClick={() => toggleRow(row)}
                            style={{ background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}
                          >
                            <NbIcon
                              icon={row.expanded ? 'chevron-down-outline' : 'chevron-right-outline'}
                              pack="nebular-essentials"
                              aria-hidden="true"
                            />
                          </button>
                        </nb-tree-grid-row-toggle>
                      ) : (
                        <NbIcon icon="file-text-outline" aria-hidden="true" />
                      )}
                    </AngularEl>{' '}
                    {row.data.name}{' '}
                  </td>
                  <td
                    role="gridcell"
                    className="nb-tree-grid-cell nb-cell cdk-cell cdk-column-size nb-column-size"
                  >
                    {row.data.size || '-'}
                  </td>
                  <td
                    role="gridcell"
                    className="nb-tree-grid-cell nb-cell cdk-cell cdk-column-kind nb-column-kind"
                  >
                    {row.data.kind || '-'}
                  </td>
                  <td
                    role="gridcell"
                    className="nb-tree-grid-cell nb-cell cdk-cell cdk-column-items nb-column-items"
                  >
                    {row.data.items || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </nb-card-body>
      </nb-card>
    </AngularEl>
  );
}

export function TablesTreeGridPage() {
  return <TreeGrid />;
}
