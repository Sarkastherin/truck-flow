import type { Route } from "../+types/home";
import { useParams } from "react-router";
import { LoadingComponent } from "~/components/LoadingComponent";
import { useAdministracion } from "~/context/AdministracionContext";
import { Card, Button } from "flowbite-react";
import { formatCuit } from "~/components/InputsForm";
import { useEffect, useMemo } from "react";
import TableMovimientos from "~/components/specials/TableMovimientos";
import { useSociosComercial } from "~/context/SociosComercialesContext";
import { useModal } from "~/context/ModalContext";
import { LuBookUser } from "react-icons/lu";
import { formatCurrency } from "~/utils/formats";
import { Breadcrumb } from "~/components/Breadcrumb ";
import { LuWalletCards, LuReceipt, LuUser } from "react-icons/lu";
import { FaFilePdf } from "react-icons/fa6";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { MvtoByClienteTemplate } from "~/components/pdf/MvtosByCliente";
import { usePedido } from "~/context/PedidoContext";
import ReactPDF from "@react-pdf/renderer";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "Cuenta Corriente" },
    {
      name: "description",
      content: "Bienvenido a la gestión de cuenta corriente",
    },
  ];
}

export default function CuentaCorriente() {
  const { getPedidoNumber } = usePedido();
  const { socioId } = useParams();
  const { ctasCorrientesData } = useAdministracion();
  const { socios } = useSociosComercial();
  const { closeModal } = useModal();

  useEffect(() => {
    closeModal();
  }, []);

  const ctaCte =
    ctasCorrientesData?.find((s) => String(s.cliente.id) === socioId) || null;

  const socio = useMemo(() => {
    if (ctaCte) return ctaCte.cliente;
    return socios?.find((s) => String(s.id) === socioId) || null;
  }, [ctaCte, socios, socioId]);

  const saldo = useMemo(() => {
    if (!ctaCte) return 0;
    return ctaCte.debe - ctaCte.haber;
  }, [ctaCte]);

  if (ctaCte === undefined) {
    return <LoadingComponent />;
  }
  const navItem = [
    {
      label: "Administración",
      path: "/administracion",
      icon: LuReceipt,
    },
    {
      label: "Cuentas Corrientes",
      path: "/administracion/cuentas-corrientes",
      icon: LuWalletCards,
    },
    {
      label: ctaCte?.cliente.razon_social || "",
      icon: LuUser,
    },
  ];
  return (
    <div className="container mx-auto px-6 lg:px-0">
      <Breadcrumb navItem={navItem} />
      <div className="px-6 w-full flex flex-col gap-4 items-center max-w-full mx-auto">
        <Card className="w-full mt-4">
          <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="flex items-center gap-4 min-w-0">
              <div className="hidden sm:flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-100 dark:bg-base-700 text-primary-600 dark:text-primary-300">
                <LuBookUser className="size-6" />
              </div>
              <div className="min-w-0">
                <p className="text-sm text-base-500 dark:text-base-400">
                  Razón social
                </p>
                <h2 className="text-lg sm:text-xl font-semibold text-base-900 dark:text-white truncate">
                  {socio?.razon_social || "Cargando..."}
                </h2>
                <p className="text-sm text-base-600 dark:text-base-300 mt-1 truncate">
                  CUIT: {formatCuit(socio?.cuit_cuil || "")} · Cond. IVA:{" "}
                  {socio?.condicion_iva || "-"}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
              <div className="flex flex-col items-start sm:items-end">
                <span className="text-sm text-base-500 dark:text-base-400">
                  Saldo actual
                </span>
                <div
                  className={`mt-1 inline-flex items-center px-3 py-2 rounded-xl text-white text-xl sm:text-2xl font-bold ${saldo < 0 ? "bg-red-500" : saldo > 0 ? "bg-green-500" : "bg-base-500"}`}
                >
                  {formatCurrency(saldo)}
                </div>
                {ctaCte && (
                  <PDFDownloadLink
                    document={
                      <MvtoByClienteTemplate
                        ctaCte={ctaCte}
                        getPedidoNumber={getPedidoNumber}
                        socios={socios}
                      />
                    }
                    fileName={`Balance-${ctaCte.cliente.razon_social}.pdf`}
                  >
                    {({ loading }) => (
                      <Button
                        className="mt-2"
                        size="sm"
                        color={"red"}
                        outline
                        disabled={loading}
                      >
                        <FaFilePdf className="me-2 w-4 h-4" />
                        {loading ? "Exportando..." : "Exportar"}
                      </Button>
                    )}
                  </PDFDownloadLink>
                )}
              </div>
            </div>
          </div>
        </Card>
        <div className="w-full">
          {socioId && (
            <TableMovimientos
              movimientos={ctaCte?.movimientos || []}
              clienteId={socioId}
            />
          )}
        </div>
      </div>
    </div>
  );
}
