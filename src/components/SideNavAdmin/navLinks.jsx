import { ReceiptIcon, ListIcon, ListPlusIcon } from "@phosphor-icons/react";

export const navLinks = [
    {
        id: 1,
        label: 'pedidos',
        path: '/admin/pedidos',
        icon: <ReceiptIcon />
    },
    {
        id: 2,
        label: 'produtos',
        path: '/admin/produtos',
        icon: <ListIcon />
    },
    {
        id: 3,
        label: 'Adicionar Produto',
        path: '/admin/novo-produto',
        icon: <ListPlusIcon />
    },
];

