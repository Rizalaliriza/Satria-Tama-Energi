import { type ColumnDef } from '@tanstack/react-table';
import { Pencil, Trash2 } from 'lucide-react';
import { router } from '@inertiajs/react';
import { DataTableColumnHeader } from '@/components/data-table';
import { DataTableRowActions, type RowAction } from '@/components/data-table';
import * as AgendaController from '@/actions/App/Http/Controllers/Admin/AgendaController';

export interface AgendaResource {
    id: number;
    date: string;
    title: string;
    description: string | null;
    status: 'process' | 'done';
    created_at: string;
    updated_at: string;
}

function formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    });
}

export function createAgendaColumns(
    onDelete: (agenda: AgendaResource) => void,
    onEdit: (agenda: AgendaResource) => void,
): ColumnDef<AgendaResource>[] {

    const actions: RowAction<AgendaResource>[] = [
        {
            label: 'Edit',
            icon: <Pencil />,
            onClick: onEdit,
        },
        {
            label: 'Hapus',
            icon: <Trash2 />,
            variant: 'destructive',
            separator: true,
            onClick: onDelete,
        },
    ];

    return [
        // 📅 DATE
        {
            accessorKey: 'date',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Tanggal" />
            ),
            cell: ({ row }) => (
                <span className="whitespace-nowrap font-medium">
                    {formatDate(row.getValue('date'))}
                </span>
            ),
        },

        // 📝 TITLE
        {
            accessorKey: 'title',
            header: ({ column }) => (
                <DataTableColumnHeader column={column} title="Judul" />
            ),
            cell: ({ row }) => (
                <span className="font-medium">
                    {row.getValue('title')}
                </span>
            ),
        },

        // 📄 DESCRIPTION
        {
            accessorKey: 'description',
            header: 'Deskripsi',
            enableSorting: false,
            cell: ({ row }) => {
                const desc: string | null = row.getValue('description');

                if (!desc) {
                    return <span className="italic opacity-50">—</span>;
                }

                return (
                    <span className="text-muted-foreground">
                        {desc.length > 80
                            ? desc.slice(0, 80) + '…'
                            : desc}
                    </span>
                );
            },
        },

        // 🔥 SWITCH STATUS (FIXED + ANTI STUCK)
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => {
                const agenda = row.original;
                const isDone = agenda.status === 'done';

                const toggle = () => {
                    router.patch(
                        AgendaController.update.url({
                            agenda: agenda.id,
                        }),
                        {
                            status: isDone ? 'process' : 'done',
                        },
                        {
                            preserveScroll: true,
                            preserveState: true,
                            onSuccess: () => {
                                // 🔥 FORCE UPDATE UI LOCAL
                                agenda.status = isDone
                                    ? 'process'
                                    : 'done';
                            },
                        }
                    );
                };

                return (
                    <button
                        type="button"
                        onClick={toggle}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                            isDone
                                ? 'bg-green-500'
                                : 'bg-yellow-400'
                        }`}
                    >
                        <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-300 ${
                                isDone
                                    ? 'translate-x-6'
                                    : 'translate-x-1'
                            }`}
                        />
                    </button>
                );
            },
        },

        // ⚙️ ACTIONS
        {
            id: 'actions',
            cell: ({ row }) => (
                <DataTableRowActions
                    row={row.original}
                    actions={actions}
                />
            ),
        },
    ];
}
