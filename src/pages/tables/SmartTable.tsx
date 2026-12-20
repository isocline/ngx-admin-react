import { useEffect, useMemo, useState } from 'react';
import { getSmartTableData } from '../../data';
import { AngularEl } from './ui';

interface ColumnDef {
  id: string;
  title: string;
  type: 'number' | 'string';
}

const COLUMNS: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number' },
  { id: 'firstName', title: 'First Name', type: 'string' },
  { id: 'lastName', title: 'Last Name', type: 'string' },
  { id: 'username', title: 'Username', type: 'string' },
  { id: 'email', title: 'E-mail', type: 'string' },
  { id: 'age', title: 'Age', type: 'number' },
];

const PER_PAGE = 10;

let ridCounter = 0;
function nextRid() {
  ridCounter += 1;
  return `st-row-${ridCounter}`;
}

type SmartRow = Record<string, any> & { __rid: string };

function makeInitialRows(): SmartRow[] {
  const data = getSmartTableData() as Record<string, any>[];
  return data.map((item) => ({ ...item, __rid: nextRid() }));
}

function emptyDraft(): Record<string, string> {
  const draft: Record<string, string> = {};
  COLUMNS.forEach((column) => {
    draft[column.id] = '';
  });
  return draft;
}

function rowDraft(row: SmartRow): Record<string, any> {
  const draft: Record<string, any> = {};
  COLUMNS.forEach((column) => {
    draft[column.id] = row[column.id] ?? '';
  });
  return draft;
}

function compareValues(direction: number, a: any, b: any) {
  if (a < b) return -1 * direction;
  if (a > b) return direction;
  return 0;
}

function computePageWindow(page: number, pagesCount: number) {
  const pages: number[] = [];
  if (pagesCount <= 0) return pages;
  let showPagesCount = 4;
  showPagesCount = pagesCount < showPagesCount ? pagesCount : showPagesCount;
  let middleOne = Math.ceil(showPagesCount / 2);
  middleOne = page >= middleOne ? page : middleOne;
  let lastOne = middleOne + Math.floor(showPagesCount / 2);
  lastOne = lastOne >= pagesCount ? pagesCount : lastOne;
  const firstOne = lastOne - showPagesCount + 1;
  for (let i = firstOne; i <= lastOne; i++) {
    pages.push(i);
  }
  return pages;
}

export function SmartTable() {
  const [rows, setRows] = useState<SmartRow[]>(() => makeInitialRows());
  const [filters, setFilters] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    COLUMNS.forEach((column) => {
      initial[column.id] = '';
    });
    return initial;
  });
  const [sort, setSort] = useState<{ field: string; direction: 'asc' | 'desc' } | null>(null);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [newDraft, setNewDraft] = useState<Record<string, string>>(() => emptyDraft());
  const [editingRid, setEditingRid] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Record<string, any>>({});

  const filteredAndSorted = useMemo(() => {
    let result = rows.slice();
    COLUMNS.forEach((column) => {
      const search = filters[column.id];
      if (search !== undefined && search.length > 0) {
        const lowerSearch = search.toString().toLowerCase();
        result = result.filter((row) => {
          const value = row[column.id] === undefined || row[column.id] === null ? '' : row[column.id];
          return value.toString().toLowerCase().includes(lowerSearch);
        });
      }
    });
    if (sort) {
      const dir = sort.direction === 'asc' ? 1 : -1;
      result.sort((a, b) => compareValues(dir, a[sort.field], b[sort.field]));
    }
    return result;
  }, [rows, filters, sort]);

  const count = filteredAndSorted.length;
  const pagesCount = Math.max(1, Math.ceil(count / PER_PAGE));
  const currentPage = Math.min(page, pagesCount);

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage);
  }, [page, currentPage]);

  const pageRows = useMemo(() => {
    const start = PER_PAGE * (currentPage - 1);
    return filteredAndSorted.slice(start, start + PER_PAGE);
  }, [filteredAndSorted, currentPage]);

  const pages = computePageWindow(currentPage, count > PER_PAGE ? pagesCount : 0);

  const toggleSort = (field: string) => {
    setSort((prev) => {
      if (prev && prev.field === field) {
        return { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { field, direction: 'asc' };
    });
  };

  const setFilter = (field: string, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  };

  const startAdd = () => {
    setAdding(true);
    setNewDraft(emptyDraft());
    setEditingRid(null);
  };

  const cancelAdd = () => {
    setAdding(false);
    setNewDraft(emptyDraft());
  };

  const saveNew = () => {
    const created: SmartRow = { ...newDraft, __rid: nextRid() };
    setRows((prev) => [created, ...prev]);
    setAdding(false);
    setNewDraft(emptyDraft());
    setPage(1);
  };

  const startEdit = (row: SmartRow) => {
    setEditingRid(row.__rid);
    setEditDraft(rowDraft(row));
    setAdding(false);
  };

  const cancelEdit = () => {
    setEditingRid(null);
    setEditDraft({});
  };

  const saveEdit = (row: SmartRow) => {
    setRows((prev) => prev.map((item) => (item.__rid === row.__rid ? { ...item, ...editDraft } : item)));
    setEditingRid(null);
    setEditDraft({});
  };

  const deleteRow = (row: SmartRow) => {
    if (window.confirm('Are you sure you want to delete?')) {
      setRows((prev) => prev.filter((item) => item.__rid !== row.__rid));
      if (editingRid === row.__rid) {
        setEditingRid(null);
        setEditDraft({});
      }
    }
  };

  const paginate = (nextPage: number) => {
    const target = Math.min(Math.max(1, nextPage), pagesCount);
    setPage(target);
  };

  const totalColumns = COLUMNS.length + 1;

  return (
    <AngularEl tag="ng2-smart-table">
      <table>
        <thead>
          <tr className="ng2-smart-titles">
            <th className="ng2-smart-actions">
              <div className="ng2-smart-title">Actions</div>
            </th>
            {COLUMNS.map((column) => (
              <th key={column.id} className={`ng2-smart-th ${column.id}`}>
                <AngularEl tag="ng2-st-column-title">
                  <div className="ng2-smart-title">
                    <AngularEl tag="ng2-smart-table-title">
                      <a
                        href="#"
                        className={`ng2-smart-sort-link sort${sort && sort.field === column.id ? ` ${sort.direction}` : ''}`}
                        onClick={(event) => {
                          event.preventDefault();
                          toggleSort(column.id);
                        }}
                      >
                        {column.title}
                      </a>
                    </AngularEl>
                  </div>
                </AngularEl>
              </th>
            ))}
          </tr>
          <tr className="ng2-smart-filters">
            <th className="ng2-smart-actions-title ng2-smart-actions-title-add">
              <a
                href="#"
                className="ng2-smart-action ng2-smart-action-add-add"
                onClick={(event) => {
                  event.preventDefault();
                  startAdd();
                }}
                aria-label="Add new row"
              >
                <i className="nb-plus" />
              </a>
            </th>
            {COLUMNS.map((column) => (
              <th key={column.id} className={`${column.id} ng2-smart-th`}>
                <AngularEl tag="ng2-smart-table-filter">
                  <div className="ng2-smart-filter">
                    <AngularEl tag="default-table-filter">
                      <AngularEl tag="input-filter">
                        <input
                          type="text"
                          className="form-control"
                          placeholder={column.title}
                          value={filters[column.id]}
                          onChange={(event) => setFilter(column.id, event.target.value)}
                        />
                      </AngularEl>
                    </AngularEl>
                  </div>
                </AngularEl>
              </th>
            ))}
          </tr>
          {adding && (
            <tr>
              <td className="ng2-smart-actions">
                <AngularEl tag="ng2-st-actions">
                  <a
                    href="#"
                    className="ng2-smart-action ng2-smart-action-add-create"
                    onClick={(event) => {
                      event.preventDefault();
                      saveNew();
                    }}
                    aria-label="Create"
                  >
                    <i className="nb-checkmark" />
                  </a>
                  <a
                    href="#"
                    className="ng2-smart-action ng2-smart-action-add-cancel"
                    onClick={(event) => {
                      event.preventDefault();
                      cancelAdd();
                    }}
                    aria-label="Cancel"
                  >
                    <i className="nb-close" />
                  </a>
                </AngularEl>
              </td>
              {COLUMNS.map((column) => (
                <td key={column.id}>
                  <AngularEl tag="ng2-smart-table-cell">
                    <AngularEl tag="table-cell-edit-mode">
                      <div>
                        <AngularEl tag="table-cell-default-editor">
                          <div>
                            <AngularEl tag="input-editor">
                              <input
                                className="form-control"
                                placeholder={column.title}
                                value={newDraft[column.id] ?? ''}
                                onChange={(event) =>
                                  setNewDraft((prev) => ({ ...prev, [column.id]: event.target.value }))
                                }
                              />
                            </AngularEl>
                          </div>
                        </AngularEl>
                      </div>
                    </AngularEl>
                  </AngularEl>
                </td>
              ))}
            </tr>
          )}
        </thead>
        <tbody className="ngx-scope-ng2-st-tbody">
          {pageRows.length === 0 && !adding && (
            <tr className="no-data">
              <td colSpan={totalColumns}>No data found</td>
            </tr>
          )}
          {pageRows.map((row) => {
            const isEditing = editingRid === row.__rid;
            return (
              <tr key={row.__rid} className="ng2-smart-row">
                {isEditing ? (
                  <td className="ng2-smart-actions">
                    <AngularEl tag="ng2-st-tbody-create-cancel">
                      <a
                        href="#"
                        className="ng2-smart-action ng2-smart-action-edit-save"
                        onClick={(event) => {
                          event.preventDefault();
                          saveEdit(row);
                        }}
                        aria-label="Save"
                      >
                        <i className="nb-checkmark" />
                      </a>
                      <a
                        href="#"
                        className="ng2-smart-action ng2-smart-action-edit-cancel"
                        onClick={(event) => {
                          event.preventDefault();
                          cancelEdit();
                        }}
                        aria-label="Cancel"
                      >
                        <i className="nb-close" />
                      </a>
                    </AngularEl>
                  </td>
                ) : (
                  <td className="ng2-smart-actions">
                    <AngularEl tag="ng2-st-tbody-custom" />
                    <AngularEl tag="ng2-st-tbody-edit-delete">
                      <a
                        href="#"
                        className="ng2-smart-action ng2-smart-action-edit-edit"
                        onClick={(event) => {
                          event.preventDefault();
                          startEdit(row);
                        }}
                        aria-label="Edit"
                      >
                        <i className="nb-edit" />
                      </a>
                      <a
                        href="#"
                        className="ng2-smart-action ng2-smart-action-delete-delete"
                        onClick={(event) => {
                          event.preventDefault();
                          deleteRow(row);
                        }}
                        aria-label="Delete"
                      >
                        <i className="nb-trash" />
                      </a>
                    </AngularEl>
                  </td>
                )}
                {COLUMNS.map((column) =>
                  isEditing ? (
                    <td key={column.id}>
                      <AngularEl tag="ng2-smart-table-cell">
                        <AngularEl tag="table-cell-edit-mode">
                          <div>
                            <AngularEl tag="table-cell-default-editor">
                              <div>
                                <AngularEl tag="input-editor">
                                  <input
                                    className="form-control"
                                    placeholder={column.title}
                                    value={editDraft[column.id] ?? ''}
                                    onChange={(event) =>
                                      setEditDraft((prev) => ({ ...prev, [column.id]: event.target.value }))
                                    }
                                  />
                                </AngularEl>
                              </div>
                            </AngularEl>
                          </div>
                        </AngularEl>
                      </AngularEl>
                    </td>
                  ) : (
                    <td key={column.id}>
                      <AngularEl tag="ng2-smart-table-cell">
                        <AngularEl tag="table-cell-view-mode">
                          <div>
                            <div>{row[column.id]}</div>
                          </div>
                        </AngularEl>
                      </AngularEl>
                    </td>
                  ),
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
      {count > PER_PAGE && (
        <AngularEl tag="ng2-smart-table-pager">
          <nav className="ng2-smart-pagination-nav">
            <ul className="ng2-smart-pagination pagination">
              <li className={`ng2-smart-page-item page-item${currentPage === 1 ? ' disabled' : ''}`}>
                <a
                  href="#"
                  className="ng2-smart-page-link page-link"
                  aria-label="First"
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage !== 1) paginate(1);
                  }}
                >
                  <span aria-hidden="true">«</span>
                  <span className="sr-only">First</span>
                </a>
              </li>
              <li className={`ng2-smart-page-item page-item${currentPage === 1 ? ' disabled' : ''}`}>
                <a
                  href="#"
                  className="ng2-smart-page-link page-link page-link-prev"
                  aria-label="Prev"
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage !== 1) paginate(currentPage - 1);
                  }}
                >
                  <span aria-hidden="true">&lt;</span>
                  <span className="sr-only">Prev</span>
                </a>
              </li>
              {pages.map((pageNumber) => (
                <li
                  key={pageNumber}
                  className={`ng2-smart-page-item page-item${currentPage === pageNumber ? ' active' : ''}`}
                >
                  {currentPage === pageNumber ? (
                    <span className="ng2-smart-page-link page-link">
                      {pageNumber} <span className="sr-only">(current)</span>
                    </span>
                  ) : (
                    <a
                      href="#"
                      className="ng2-smart-page-link page-link"
                      onClick={(event) => {
                        event.preventDefault();
                        paginate(pageNumber);
                      }}
                    >
                      {pageNumber}
                    </a>
                  )}
                </li>
              ))}
              <li className={`ng2-smart-page-item page-item${currentPage === pagesCount ? ' disabled' : ''}`}>
                <a
                  href="#"
                  className="ng2-smart-page-link page-link page-link-next"
                  aria-label="Next"
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage !== pagesCount) paginate(currentPage + 1);
                  }}
                >
                  <span aria-hidden="true">&gt;</span>
                  <span className="sr-only">Next</span>
                </a>
              </li>
              <li className={`ng2-smart-page-item page-item${currentPage === pagesCount ? ' disabled' : ''}`}>
                <a
                  href="#"
                  className="ng2-smart-page-link page-link"
                  aria-label="Last"
                  onClick={(event) => {
                    event.preventDefault();
                    if (currentPage !== pagesCount) paginate(pagesCount);
                  }}
                >
                  <span aria-hidden="true">»</span>
                  <span className="sr-only">Last</span>
                </a>
              </li>
            </ul>
          </nav>
        </AngularEl>
      )}
    </AngularEl>
  );
}

export function TablesSmartPage() {
  return (
    <AngularEl tag="ngx-smart-table">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">Smart Table</nb-card-header>
        <nb-card-body className="ngx-scope-nb-card-body">
          <SmartTable />
        </nb-card-body>
      </nb-card>
    </AngularEl>
  );
}
