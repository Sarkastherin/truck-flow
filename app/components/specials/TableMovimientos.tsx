import TableComponent from "~/components/TableComponentNew";
import {
  type MovimientoDetalle,
  type MovimientoFormValues,
  type Documento,
} from "~/types/cuentas-corrientes";
import { formatDateUStoES, formatCurrency } from "~/utils/formats";
import { capitalize } from "~/utils/functions";
import { LuBanknote } from "react-icons/lu";
import { useModal } from "~/context/ModalContext";
import EditMovimiento from "../modals/customs/EditMovimiento";
import { useMovimientos } from "~/hooks/useMovimientos";
import type { FileTypeActions } from "../FileInputComponent";
import { useState, useRef, useEffect } from "react";
import type {
  ExpanderComponentProps,
  TableColumn,
} from "react-data-table-component";
import { usePedido } from "~/context/PedidoContext";
import { Link } from "react-router";
import ButtonsActionsCtaCte from "./ButtonsActionsCtaCte";
import { useSociosComercial } from "~/context/SociosComercialesContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { BadgeStatusCheque } from "~/components/specials/Badges";
import { formatCuit } from "~/components/InputsForm";
const getColumns = (
  handleGetPedidoNumber: (pedidoId: string) => string,
): TableColumn<MovimientoDetalle>[] => [
  {
    name: "Fecha",
    selector: (row) => row.fecha_movimiento,
    format: (row) => formatDateUStoES(row.fecha_movimiento),
    sortable: true,
    sortFunction: (rowA, rowB) => {
      const dateA = new Date(rowA.fecha_movimiento);
      const dateB = new Date(rowB.fecha_movimiento);
      return dateA.getTime() - dateB.getTime();
    },
    filterable: true,
    filterType: "date",
  },
  {
    name: "Tipo",
    selector: (row) => capitalize(row.tipo_movimiento),
    sortable: true,
    filterable: true,
    filterType: "set",
  },
  {
    name: "Origen",
    selector: (row) => capitalize(row.origen),
    sortable: true,
    filterable: true,
    filterType: "set",
  },
  {
    name: "Medio de pago",
    selector: (row) => capitalize(row.medio_pago) || "-",
    sortable: true,
    filterable: true,
    filterType: "set",
  },
  {
    name: "Debe",
    selector: (row) => row.debe,
    format: (row) => formatCurrency(row.debe || 0),
    sortable: true,
    filterable: true,
    filterType: "number",
  },
  {
    name: "Haber",
    selector: (row) => row.haber,
    format: (row) => formatCurrency(row.haber || 0),
    sortable: true,
    filterable: true,
    filterType: "number",
  },
  {
    name: "Cheques",
    width: "95px",
    selector: (row) => row.cheques && row.cheques.length > 0,
    cell: (row) => {
      if (row.cheques && row.cheques.length > 0) {
        return (
          <div className={"flex gap-2 text-green-600 dark:text-green-400"}>
            {row.cheques?.length} <LuBanknote className="w-5 h-5" />
          </div>
        );
      } else {
        return null;
      }
    },
    sortable: true,
  },
  {
    name: "Pedido asociado",
    selector: (row) => handleGetPedidoNumber(row.pedido_id),
  },
];
export default function TableMovimientos({
  movimientos,
  clienteId,
}: {
  movimientos: MovimientoDetalle[];
  clienteId: string;
}) {
  const { socios } = useSociosComercial();
  const { getPedidoNumber } = usePedido();
  const { openModal } = useModal();
  const [files, setFiles] = useState<FileTypeActions<Documento>>({
    add: null,
    remove: null,
  });

  const filesRef = useRef(files);
  const {
    form,
    fieldArrayCheques,
    fieldArrayDocumentos,
    onUpdate,
    onAnularPago,
  } = useMovimientos();
  useEffect(() => {
    filesRef.current = files;
  }, [files]);
  const handleRowClick = (row: MovimientoDetalle) => {
    const nextFiles = {
      add: null,
      remove: null,
    } satisfies FileTypeActions<Documento>;
    setFiles(nextFiles);
    filesRef.current = nextFiles;
    const newForm = form;
    newForm.reset(row);
    openModal("form", {
      component: EditMovimiento,
      props: {
        form: newForm,
        title: "Editar movimiento",
        size: "4xl",
        fieldArrayCheques,
        fieldArrayDocumentos,
        isEfectivo:
          row.medio_pago === "efectivo" || row.medio_pago === "transferencia",
        files,
        setFiles,
        onAnularPago,
      },
      onSubmit: form.handleSubmit(handleOnUpdate),
    });
  };
  const handleOnUpdate = async (data: MovimientoFormValues) => {
    await onUpdate(data, filesRef.current);
  };
  const ExpandedRow = ({
    data: row,
  }: ExpanderComponentProps<MovimientoDetalle>) => {
    return (
      <div className="py-4 px-4 border-b border-gray-300 bg-base-100 dark:bg-base-800 text-sm font-mono">
        <div className="flex gap-2">
          <p className="font-semibold flex-1">
            Pedido asociado:{" "}
            {row.pedido_id ? (
              <Link
                title="ir al pedido"
                to={`/pedidos/${row.pedido_id}`}
                className="font-normal font-mono underline text-blue-600"
              >
                {getPedidoNumber(row.pedido_id)}
              </Link>
            ) : (
              <span className="font-normal">Sin pedido asociado</span>
            )}
          </p>
          <p className="col-span-3 font-semibold flex-2">
            Concepto:{" "}
            <span className="font-normal">
              {row.concepto || "Sin concepto"}
            </span>
          </p>
        </div>
        {row.cheques && row.cheques?.length > 0 && (
          <div className="col-span-full mt-4">
            <h6 className="font-semibold text-lg mb-2">Cheques:</h6>
            <Table>
              <colgroup>
                <col className="w-[1%]" />
                <col className="w-[1%]" />
                <col className="w-[1%]" />
                <col className="w-[18%]" />
                <col className="w-[14%]" />
                <col className="w-[1%]" />
                <col />
                <col className="w-[1%]" />
              </colgroup>
              <TableHead>
                <TableRow>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Tipo
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Banco
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Número
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Librador
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Fecha de cobro
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Importe
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Destino
                  </TableHeadCell>
                  <TableHeadCell className="bg-primary-200/70 dark:bg-primary-800/50 dark:text-white ">
                    Status
                  </TableHeadCell>
                </TableRow>
              </TableHead>
              <TableBody className="tracking-tighter">
                {row.cheques.map((cheque) => (
                  <TableRow
                    className="border-b border-dashed border-gray-400"
                    key={cheque.id}
                  >
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {cheque.tipo}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {cheque.banco}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {cheque.numero}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {cheque.es_tercero
                        ? `${cheque.librador_nombre || "-"}${
                            cheque.librador_cuit
                              ? ` · CUIT ${formatCuit(cheque.librador_cuit)}`
                              : ""
                          }`
                        : "-"}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {cheque.fecha_cobro}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {formatCurrency(cheque.importe)}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      {socios.find((soc) => soc.id === cheque.proveedor_id)
                        ?.razon_social || "-"}
                    </TableCell>
                    <TableCell className="px-4 py-2 text-base-700 dark:text-base-300">
                      <BadgeStatusCheque status={cheque.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    );
  };
  const handleGetPedidoNumber = (pedidoId: string) => {
    return getPedidoNumber(pedidoId);
  };
  const columns = getColumns(handleGetPedidoNumber);
  return (
    <TableComponent
      columns={columns}
      data={movimientos}
      isLoading={false}
      labelButton=""
      title={""}
      message={
        <ButtonsActionsCtaCte
          clienteId={clienteId}
          className="w-full sm:w-auto"
        />
      }
      scrollHeightOffset={390}
      searchKeys={["tipo_movimiento", "origen", "medio_pago"]}
      searchPlaceholder="Buscar por Tipo de movimiento, origen o medio de pago"
      onRowClicked={handleRowClick}
      expandableRows
      expandableRowsComponent={ExpandedRow}
      customNoComponentData={
        <div
          className="flex flex-col gap-4 justify-center items-center"
          style={{ minHeight: "calc(100vh - 390px" }}
        >
          <p className="text-center text-base-600 dark:text-base-300">
            No hay movimientos cargados para mostrar
          </p>
        </div>
      }
    />
  );
}
