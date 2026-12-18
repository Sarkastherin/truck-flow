import { Button } from "flowbite-react";
import { LuBanknote, LuHandCoins, LuTruck } from "react-icons/lu";
import type {
  MovimientoFormValues,
  Documento,
} from "~/types/cuentas-corrientes";
import AddMovimiento from "../modals/customs/AddMovimiento";
import { useModal } from "~/context/ModalContext";
import { useMovimientos } from "~/hooks/useMovimientos";
import { useEffect, useRef, useState } from "react";
import type { FileTypeActions } from "../FileInputComponent";
import { Dropdown, DropdownItem } from "flowbite-react";
import { TbCashBanknoteMove, TbCashBanknoteMoveBack, TbArrowBackUp } from "react-icons/tb";
import { LuPlus, LuSkipBack } from "react-icons/lu";

type MovimientoModalConfig = {
  tipoMovimiento: MovimientoFormValues["tipo_movimiento"];
  medioPago?: MovimientoFormValues["medio_pago"];
  isEfectivo?: boolean;
  labelType: "Deuda"|"Nota de crédito"|"Cheque"|"Efectivo/Transferencia"| "Carrocería"|"Devolución"
};


export default function ButtonsActionsCtaCte({
  clienteId,
  className = "",
}: {
  clienteId: string;
  className?: string;
}) {
  const { openModal } = useModal();
  const [files, setFiles] = useState<FileTypeActions<Documento>>({
    add: null,
    remove: null,
  });
  const filesRef = useRef(files);
  const { form, fieldArrayCheques, fieldArrayDocumentos, onCreate } =
    useMovimientos();

  useEffect(() => {
    filesRef.current = files;
  }, [files]);

  const handleMovimientoModal = ({
    tipoMovimiento,
    medioPago,
    isEfectivo,
    labelType
  }: MovimientoModalConfig) => {
    const nextFiles = {
      add: null,
      remove: null,
    } satisfies FileTypeActions<Documento>;
    setFiles(nextFiles);
    filesRef.current = nextFiles;

    const initialCheques =
      medioPago === "cheque"
        ? [
            {
              movimiento_id: "",
              tipo: "",
              banco: "",
              numero: undefined,
              importe: undefined,
              fecha_ingreso: "",
              fecha_cobro: "",
              status: "en_cartera" as const,
              notas: "",
              es_tercero: false,
              librador_nombre: "",
              librador_cuit: "",
            },
          ]
        : [];

    form.reset({
      cliente_id: clienteId,
      fecha_movimiento: new Date().toISOString().split("T")[0],
      tipo_movimiento: tipoMovimiento,
      origen: medioPago === "cheque" ? "cheque" : "manual",
      medio_pago: medioPago ?? "",
      debe: tipoMovimiento === "deuda" ? undefined : 0,
      haber: tipoMovimiento === "deuda" ? 0 : undefined,
      cheques: initialCheques,
      documentos: [],
    });
    fieldArrayCheques.replace(initialCheques);
    fieldArrayDocumentos.replace([]);

    openModal("form", {
      component: AddMovimiento,
      props: {
        form,
        title: `Registrar ${labelType}`,
        size: "4xl",
        fieldArrayCheques,
        fieldArrayDocumentos,
        isEfectivo,
        isDevolucion: tipoMovimiento === "devolucion",
        files,
        setFiles,
        clienteId,
      },
      onSubmit: form.handleSubmit(handleOnCreate),
    });
  };
  const handleOnCreate = async (data: MovimientoFormValues) => {
    await onCreate(data, filesRef.current.add);
  };
  return (
    <Dropdown
      label={
        <span className="inline-flex items-center gap-2">
          <LuPlus className="size-4" />
          Registrar movimiento
        </span>
      }
      dismissOnClick={false}
      color={"dark"}
      className={className}
    >
      <DropdownItem
        icon={TbCashBanknoteMove}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "deuda",
            medioPago: "no_aplica",
            labelType: "Deuda"
          })
        }
      >
        Deuda
      </DropdownItem>
      <DropdownItem
        icon={TbCashBanknoteMoveBack}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "nota_credito",
            medioPago: "no_aplica",
            labelType:"Nota de crédito"
          })
        }
      >
        Nota de crédito
      </DropdownItem>
      <DropdownItem
        icon={TbArrowBackUp}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "devolucion",
            medioPago: "",
            labelType: "Devolución"
          })
        }
      >
        Devolución
      </DropdownItem>
      <DropdownItem
        icon={LuBanknote}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "pago",
            medioPago: "cheque",
            labelType: "Cheque"
          })
        }
      >
        Cheque
      </DropdownItem>
      <DropdownItem
        icon={LuHandCoins}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "pago",
            isEfectivo: true,
            labelType:"Efectivo/Transferencia"
          })
        }
      >
        {" "}
        Efectivo/Tranferencia
      </DropdownItem>
      <DropdownItem
        icon={LuTruck}
        onClick={() =>
          handleMovimientoModal({
            tipoMovimiento: "pago",
            medioPago: "carroceria_usada",
            labelType:"Carrocería"
          })
        }
      >
        Carrocería
      </DropdownItem>
    </Dropdown>
  );
}
