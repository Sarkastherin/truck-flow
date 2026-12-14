import type { Route } from "../+types/home";
import { useOutletContext, useNavigate } from "react-router";
import type {
  CondicionType,
  PedidoFormValues,
  TipoOrden,
} from "~/types/pedido";
import { LuHammer, LuBrush } from "react-icons/lu";
import { Button, Card } from "flowbite-react";
import { LoadingComponent } from "~/components/LoadingComponent";
import { useModal } from "~/context/ModalContext";
import OrdenTrabajoModal from "~/components/modals/customs/OrdenTrabajoModal";
import type { IconType } from "react-icons";
import { useMemo } from "react";
import { BadgeStatusOT } from "~/components/specials/Badges";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Gestionar OT" },
    { name: "description", content: "Gestiona los detalles de la OT" },
  ];
}
type PropsOrdenes = {
  name: string;
  description: string;
  icon: IconType;
  tipo: TipoOrden;
  status: string | null;
  condition: "usada" | "nueva";
};
export default function PedidosOrdenesTrabajo() {
  const pedido = useOutletContext() as PedidoFormValues;
  const { ordenes_trabajo, documentos } = pedido;
  const navigate = useNavigate();
  const { openModal } = useModal();

  const tiposOrdenes: PropsOrdenes[] = useMemo(() => {
    return [
      {
        name: "Fabricación",
        description:
          "Generar órden de trabajo para la fabricación de la carroceria según las especificaciones del pedido.",
        icon: LuHammer,
        tipo: "fabricacion",
        status:
          ordenes_trabajo?.find((ot) => ot.tipo_orden === "fabricacion")
            ?.status ?? null,
        condition: "nueva",
      },
      {
        name: "Pintura y Acabados",
        description:
          "Generar órden de trabajo para la pintura y acabados de componentes de la carroceria",
        icon: LuBrush,
        tipo: "pintura",
        status:
          ordenes_trabajo?.find((ot) => ot.tipo_orden === "pintura")?.status ??
          null,
        condition: "nueva",
      },
      {
        name: "Colocación y trabajos en chasis",
        description:
          "Generar órden de trabajo para la colocación y ensamblaje de componentes de la carroceria",
        icon: LuBrush,
        tipo: "montaje",
        status:
          ordenes_trabajo?.find((ot) => ot.tipo_orden === "montaje")?.status ??
          null,
        condition: "nueva",
      },
      {
        name: "Colocaciòn de usados",
        description:
          "Generar órden de trabajo para la colocaciòn de la carroceria usada según las especificaciones del pedido.",
        icon: LuHammer,
        tipo: "fabricacion_usada",
        status:
          ordenes_trabajo?.find((ot) => ot.tipo_orden === "fabricacion_usada")
            ?.status ?? null,
        condition: "usada",
      },
    ];
  }, [ordenes_trabajo]);

  if (pedido.id === undefined) {
    return <LoadingComponent />;
  }
  const handleOpenModal = (tipo: TipoOrden) => {
    openModal("custom", {
      title: "Generar Órden de Trabajo",
      size: "4xl",
      component: OrdenTrabajoModal,
      pedido,
      tipo,
      order: ordenes_trabajo?.find((ot) => ot.tipo_orden === tipo),
    });
  };
  const handleNavigateAddCarroceria = (condition: CondicionType) => {
    const route = `/pedidos/${condition === "nueva" ? "carroceria" : "carroceria-usada"}/${pedido.id}`;
    return navigate(route);
  };
  return (
    <section className="ps-4 w-full">
      {pedido.carroceria &&
      (pedido.carroceria.id || pedido.carroceria_usada_id) ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {tiposOrdenes.map(
            ({ name, description, icon: Icon, tipo, status, condition }) => {
              const condicion = pedido.condicion;
              if (condicion !== condition) return null;
              return (
                <Card
                  className="hover:bg-primary-100/50 dark:hover:bg-primary-900/15 transition-all duration-300 hover:scale-105 cursor-pointer"
                  key={tipo}
                  onClick={() => handleOpenModal(tipo)}
                >
                  <div className="sm:mb-4 p-2.5 sm:p-3 rounded-xl  backdrop-blur-sm w-fit dark:bg-white/10 bg-base-800/10">
                    <Icon className="h-8 w-8 dark:text-primary-400 text-primary-500" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-semibold dark:text-white text-base-800">
                    {name}
                  </h2>
                  <p className="text-sm dark:text-base-300 text-base-600">
                    {description}
                  </p>
                  <span className="w-fit">
                    <BadgeStatusOT status={status || ""} />
                  </span>
                </Card>
              );
            },
          )}
        </div>
      ) : (
        <div
          className="flex items-center justify-center"
          style={{ minHeight: "calc(100vh - 115px)" }}
        >
          <div className="flex flex-col gap-6">
            <p className="text-center text-base-500 dark:text-base-400">
              No hay carrocería asociada a este pedido.
            </p>
            <Button
              color={"primary"}
              className="w-fit mx-auto"
              onClick={() => handleNavigateAddCarroceria(pedido.condicion)}
            >
              Agregar Carrocería
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
