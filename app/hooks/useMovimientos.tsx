import { useForm, useFieldArray } from "react-hook-form";
import type { FileTypeActions } from "~/components/FileInputComponent";
import { useAdministracion } from "~/context/AdministracionContext";
import { useModal } from "~/context/ModalContext";
import { findChequeConflicto } from "~/utils/chequeDupes";
import type {
  MovimientoFormValues,
  MovimientoDetalle,
  Documento,
} from "~/types/cuentas-corrientes";
export const useMovimientos = () => {
  const {
    createMovimiento,
    updateMovimientoAndDocumentos,
    findChequeDuplicado,
    anularPago,
  } = useAdministracion();
  const { setMessageForm, setStepForm } = useModal();
  const form = useForm<MovimientoFormValues>({
    defaultValues: {
      cliente_id: "",
      fecha_movimiento: new Date().toISOString().split("T")[0],
      tipo_movimiento: "",
      origen: "manual",
      medio_pago: "",
      debe: undefined,
      haber: undefined,
      cheques: [],
      documentos: [],
    },
  });
  const fieldArrayCheques = useFieldArray({
    control: form.control,
    name: "cheques",
  });
  const fieldArrayDocumentos = useFieldArray({
    control: form.control,
    name: "documentos",
  });
  const onCreate = async (
    data: MovimientoFormValues,
    files: FileList | null,
  ) => {
    if (data.origen === "cheque") {
      if (data.cheques.some((c) => c.numero === undefined || !Number(c.numero))) {
        setMessageForm("Error: Número de cheque inválido");
        setStepForm("error");
        return;
      }
      for (let i = 0; i < data.cheques.length; i++) {
        const otros = data.cheques.filter((_, idx) => idx !== i);
        const conflicto = findChequeConflicto(data.cheques[i], otros);
        if (conflicto?.level === "exacto") {
          setMessageForm(
            `Error: Cheque N° ${data.cheques[i].numero} duplicado en este movimiento`,
          );
          setStepForm("error");
          return;
        }
      }
      for (const cheque of data.cheques) {
        const conflicto = findChequeDuplicado({
          ...cheque,
          cliente_id: data.cliente_id,
        });
        if (conflicto?.level === "exacto") {
          setMessageForm(
            `Error: El cheque N° ${cheque.numero} ya está registrado${
              conflicto.existing.cliente?.razon_social
                ? ` a nombre de ${conflicto.existing.cliente.razon_social}`
                : ""
            }`,
          );
          setStepForm("error");
          return;
        }
      }
    }
    const result = await createMovimiento(data as MovimientoDetalle, files);
    if (!result.success) {
      setMessageForm(result.message || "Error al crear el movimiento");
      setStepForm("error");
      return;
    }
    setMessageForm(result.message || "Movimiento creado exitosamente");
    setStepForm("success");
    return result.data;
  };
  const onUpdate = async (
    data: MovimientoFormValues,
    files: FileTypeActions<Documento>,
  ) => {
    const result = await updateMovimientoAndDocumentos(
      data as MovimientoDetalle,
      form.formState.dirtyFields,
      files,
    );
    if (!result.success) {
      setMessageForm(result.message || "Error al actualizar el movimiento");
      setStepForm("error");
      return;
    }
    setMessageForm(result.message || "Movimiento actualizado exitosamente");
    setStepForm("success");
  };
  const onAnularPago = async (
    movimientoId: string,
    fechaAnulacion: string,
    motivo: string,
    cliente_id: string,
    monto: number,
  ) => {
    const result = await anularPago(
      movimientoId,
      fechaAnulacion,
      motivo,
      cliente_id,
      monto,
    );
    if (!result.success) {
      setMessageForm(result.message || "Error al anular el pago");
      setStepForm("error");
      return;
    }
    setMessageForm(result.message || "Pago anulado exitosamente");
    setStepForm("success");
  };
  return { form, fieldArrayCheques, fieldArrayDocumentos, onCreate, onUpdate, onAnularPago };
};
