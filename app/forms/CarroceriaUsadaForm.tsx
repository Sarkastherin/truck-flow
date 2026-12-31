import { set, useForm } from "react-hook-form";
import type { CarroceriaUsadaData } from "~/types/carroceria-usada";
import {
  Accordion,
  AccordionContent,
  AccordionPanel,
  AccordionTitle,
  Badge,
  Button,
  Card,
} from "flowbite-react";
import {
  Input,
  InputNumberIcon,
  Textarea,
  CurrencyInput,
  ToggleSwitch,
  Select,
  InputGroupWithIcon,
  MorphingInput,
} from "~/components/InputsForm";
import {
  LuRuler,
  LuBanknote,
  LuPencil,
  LuTrash2,
  LuX,
  LuCheck,
} from "react-icons/lu";
import CuchetinForm from "~/forms/CuchetinForm";
import AlarguesForm from "~/forms/AlarguesForm";
import AccesoriosForm from "~/forms/AccesoriosForm";
import { BsCalendar2Week } from "react-icons/bs";
import { SocioComponentForm } from "~/components/specials/SocioComponent";
import type { SocioComercial } from "~/types/socios";
import { useCarroceriasUsadas } from "~/context/CarroceriasUsadasContext";
import { useModal } from "~/context/ModalContext";
import { useNavigate } from "react-router";
import { formatCurrency, formatDateUStoES } from "~/utils/formats";
import { useFormNavigationBlock } from "~/hooks/useFormNavigationBlock";
import { usePedido } from "~/context/PedidoContext";
import ImageGallery from "react-image-gallery";
import type { GalleryItem } from "react-image-gallery";
import ImageFileComponent from "~/components/ImageFileComponent";
import type { dataToPayload } from "~/components/ImageFileComponent";
import {
  deleteImages,
  isCloudinarySuccess,
  type DeleteImageItemStatus,
} from "~/backend/Cloudinary/cloudinary";
import type { Fotos } from "~/types/carroceria-usada";
import { BadgeStatusCarroceriaUsada } from "~/components/specials/Badges";
import {
  materialOptions,
  anchoOptionsExt,
  arcosOptions,
  lineasRefOptions,
  pisoOptions,
  tiposArcosOptions,
  zocaloOptions,
} from "~/types/pedido";
import { useState } from "react";
import { useConfiguracion } from "~/context/ConfiguracionesContext";
import { useSociosComercial } from "~/context/SociosComercialesContext";
import InfoFieldsComponent from "~/components/InfoFieldsComponent";
type FormValues = Omit<
  CarroceriaUsadaData,
  "id" | "created_at" | "updated_at"
> & {
  id?: string;
  active?: boolean;
  created_at?: string;
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
};

export default function NuevaCarroceriaUsada({ data }: { data?: FormValues }) {
  const { clientes } = useSociosComercial();
  const { createNewCarroceriaUsada, updateCarroceriaUsadaBase, CUDFotos } =
    useCarroceriasUsadas();
  const { getPedidosData } = usePedido();
  const { openModal } = useModal();
  const navigate = useNavigate();
  const { carrozadosOptions, puertasOptions } = useConfiguracion();
  const {
    handleSubmit,
    register,
    watch,
    setValue,
    getValues,
    control,
    formState: { errors, dirtyFields, isDirty, isSubmitSuccessful },
  } = useForm<FormValues>({
    defaultValues: data || {
      duenno: null,
      duenno_id: "",
      fecha_recepcion: "",
      precio_lista: undefined,
      tasacion: undefined,
      marca_carroceria: "",
      status: "disponible",
      tipo_carrozado: "",
      material: "",
      largo: undefined,
      ancho: undefined,
      alto: undefined,
      alt_baranda: undefined,
      ptas_por_lado: undefined,
      arcos_por_puerta: "",
      tipos_arcos: "",
      puerta_trasera: "",
      lineas_refuerzo: "",
      tipo_zocalo: "",
      tipo_piso: "",
      corte_guardabarros: false,
      cumbreras: false,
      notas: "",
      /* Datos del camión */
      tipo_larguero: undefined,
      med_larguero: undefined,
      marca_camion: "",
      modelo_camion: "",
      /* Cuchetin */
      cuchetin: false,
      med_cuchetin: undefined,
      alt_pta_cuchetin: undefined,
      alt_techo_cuchetin: undefined,
      notas_cuchetin: "",
      /* Accesorios */
      luces: undefined,
      guardabarros: false,
      dep_agua: false,
      ubicacion_dep_agua: "",
      cintas_reflectivas: "",
      /* Accesorios - Boquillas */
      boquillas: undefined,
      tipo_boquillas: "",
      /* Accesorios - Cajon de herramientas */
      med_cajon_herramientas: undefined,
      ubicacion_cajon_herramientas: "",
      /* Alargue */
      alargue_tipo_1: "",
      cant_alargue_1: undefined,
      med_alargue_1: undefined,
      quiebre_alargue_1: false,
      alargue_tipo_2: "",
      cant_alargue_2: undefined,
      med_alargue_2: undefined,
      quiebre_alargue_2: false,
    },
  });
  const isEditMode = Boolean(watch("id"));
  const onSubmit = async (data: FormValues) => {
    openModal("loading", { message: "Guardando carrocería usada..." });
    const { duenno, ...carroceriaData } = data;
    try {
      if (isEditMode) {
        const { duenno, ...dirtyFieldsData } = dirtyFields;
        const hasdirtyFields = Object.keys(dirtyFields).length > 0;
        if (!hasdirtyFields) {
          openModal("info", {
            message: "No se han realizado cambios para guardar",
          });
          return;
        }
        const { error } = await updateCarroceriaUsadaBase(
          carroceriaData as CarroceriaUsadaData,
          dirtyFieldsData,
        );
        if (error) {
          throw new Error("Error al actualizar la carrocería usada: " + error);
        }
        if (data.status === "vendida") {
          await getPedidosData();
        }
        openModal("success", {
          message: "Carrocería usada actualizada con éxito",
        });
      } else {
        const { error, success } = await createNewCarroceriaUsada(
          carroceriaData as CarroceriaUsadaData,
        );
        if (error) {
          throw new Error("Error al crear la carrocería usada: " + error);
        }
        if (success) {
          openModal("success", {
            props: {
              title: "Carrocería usada guardada",
              message: "Carrocería usada guardada con éxito.",
              onClose: () => {
                navigate("/carrocerias-usadas");
              },
            },
          });
        }
      }
    } catch (error) {
      console.error("Error al guardar la carrocería usada:", error);
      openModal("error", {
        message:
          "Hubo un error al guardar la carrocería usada. Por favor, inténtalo de nuevo.",
      });
    }
  };
  const guardaBarrosEnabled = watch("corte_guardabarros");
  useFormNavigationBlock<FormValues>({
    isDirty,
    isSubmitSuccessful,
    dirtyFields,
  });
  const InfoField = ({
    label,
    value,
  }: {
    label: string;
    value?: string | number;
  }) => (
    <div className="flex flex-col">
      <span className="text-xs text-base-500 dark:text-base-400 tracking-widest uppercase mb-1">
        {label}
      </span>
      <span className="text-sm font-medium text-base-600 dark:text-base-300">
        {value || "-"}
      </span>
    </div>
  );

  const [isEditingPhotos, setIsEditingPhotos] = useState(false);
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());

  const images: GalleryItem[] =
    data?.fotos?.map((foto) => ({
      original: foto.url,
      thumbnail: foto.url,
    })) || [];
  const onUpload = async (data: dataToPayload[]) => {
    if (!data || data.length === 0) return;
    openModal("loading", {
      props: {
        title: "Subiendo imágenes",
        message:
          "Las imágenes se están guardando en el servidor, por favor espera.",
      },
    });
    const newData = data.map((item) => ({
      ...item,
      carroceria_usada_id: watch("id")!,
    }));
    const result = await CUDFotos(newData as Fotos[], []);
    if (!result.success) {
      openModal("error", {
        message:
          "Hubo un error al subir las fotos. Por favor, inténtalo de nuevo.",
      });
    } else {
      openModal("success", {
        message: "Fotos subidas con éxito",
      });
    }
  };

  const togglePhotoSelection = (fotoId: string) => {
    setSelectedPhotos((prev) => {
      const next = new Set(prev);
      if (next.has(fotoId)) {
        next.delete(fotoId);
      } else {
        next.add(fotoId);
      }
      return next;
    });
  };

  const onDeleteSelected = async () => {
    if (selectedPhotos.size === 0) return;

    const confirmMessage = `¿Eliminar ${selectedPhotos.size} imagen(es) seleccionada(s)?`;
    if (!window.confirm(confirmMessage)) return;

    openModal("loading", {
      props: {
        title: "Eliminando imágenes",
        message: "Las imágenes se están eliminando, por favor espera.",
      },
    });

    const fotos = data?.fotos || [];
    const fotosToDelete = fotos.filter((f) => selectedPhotos.has(f.id));

    try {
      const response = await deleteImages(
        fotosToDelete.map((foto) => ({
          public_id: foto.public_id,
          carroceria_usada_id: foto.carroceria_usada_id,
        })),
      );

      const statusByPublicId = new Map(
        response.results.map((result) => [result.public_id, result.status]),
      );

      const okFotos = fotosToDelete.filter((foto) =>
        isCloudinarySuccess(
          (statusByPublicId.get(foto.public_id) ??
            "not_processed") as DeleteImageItemStatus,
        ),
      );
      const okIds = okFotos.map((foto) => foto.id);
      const failedFotos = fotosToDelete.filter(
        (foto) => !okFotos.includes(foto),
      );

      let sheetFailed = false;
      if (okIds.length > 0) {
        const sheetResult = await CUDFotos([], okIds);
        sheetFailed = !sheetResult.success;
      }

      const countByStatus = (status: DeleteImageItemStatus) =>
        response.results.filter((result) => result.status === status).length;

      const parts: string[] = [];
      if (okIds.length > 0 && !sheetFailed) {
        parts.push(`${okIds.length} imagen(es) eliminada(s) con éxito.`);
      }
      if (okIds.length > 0 && sheetFailed) {
        parts.push(
          `${okIds.length} imagen(es) eliminadas de Cloudinary, pero no se pudo actualizar la hoja. Recargá e intentá limpiar de nuevo.`,
        );
      }

      const statusLabels: Array<[DeleteImageItemStatus, string]> = [
        ["not_registered", "no registradas en la hoja"],
        ["wrong_carroceria", "pertenecen a otra carrocería"],
        ["ambiguous_record", "con registros duplicados/inconsistentes"],
        ["cloudinary_error", "con error de Cloudinary"],
        ["not_processed", "no procesadas (tiempo agotado)"],
        [
          "timeout",
          "interrumpidas (estado desconocido; no se limpia la hoja; reintentar)",
        ],
      ];
      for (const [status, label] of statusLabels) {
        const count = countByStatus(status);
        if (count > 0) {
          parts.push(`${count} ${label}.`);
        }
      }

      if (parts.length === 0) {
        parts.push("No se pudo eliminar ninguna imagen.");
      }

      const hasFailures = failedFotos.length > 0 || sheetFailed;
      const allCleared =
        !hasFailures && okFotos.length === fotosToDelete.length;

      if (hasFailures) {
        // Conservar solo las fallidas en la selección para reintento.
        const failedIds = new Set(failedFotos.map((foto) => foto.id));
        setSelectedPhotos(failedIds);
        openModal("error", {
          message: parts.join(" "),
        });
        return;
      }

      openModal("success", {
        message: parts.join(" "),
      });
      if (allCleared) {
        setSelectedPhotos(new Set());
        setIsEditingPhotos(false);
      }
    } catch (error) {
      console.warn("Error eliminando imágenes:", error);
      openModal("error", {
        message:
          error instanceof Error
            ? error.message
            : "Error al eliminar las imágenes.",
      });
    }
  };

  return (
    <>
      {isEditMode && (
        <Card className="w-full mb-4">
          <div className="flex justify-between items-center md:items-end mb-4 gap-4">
            <div>
              <p className="text-sm text-base-500 dark:text-base-400 tracking-widest uppercase">
                Tipo de carrozado
              </p>
              <h2 className="text-lg sm:text-xl font-semibold text-base-600 dark:text-white">
                {data?.tipo_carrozado}
              </h2>
            </div>
            <div className="flex flex-col items-end gap-2">
              {isEditingPhotos ? (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    color="failure"
                    outline
                    onClick={onDeleteSelected}
                    disabled={selectedPhotos.size === 0}
                  >
                    <LuTrash2 className="size-4 mr-1" />
                    Eliminar ({selectedPhotos.size})
                  </Button>
                  <Button
                    size="sm"
                    color="gray"
                    outline
                    onClick={() => {
                      setIsEditingPhotos(false);
                      setSelectedPhotos(new Set());
                    }}
                  >
                    <LuX className="size-4 mr-1" />
                    Cancelar
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <ImageFileComponent onUpload={onUpload} />
                    {data?.fotos && data.fotos.length > 0 && (
                      <Button
                        size="sm"
                        className="rounded-full px-2 py-2 md:px-4 justify-center items-center gap-2"
                        color="light"
                        outline
                        onClick={() => setIsEditingPhotos(true)}
                      >
                        <LuPencil className="size-4" />
                        <span className="hidden md:block">Editar fotos</span>
                      </Button>
                    )}
                  </div>
                  <BadgeStatusCarroceriaUsada status={data?.status || "-"} />
                </>
              )}
            </div>
          </div>
          {/* Carrusel de fotos */}

          {data?.fotos && data.fotos.length > 0 && (
            <div className="max-w-2xl mx-auto rounded-lg mb-6">
              {isEditingPhotos ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {data.fotos.map((foto) => (
                    <div
                      key={foto.id}
                      className="relative cursor-pointer group"
                      onClick={() => togglePhotoSelection(foto.id)}
                    >
                      <img
                        src={foto.url}
                        alt={foto.public_id || ""}
                        className={`w-full h-32 object-cover rounded-lg transition-all ${
                          selectedPhotos.has(foto.id)
                            ? "ring-4 ring-red-500 opacity-70"
                            : "ring-2 ring-transparent hover:ring-base-300"
                        }`}
                      />
                      <div
                        className={`absolute top-2 left-2 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          selectedPhotos.has(foto.id)
                            ? "bg-red-500 border-red-500"
                            : "bg-white/80 border-base-400"
                        }`}
                      >
                        {selectedPhotos.has(foto.id) && (
                          <LuCheck className="text-white size-3" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <ImageGallery
                  items={images}
                  showBullets={true}
                  showPlayButton={false}
                />
              )}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t pt-4 border-base-300">
            <InfoField label="Color" value={data?.color} />
            <InfoField label="Precio lista" value={formatCurrency(data?.precio_lista || 0)} />
            <InfoField
              label="Propietario anterior"
              value={data?.duenno?.razon_social}
            />
            <InfoField
              label="Fecha de recepción"
              value={
                data?.fecha_recepcion
                  ? formatDateUStoES(data.fecha_recepcion)
                  : "-"
              }
            />
            <InfoField
              label="Marca de carrocería"
              value={data?.marca_carroceria}
            />
            <InfoField
              label="Año de fabricación"
              value={data?.anno_fabricacion || "-"}
            />
          </div>
          {/* datos de préstamo */}
          {data?.status === "prestada" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t pt-4 border-base-300">
              <p className="col-span-full text-base-500 dark:text-base-400 tracking-widest uppercase text-xs">
                Datos de préstamo
              </p>
              <InfoField
                label="Cliente"
                value={
                  clientes.find(
                    (cliente) => cliente.id === data?.prestamo?.cliente_id,
                  )?.razon_social || "-"
                }
              />
              <InfoField
                label="Fecha de préstamo"
                value={
                  data?.prestamo?.fecha_prestamo
                    ? formatDateUStoES(data.prestamo.fecha_prestamo)
                    : "-"
                }
              />
              <InfoField
                label="Fecha de devolución"
                value={
                  data?.prestamo?.fecha_devolucion_estimada
                    ? formatDateUStoES(data.prestamo.fecha_devolucion_estimada)
                    : "-"
                }
              />
            </div>
          )}
        </Card>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-6">
        <Accordion alwaysOpen>
          <AccordionPanel>
            <AccordionTitle>Datos principales de la toma</AccordionTitle>
            <AccordionContent>
              <fieldset className="grid grid-cols-1 md:grid-cols-4 gap-y-4 gap-x-2">
                <div className="col-span-1 md:col-span-2">
                  <input
                    type="hidden"
                    {...register("duenno_id", {
                      required: "El propietario anterior es requerido",
                    })}
                  />
                  <SocioComponentForm
                    tipoSocio="cliente"
                    customLabel="Propietario anterior"
                    error={errors.duenno_id?.message}
                    value={watch(`duenno.razon_social`) || ""}
                    onSelect={(duenno: SocioComercial) => {
                      setValue("duenno_id", duenno.id, { shouldDirty: true });
                      setValue("duenno", duenno, { shouldDirty: true });
                    }}
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <MorphingInput
                    label="Carrozado"
                    name="tipo_carrozado"
                    control={control}
                    options={carrozadosOptions.map((tipo) => ({
                      value: tipo.label,
                      label: tipo.label,
                    }))}
                    error={errors.tipo_carrozado?.message}
                    requiredField
                  />
                </div>
                <Input
                  type="date"
                  label="Fecha de recepción"
                  {...register("fecha_recepcion")}
                />
                <CurrencyInput
                  label="Tasación"
                  name="tasacion"
                  control={control}
                  rules={{
                    required: "Este campo es requerido",
                    min: {
                      value: 0.01,
                      message: "La tasación debe ser mayor a cero",
                    },
                  }}
                  error={errors.tasacion?.message}
                  requiredField={true}
                  placeholder="$ 0,00"
                  icon={LuBanknote}
                  currencySymbol="$"
                  locale="es-AR"
                />
                <CurrencyInput
                  label="Precio lista"
                  name="precio_lista"
                  control={control}
                  placeholder="$ 0,00"
                  icon={LuBanknote}
                  currencySymbol="$"
                  locale="es-AR"
                />

                <Input
                  label="Marca de carrocería"
                  {...register("marca_carroceria", {
                    required: "La marca de carrocería es requerida",
                  })}
                  placeholder="Ej: Hermann, Gross, Sola y Brusa, etc."
                  requiredField
                  error={errors.marca_carroceria?.message}
                />
                <InputNumberIcon
                  label="Año de fabricación"
                  placeholder="Ej: 2019"
                  {...register("anno_fabricacion", {
                    required: "El año de fabricación es requerido",
                  })}
                  icon={BsCalendar2Week}
                  requiredField
                  error={errors.anno_fabricacion?.message}
                />
                <Select
                  label="Larguero"
                  {...register("tipo_larguero")}
                  options={[
                    { value: "recto", label: "Recto" },
                    { value: "curvo", label: "Curvo" },
                  ]}
                />
                <InputGroupWithIcon
                  type="text"
                  placeholder="Ingrese un valor"
                  label="Med Larguero (mm)"
                  {...register("med_larguero")}
                  icon={LuRuler}
                />

                <div className="md:col-span-4 mt-4 border-t pt-4 border-base-300">
                  <h6 className="mb-2 font-semibold tracking-widest uppercase text-base-500 text-sm">
                    Datos del camión donde estaba instalada
                  </h6>
                  <div className="grid md:grid-cols-3 gap-2">
                    {/* Larguero */}
                    <Input
                      label="Marca"
                      placeholder="Ej: Scania, Volvo, Mercedes, etc."
                      {...register("marca_camion")}
                    />
                    <Input
                      label="Modelo"
                      placeholder="Ej: R 450, FH 540, Actros 2651, etc."
                      {...register("modelo_camion")}
                    />
                  </div>
                </div>
              </fieldset>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
        <Accordion alwaysOpen>
          <AccordionPanel>
            <AccordionTitle>Características y dimensiones</AccordionTitle>
            <AccordionContent>
              <fieldset className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-2 items-end">
                <div className="md:col-span-3">
                  <Input
                    label="Carrozado"
                    value={watch("tipo_carrozado")}
                    disabled
                  />
                </div>
                <MorphingInput
                  label="Material"
                  name="material"
                  control={control}
                  options={materialOptions}
                  error={errors.material?.message}
                />
                <InputNumberIcon
                  label="Largo"
                  placeholder="Ej: 5400"
                  {...register("largo")}
                  icon={LuRuler}
                />
                <MorphingInput
                  label="Ancho"
                  name="ancho"
                  control={control}
                  options={anchoOptionsExt}
                  error={errors.ancho?.message}
                />
                <InputNumberIcon
                  label="Alto"
                  placeholder="Ej: 1700"
                  {...register("alto")}
                  icon={LuRuler}
                />
                <InputNumberIcon
                  label="Alt. baranda"
                  placeholder="Ej: 900"
                  {...register("alt_baranda")}
                  icon={LuRuler}
                />
                <InputNumberIcon
                  label="Ptas. por lado"
                  placeholder="Ej: 2"
                  {...register("ptas_por_lado")}
                  icon={LuRuler}
                />
                <MorphingInput
                  label="Arcos por puerta"
                  name="arcos_por_puerta"
                  control={control}
                  options={arcosOptions}
                  error={errors.arcos_por_puerta?.message}
                />
                <MorphingInput
                  label="Tipo de arcos"
                  name="tipos_arcos"
                  control={control}
                  options={tiposArcosOptions}
                  error={errors.tipos_arcos?.message}
                />
                <div className="col-span-1 md:col-span-2 lg:col-span-3">
                  <MorphingInput
                    label="Puerta trasera"
                    name="puerta_trasera"
                    control={control}
                    options={puertasOptions.map((puerta) => ({
                      value: puerta.label,
                      label: puerta.label,
                    }))}
                    error={errors.puerta_trasera?.message}
                  />
                </div>
                <MorphingInput
                  label="Líneas de refuerzo"
                  name="lineas_refuerzo"
                  control={control}
                  options={lineasRefOptions}
                  error={errors.lineas_refuerzo?.message}
                />
                <MorphingInput
                  label="Tipo zócalo"
                  name="tipo_zocalo"
                  control={control}
                  options={zocaloOptions}
                  error={errors.tipo_zocalo?.message}
                />
                <MorphingInput
                  label="Tipo piso"
                  name="tipo_piso"
                  control={control}
                  options={pisoOptions}
                  error={errors.tipo_piso?.message}
                />
                <div className="flex gap-4 md:col-span-2 mt-2">
                  <ToggleSwitch
                    id="corte_guardabarros"
                    label={`${guardaBarrosEnabled ? "Con corte de guardabarros" : "Sin corte de guardabarros"}`}
                    value={guardaBarrosEnabled}
                    disabled={watch("tipo_zocalo") === "gross_nuevo"}
                    onCustumChange={(checked) =>
                      setValue("corte_guardabarros", checked, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                  />
                  <ToggleSwitch
                    id="cumbreras"
                    label={`${watch("cumbreras") ? "Con cumbreras" : "Sin cumbreras"}`}
                    value={watch("cumbreras")}
                    onCustumChange={(checked) =>
                      setValue("cumbreras", checked, {
                        shouldDirty: true,
                        shouldValidate: true,
                      })
                    }
                  />
                </div>
                <div className="col-span-1 md:col-span-3 lg:col-span-4">
                  <Textarea
                    label="Color"
                    {...register("color")}
                    placeholder="Detalle el color de la carrocería usada. Ej: Bermellón con zócalo negro y puerta trasera blanca"
                  />
                </div>
                <div className="col-span-1 md:col-span-3 lg:col-span-4">
                  <Textarea
                    label="Condición"
                    {...register("condicion")}
                    placeholder="Detalle la condición de la carrocería usada. Ej: Buen estado, con algunos rayones, etc."
                  />
                </div>
              </fieldset>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
        <CuchetinForm
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          withAccordion
          isOptional
        />
        <AlarguesForm
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          withAccordion
        />
        <AccesoriosForm
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          withAccordion
          isOptional
        />
        <Textarea
          label="Observaciones"
          placeholder="Observaciones adicionales sobre el pedido"
          {...register("notas")}
        />
        {!isEditMode && <ImageFileComponent onUpload={onUpload} />}
        <InfoFieldsComponent
          created_at={getValues("created_at")}
          created_by={getValues("created_by")}
          updated_at={getValues("updated_at")}
          updated_by={getValues("updated_by")}
        />
        <div className="space-y-2">
          <Button
            type="submit"
            className="ml-auto block"
            disabled={false}
            color={"cyan"}
          >
            Guardar carrocería usada
          </Button>
        </div>
      </form>
    </>
  );
}
