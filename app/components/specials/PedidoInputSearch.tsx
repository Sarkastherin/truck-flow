import { SelectWithSearch } from "../InputsForm";
import { usePedido } from "~/context/PedidoContext";
import { useEffect } from "react";
import type { Pedido } from "~/types/pedido";

export default function PedidoInputSearch({
  clienteId,
  onSelect,
  pedidoId,
}: {
  clienteId: string;
  onSelect: (data:any) => void;
  pedidoId: string;
}) {
  const { pedidos, getPedidosData, getPedidoLabel } = usePedido();
  useEffect(() => {
    if (!pedidos) getPedidosData();
  }, [pedidos, getPedidosData]);
  
  const pedidosItems = (pedidos ?? [])
    .filter(
      (pedido) => pedido.active !== false && pedido.cliente_id === clienteId,
    )
    .map((pedido) => ({
      id: String(pedido.id),
      name: `${pedido.numero_pedido} — ${pedido.cliente?.razon_social ?? "Sin cliente"}`,
    }));
  return (
    <SelectWithSearch
      input={{
        label: "Pedido asociado",
        value: getPedidoLabel(pedidoId) || "",
        placeholder: "Buscar por cliente o número",
      }}
      search={{
        placeholder: "Buscar pedido",
      }}
      data={{
        items: pedidosItems,
        onSelect: (data) => {
          onSelect(data);
        },
      }}
      noResultText="No hay pedidos asociados a este cliente"
    />
  );
}
