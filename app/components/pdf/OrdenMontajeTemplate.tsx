import React from "react";
import { Document, Text, View } from "@react-pdf/renderer";
import type { Pedido } from "~/types/pedido";
import {
  Subtitle,
  Box,
  Row,
  Cell,
  TitleBox,
  PageTemplate,
  HeaderTemplate,
  FooterTemplate,
  MultiPageTemplate,
} from "./pdfComponents";
import {
  DatosPedido,
  DatosCamion,
  DatosCarroceria,
} from "./commonDataTemplate";
import type { TipoTrabajo } from "~/types/configuraciones";

interface OrdenMontajeProps {
  pedidoData?: Pedido;
  responsable: string;
  carrozadoNombre: string;
  puertaTraseraNombre: string;
  colorCarrozadoNombre: string;
  colorZocaloNombre: string;
  colorLonaNombre: string;
  trabajosChasis: TipoTrabajo[];
}
export const OrdenMontajeTemplate: React.FC<OrdenMontajeProps> = ({
  pedidoData,
  responsable,
  carrozadoNombre,
  puertaTraseraNombre,
  colorCarrozadoNombre,
  colorZocaloNombre,
  colorLonaNombre,
  trabajosChasis,
}) => (
  <MultiPageTemplate title="Datos de Colocación">
    <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DatosPedido
        pedidoData={pedidoData}
        title_responsable="Montajista"
        responsable={responsable}
      />
      <DatosCamion pedidoData={pedidoData} convertToCM toColocaion />
      <DatosCarroceria
        pedidoData={pedidoData}
        responsable={responsable}
        carrozadoNombre={carrozadoNombre}
        puertaTraseraNombre={puertaTraseraNombre}
        colorCarrozadoNombre={colorCarrozadoNombre}
        colorZocaloNombre={colorZocaloNombre}
        colorLonaNombre={colorLonaNombre}
      />
      {/* Accesorios */}
      <View>
        <Subtitle>Accesorios</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            <TitleBox title="Cajón de herramientas" />
            <Row>
              {(pedidoData?.carroceria?.med_cajon_herramientas ?? 0) > 0 ? (
                <>
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria?.med_cajon_herramientas}
                    unit="mm"
                    convertToCM
                    isFirst
                  />
                  <Cell
                    title="Ubicación"
                    value={pedidoData?.carroceria?.ubicacion_cajon_herramientas}
                    flex={2}
                  />
                </>
              ) : (
                <Cell
                  title="Cajón de herramientas"
                  value="No lleva cajón de herramientas"
                  isFirst
                />
              )}
            </Row>
            <TitleBox title="Arcos" />
            <Row>
              {(pedidoData?.carroceria?.arcos_por_puerta ?? 0 > 0) ? (
                <>
                  <Cell
                    title="Arcos por puerta"
                    value={pedidoData?.carroceria?.arcos_por_puerta}
                    isFirst
                  />
                  <Cell
                    title="Tipos de arcos"
                    value={pedidoData?.carroceria?.tipos_arcos}
                    flex={2}
                  />
                </>
              ) : (
                <Cell title="Arcos" value="No lleva arcos" isFirst />
              )}
            </Row>
            <TitleBox title="Alargues baranda a cumbrera" />
            <Row>
              {pedidoData?.carroceria?.alargue_tipo_1 ===
              "baranda a cumbrera" ? (
                <>
                  <Cell
                    title="Cantidad"
                    value={pedidoData?.carroceria?.cant_alargue_1}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria?.med_alargue_1}
                    unit="mm"
                    convertToCM
                  />
                  <Cell
                    title="Tipo"
                    value={
                      pedidoData?.carroceria?.alargue_tipo_1 ===
                      "baranda a cumbrera"
                        ? pedidoData?.carroceria?.quiebre_alargue_1
                          ? "Con quiebre"
                          : "Común"
                        : "N/A"
                    }
                  />
                </>
              ) : (
                <Cell
                  title=""
                  value="No lleva alargues baranda a cumbrera"
                  isFirst
                />
              )}
            </Row>
            <TitleBox title="Alargues sobre cumbrera" />
            <Row>
              {pedidoData?.carroceria?.alargue_tipo_2 === "sobre cumbrera" ? (
                <>
                  <Cell
                    title="Cantidad"
                    value={pedidoData?.carroceria?.cant_alargue_2}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria?.med_alargue_2}
                    unit="mm"
                    convertToCM
                  />
                  <Cell
                    title="Tipo"
                    value={
                      pedidoData?.carroceria?.alargue_tipo_2 ===
                      "sobre cumbrera"
                        ? pedidoData?.carroceria?.quiebre_alargue_2
                          ? "Con quiebre"
                          : "Común"
                        : "N/A"
                    }
                  />
                </>
              ) : (
                <Cell
                  title=""
                  value="No lleva alargues sobre cumbrera"
                  isFirst
                />
              )}
            </Row>
            <TitleBox title="Boquillas" />
            <Row>
              {(pedidoData?.carroceria?.boquillas ?? 0) > 0 ? (
                <>
                  <Cell
                    title="Cantidad"
                    value={pedidoData?.carroceria?.boquillas}
                    isFirst
                  />
                  <Cell
                    title="Tipo"
                    value={pedidoData?.carroceria?.tipo_boquillas}
                  />
                  <Cell
                    title="Ubicación"
                    value={pedidoData?.carroceria?.ubic_boquillas}
                    flex={2}
                  />
                </>
              ) : (
                <Cell title="" value="No lleva boquillas" isFirst />
              )}
            </Row>
            <TitleBox title="Otros" />
            <Row>
              <Cell
                title="Depósito de agua"
                value={
                  pedidoData?.carroceria?.dep_agua
                    ? `Ubicación: ${pedidoData?.carroceria?.ubicacion_dep_agua}`
                    : "No lleva deposito de agua"
                }
                isFirst
              />
            </Row>
            <Row isLast>
              <Cell
                title="Cintas reflectivas"
                value={pedidoData?.carroceria?.cintas_reflectivas.toUpperCase()}
                isFirst
              />
              <Cell
                title="Cantidad Luces"
                value={pedidoData?.carroceria?.luces}
              />
            </Row>
          </Box>
        </View>
      </View>
      {/* Trabajos en chasis */}
      <View>
        <Subtitle>Trabajos en chasis</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            {pedidoData?.trabajo_chasis &&
            pedidoData.trabajo_chasis.length > 0 ? (
              <>
                {pedidoData?.trabajo_chasis.map((trabajo, index) => (
                  <Row
                    isLast={
                      index === (pedidoData?.trabajo_chasis?.length ?? 0) - 1
                    }
                    key={trabajo.id}
                  >
                    <Cell
                      title={`# ${index + 1}`}
                      value={
                        trabajosChasis.find(
                          (tipo) => tipo.id === trabajo.tipo_trabajo_id,
                        )?.nombre || "—"
                      }
                      isFirst
                    />
                    <Cell
                      title="Detalle"
                      value={trabajo.descripcion}
                      flex={2}
                    />
                  </Row>
                ))}
              </>
            ) : (
              <Row>
                <Cell title="" value="No lleva trabajos en chasis" isFirst />
              </Row>
            )}
          </Box>
        </View>
      </View>
      {/* Observaciones */}
      <View>
        <Subtitle>Observaciones Generales</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            <Row isLast>
              <Cell value={pedidoData?.carroceria?.notas_colocacion} isFirst />
            </Row>
          </Box>
        </View>
      </View>
      {/* NOTAS */}
      <View>
        <Subtitle>Notas de Colocación</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <View
            style={{
              fontSize: 10,
              border: "1px solid #ccc",
              borderRadius: 4,
              height: 90,
            }}
          ></View>
        </View>
      </View>
    </View>
  </MultiPageTemplate>
);
