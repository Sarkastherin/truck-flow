import type { Route } from "../+types/home";
import { formatCurrency } from "~/utils/formats";
import { usePedido } from "~/context/PedidoContext";
import { useEffect } from "react";
import { Card } from "flowbite-react";
import { Breadcrumb } from "~/components/Breadcrumb ";
import { LoadingComponent } from "~/components/LoadingComponent";
import {
  LuHouse,
  LuFile,
  LuFolder,
  LuCalendar,
  LuClock,
} from "react-icons/lu";
import { useNavigate } from "react-router";
import { statusOptionsPedidos } from "~/types/pedido";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Pedidos" },
    { name: "description", content: "Bienvenido a la gestión de pedidos" },
  ];
}
const navItem = [
  {
    label: "Inicio",
    path: "/",
    icon: LuHouse,
  },
  {
    label: "Pedidos",
    icon: LuFolder,
  },
];
export default function PedidosHome() {
  const navigate = useNavigate();
  const {
    getPedidosData,
    pedidos,
    isLoading,
    pedidosGroupByYear,
    pedidosPendientes,
  } = usePedido();

  useEffect(() => {
    if (!pedidosGroupByYear) {
      getPedidosData();
    }
  }, [getPedidosData, pedidos]);

  const isLoadingPedidos = isLoading && !pedidos && !pedidosGroupByYear;
  return (
    <>
      <Breadcrumb navItem={navItem} />
      {isLoadingPedidos ? (
        <LoadingComponent message="Obteniendo pedidos..." />
      ) : pedidosGroupByYear && pedidosGroupByYear.length === 0 ? (
        <p className="mt-10 text-sm text-base-500 dark:text-base-400">
          No hay pedidos registrados.
        </p>
      ) : (
        <div className="mt-10 space-y-4">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6  auto-rows-fr">
            {pedidosPendientes && pedidosPendientes.length > 0 && (
              <Card
                className="h-full cursor-pointer border-amber-300 hover:shadow-2xl hover:scale-105 transition-all duration-200 dark:border-amber-700/60"
                onClick={() => navigate("/pedidos/params/pendiente")}
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-amber-400 to-orange-500 text-white shadow-sm shadow-amber-500/30">
                    <LuClock className="size-6" />
                  </span>
                  <div className="flex min-w-0 flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-widest text-amber-600 dark:text-amber-400">
                      Pendientes
                    </span>
                    <span className="text-2xl font-bold text-base-800 dark:text-base-100">
                      {pedidosPendientes.length}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-base-500 dark:text-base-400">
                  Pedidos sin finalizar ni cancelar
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-base-200 pt-3 dark:border-base-700">
                  <span className="text-xs font-semibold uppercase tracking-tight text-base-500 dark:text-base-400">
                    Monto pendiente
                  </span>
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    {formatCurrency(
                      pedidosPendientes.reduce(
                        (sum, ped) => sum + (ped.precio ?? 0),
                        0,
                      ),
                    )}
                  </span>
                </div>
              </Card>
            )}
            {pedidosGroupByYear &&
              pedidosGroupByYear.map(([year, yearPedidos]) => {
                const total = yearPedidos.reduce(
                  (sum, ped) => sum + (ped.precio ?? 0),
                  0,
                );
                return (
                  <Card
                    key={year}
                    className="h-full hover:shadow-2xl hover:scale-105 transition-all duration-200"
                    onClick={() => navigate(`/pedidos/params/${year}`)}
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-blue-500 to-indigo-500 text-white shadow-sm shadow-blue-500/30">
                        <LuFolder className="size-6" />
                      </span>
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="text-xs font-semibold uppercase tracking-widest text-base-500 dark:text-base-400">
                          Año
                        </span>
                        <span className="text-2xl font-bold text-base-800 dark:text-base-100">
                          {year}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-base-500 dark:text-base-400">
                      {yearPedidos.length}{" "}
                      {yearPedidos.length === 1 ? "pedido" : "pedidos"} en este
                      año
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-base-200 pt-3 dark:border-base-700">
                      <span className="text-xs font-semibold uppercase tracking-tight text-base-500 dark:text-base-400">
                        Total
                      </span>
                      <span className="font-bold text-green-700 dark:text-green-400">
                        {formatCurrency(total)}
                      </span>
                    </div>
                  </Card>
                );
              })}
          </div>
        </div>
      )}
    </>
  );
}
