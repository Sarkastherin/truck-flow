import { useEffect, useMemo, useState } from "react";
import type { PedidoFormValues } from "~/types/pedido";
import { Card } from "flowbite-react";
import { useCarroceriasUsadas } from "~/context/CarroceriasUsadasContext";
import { NavLink } from "react-router";
export default function CardCarroceriaUsadaAsigned({
  pedido,
}: {
  pedido: PedidoFormValues;
}) {
  const { getCarroceriaUsadaAsigned, carroceriaUsadaAsigned } =
    useCarroceriasUsadas();
  useEffect(() => {
    if (!carroceriaUsadaAsigned && pedido.carroceria_usada_id) {
      getCarroceriaUsadaAsigned(pedido.carroceria_usada_id);
    }
  }, [
    carroceriaUsadaAsigned,
    pedido.carroceria_usada_id,
    getCarroceriaUsadaAsigned,
  ]);

  const [collapse, setCollapse] = useState(true);
  const caracteristicasFields = [
    { label: "Color", value: carroceriaUsadaAsigned?.color },
    {
      label: "Marca de carrocería",
      value: carroceriaUsadaAsigned?.marca_carroceria,
    },
    {
      label: "Año de fabricación",
      value: carroceriaUsadaAsigned?.anno_fabricacion,
    },
    { label: "Material", value: carroceriaUsadaAsigned?.material },

    { label: "Largo", value: carroceriaUsadaAsigned?.largo },
    { label: "Ancho", value: carroceriaUsadaAsigned?.ancho },
    { label: "Alto", value: carroceriaUsadaAsigned?.alto },
    { label: "Altura de baranda", value: carroceriaUsadaAsigned?.alt_baranda },
    {
      label: "Puertas por lado",
      value: carroceriaUsadaAsigned?.ptas_por_lado,
    },
    {
      label: "Arcos por puerta",
      value: carroceriaUsadaAsigned?.arcos_por_puerta,
    },
    { label: "Tipo de arcos", value: carroceriaUsadaAsigned?.tipos_arcos },
    {
      label: "Puertas traseras",
      value: carroceriaUsadaAsigned?.puerta_trasera,
    },
    {
      label: "Líneas de refuerzo",
      value: carroceriaUsadaAsigned?.lineas_refuerzo,
    },
    { label: "Tipo zócalo", value: carroceriaUsadaAsigned?.tipo_zocalo },
    { label: "Tipo piso", value: carroceriaUsadaAsigned?.tipo_piso },
    {
      label: "Corte en guardabarro",
      value:
        typeof carroceriaUsadaAsigned?.corte_guardabarros === "boolean"
          ? carroceriaUsadaAsigned?.corte_guardabarros
            ? "Sí"
            : "No"
          : undefined,
    },
    {
      label: "Cumbreras",
      value:
        typeof carroceriaUsadaAsigned?.cumbreras === "boolean"
          ? carroceriaUsadaAsigned?.cumbreras
            ? "Sí"
            : "No"
          : undefined,
    },
    {
      label: "Condición",
      value: carroceriaUsadaAsigned?.condicion,
      customRender: true,
    },
    // Cuchetin
    {
      label: "Cuchetin",
      value:
        typeof carroceriaUsadaAsigned?.cuchetin === "boolean"
          ? carroceriaUsadaAsigned?.cuchetin
            ? "Sí"
            : "No"
          : undefined,
      customRender: true,
    },
    {
      label: "Medida cuchetin",
      value: carroceriaUsadaAsigned?.med_cuchetin,
      customRender: true,
    },
    {
      label: "Altura puerta cuchetin",
      value: carroceriaUsadaAsigned?.alt_pta_cuchetin,
      customRender: true,
    },
    {
      label: "Altura techo cuchetin",
      value: carroceriaUsadaAsigned?.alt_techo_cuchetin,
      customRender: true,
    },
    {
      label: "Notas cuchetin",
      value: carroceriaUsadaAsigned?.notas_cuchetin,
      customRender: true,
    },
    // Accesorios
    {
      label: "Guardabarros",
      value:
        typeof carroceriaUsadaAsigned?.guardabarros === "boolean"
          ? carroceriaUsadaAsigned?.guardabarros
            ? "Sí"
            : "No"
          : undefined,
    },
    {
      label: "Depósito agua",
      value:
        typeof carroceriaUsadaAsigned?.dep_agua === "boolean"
          ? carroceriaUsadaAsigned?.dep_agua
            ? "Sí"
            : "No"
          : undefined,
    },
    {
      label: "Ubicación depósito agua",
      value: carroceriaUsadaAsigned?.ubicacion_dep_agua,
    },
    {
      label: "Cintas reflectivas",
      value: carroceriaUsadaAsigned?.cintas_reflectivas,
    },
    // Boquillas
    { label: "Boquillas", value: carroceriaUsadaAsigned?.boquillas },
    { label: "Tipo boquillas", value: carroceriaUsadaAsigned?.tipo_boquillas },

    // Cajón herramientas
    {
      label: "Medida cajón herramientas",
      value: carroceriaUsadaAsigned?.med_cajon_herramientas,
    },
    {
      label: "Ubicación cajón herramientas",
      value: carroceriaUsadaAsigned?.ubicacion_cajon_herramientas,
    },
    // Alargues
    {
      label: "Alargue tipo 1",
      value: carroceriaUsadaAsigned?.alargue_tipo_1,
      customRender: true,
    },
    {
      label: "Cantidad alargue 1",
      value: carroceriaUsadaAsigned?.cant_alargue_1,
      customRender: true,
    },
    {
      label: "Medida alargue 1",
      value: carroceriaUsadaAsigned?.med_alargue_1,
      customRender: true,
    },
    {
      label: "Quiebre alargue 1",
      value:
        typeof carroceriaUsadaAsigned?.quiebre_alargue_1 === "boolean"
          ? carroceriaUsadaAsigned?.quiebre_alargue_1
            ? "Sí"
            : "No"
          : undefined,
      customRender: true,
    },
    {
      label: "Alargue tipo 2",
      value: carroceriaUsadaAsigned?.alargue_tipo_2,
      customRender: true,
    },
    {
      label: "Cantidad alargue 2",
      value: carroceriaUsadaAsigned?.cant_alargue_2,
      customRender: true,
    },
    {
      label: "Medida alargue 2",
      value: carroceriaUsadaAsigned?.med_alargue_2,
      customRender: true,
    },
    {
      label: "Quiebre alargue 2",
      value:
        typeof carroceriaUsadaAsigned?.quiebre_alargue_2 === "boolean"
          ? carroceriaUsadaAsigned?.quiebre_alargue_2
            ? "Sí"
            : "No"
          : undefined,
      customRender: true,
    },
    // Observaciones
    {
      label: "Observaciones",
      value: carroceriaUsadaAsigned?.notas,
      customRender: true,
    },
    // Datos del camión
    /* Larguero */
    {
      label: "Larguero",
      value: carroceriaUsadaAsigned?.tipo_larguero,
    },
    {
      label: "Medida de larguero",
      value: carroceriaUsadaAsigned?.med_larguero,
    },
    {
      label: "Marca camión",
      value: carroceriaUsadaAsigned?.marca_camion,
      customRender: true,
    },
    {
      label: "Modelo camión",
      value: carroceriaUsadaAsigned?.modelo_camion,
      customRender: true,
    },
  ];
  const InfoField = ({
    label,
    value,
  }: {
    label: string;
    value?: string | number | null;
  }) => (
    <>
      {value ? (
        <div className="flex flex-col">
          <span className="text-sm text-base-700 dark:text-base-400 font-medium mb-1">
            {label}
          </span>
          <span className="text-base-800 dark:text-base-200 text-sm">
            {String(value) ?? "-"}
          </span>
        </div>
      ) : null}
    </>
  );
  if (!carroceriaUsadaAsigned) {
    return <div>No hay carroceria cargada</div>;
  }
  return (
    <Card className="w-full mx-auto mt-4 shadow-lg border border-primary-200 bg-white dark:bg-base-800">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-4 gap-2">
        <div>
          <p className="text-xs text-primary-700 dark:text-primary-300 tracking-widest uppercase font-semibold">
            Tipo de carrozado
          </p>
          <h2 className="text-2xl font-bold text-base-700 dark:text-white">
            {carroceriaUsadaAsigned.tipo_carrozado || "-"}
          </h2>
        </div>
        <div>
          <button
            className="text-sm text-primary-700 dark:text-primary-300 underline"
            onClick={() => setCollapse(!collapse)}
          >
            {collapse ? "Mostrar" : "Ocultar"} detalles
          </button>
        </div>
      </div>
      <div className={`flex flex-col gap-4 ${collapse ? "hidden" : "block"}`}>
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 ${collapse ? "hidden" : "block"}`}
        >
          {caracteristicasFields
            .filter((field) => !field.customRender)
            .map((field) => (
              <InfoField
                key={field.label}
                label={field.label}
                value={field.value}
              />
            ))}
        </div>
        <p className="col-span-full border-t border-base-300 pt-2 text-xs tracking-widest uppercase text-base-500 dark:text-base-400 font-semibold">
          Cuchetín
        </p>
        {carroceriaUsadaAsigned.cuchetin ? null : (
          <p className="text-sm text-base-500 dark:text-base-400">
            No hay cuchetín agregado.
          </p>
        )}
        {carroceriaUsadaAsigned.cuchetin && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <InfoField
              label="Medida"
              value={`${carroceriaUsadaAsigned.med_cuchetin} mm`}
            />
            <InfoField
              label="Altura puerta"
              value={`${carroceriaUsadaAsigned.alt_pta_cuchetin} mm`}
            />
            <InfoField
              label="Altura techo"
              value={`${carroceriaUsadaAsigned.alt_techo_cuchetin} mm`}
            />
          </div>
        )}
        <p className="col-span-full border-t border-base-300 pt-2 text-xs tracking-widest uppercase text-base-500 dark:text-base-400 font-semibold">
          Alargues
        </p>
        {carroceriaUsadaAsigned.alargue_tipo_1 ||
        carroceriaUsadaAsigned.alargue_tipo_2 ? null : (
          <p className="text-sm text-base-500 dark:text-base-400">
            No hay alargues agregados.
          </p>
        )}
        {(carroceriaUsadaAsigned.alargue_tipo_1 ||
          carroceriaUsadaAsigned.alargue_tipo_2) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <InfoField
              label="Baranda a cumbrera"
              value={`${carroceriaUsadaAsigned.cant_alargue_1} x ${carroceriaUsadaAsigned.med_alargue_1} mm${carroceriaUsadaAsigned.quiebre_alargue_1 ? " (con quiebre)" : ""}`}
            />
            <InfoField
              label="Sobre cumbrera"
              value={`${carroceriaUsadaAsigned.cant_alargue_2} x ${carroceriaUsadaAsigned.med_alargue_2} mm${carroceriaUsadaAsigned.quiebre_alargue_2 ? " (con quiebre)" : ""}`}
            />
          </div>
        )}
        {carroceriaUsadaAsigned.condicion && (
          <div className="col-span-full">
            {/* Condición */}
            <InfoField
              label="Condición"
              value={carroceriaUsadaAsigned.condicion}
            />
          </div>
        )}
        {carroceriaUsadaAsigned.notas && (
          <div className="col-span-full">
            {/* Observaciones */}
            <InfoField
              label="Observaciones"
              value={carroceriaUsadaAsigned.notas}
            />
          </div>
        )}
        <p className="border-t border-base-300 pt-2 text-xs tracking-widest uppercase text-base-500 dark:text-base-400 font-semibold">
          Datos del camión donde estaba instalada:
        </p>
        {carroceriaUsadaAsigned.marca_camion ||
        carroceriaUsadaAsigned.modelo_camion ? null : (
          <p className="text-sm text-base-500 dark:text-base-400">
            No hay datos del camión donde estaba instalada esta carrocería.
          </p>
        )}
        {(carroceriaUsadaAsigned.marca_camion ||
          carroceriaUsadaAsigned.modelo_camion) && (
          <div className="grid grid-cols-3 gap-2">
            <InfoField
              label="Marca camión"
              value={carroceriaUsadaAsigned.marca_camion}
            />
            <InfoField
              label="Modelo camión"
              value={carroceriaUsadaAsigned.modelo_camion}
            />
          </div>
        )}
        <NavLink
          to={`/carrocerias-usadas/${carroceriaUsadaAsigned.id}`}
          className="mt-4 inline-block text-sm text-primary-700 dark:text-primary-300 underline"
        >
          Ir al registro de esta carrocería usada
        </NavLink>
      </div>
    </Card>
  );
}
