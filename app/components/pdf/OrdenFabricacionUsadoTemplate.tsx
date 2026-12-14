import React from "react";
import { Document, View, Text } from "@react-pdf/renderer";
import type { Pedido } from "~/types/pedido";
import type { TipoTrabajo } from "~/types/configuraciones";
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
import { DatosPedido, DatosCamion, DatosColor } from "./commonDataTemplate";
import type { CarroceriaUsada } from "~/types/carroceria-usada";

interface OrdenFabricacionProps {
  pedidoData?: Pedido;
  responsable: string;
  carrozadoNombre: string;
  puertaTraseraNombre: string;
  colorCarrozadoNombre: string;
  colorZocaloNombre: string;
  colorLonaNombre: string;
  carroceriaAsigned: CarroceriaUsada;
  trabajosChasis: TipoTrabajo[];
}
export const OrdenFabricacionUsadoTemplate: React.FC<OrdenFabricacionProps> = ({
  pedidoData,
  carroceriaAsigned,
  responsable,
  carrozadoNombre,
  puertaTraseraNombre,
  colorCarrozadoNombre,
  colorZocaloNombre,
  colorLonaNombre,
  trabajosChasis,
}) => (
  <MultiPageTemplate title="Colocaión de Usados">
    <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DatosPedido
        pedidoData={pedidoData}
        title_responsable={"Armador"}
        responsable={responsable}
      />
      <DatosCamion pedidoData={pedidoData} toColocaion />
      {/* Modificaciones */}
      <View>
        <Subtitle>Modificaciones</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            {/* Modificaciones en Color */}
            <TitleBox title="Modificaciones en color" />
            {pedidoData?.carroceria_usada?.cambio_color ? (
              <>
                <Row>
                  <Cell
                    title="Color de carrozado"
                    value={pedidoData?.carroceria_usada?.color_carrozado || "—"}
                    isFirst
                  />
                  <Cell
                    title="Color de zócalo"
                    value={pedidoData?.carroceria_usada?.color_zocalo || "-"}
                  />
                </Row>
                <Row isLast>
                  <Cell
                    title="Observaciones"
                    value={pedidoData?.carroceria_usada?.notas_color}
                    isFirst
                  />
                </Row>
              </>
            ) : (
              <Row isLast>
                <Cell title="" value="No hay modificaiones en color" isFirst />
              </Row>
            )}
            {/* Modificaciones en larguero */}
            <TitleBox title="Modificaciones en larguero" />
            {pedidoData?.carroceria_usada?.modificar_larguero ? (
              <>
                <Row>
                  <Cell
                    title="Tipo de larguero"
                    value={pedidoData?.carroceria_usada?.tipo_larguero || "—"}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria_usada?.med_larguero || "-"}
                  />
                </Row>
                <Row isLast>
                  <Cell
                    title="Observaciones"
                    value={pedidoData?.carroceria_usada?.nota_larguero}
                    isFirst
                  />
                </Row>
              </>
            ) : (
              <Row isLast>
                <Cell
                  title=""
                  value="No hay modificaiones en laeguero"
                  isFirst
                />
              </Row>
            )}
          </Box>
        </View>
      </View>
      {/* Accesorios a incluir */}
      <View>
        <Subtitle>Accesorios a incluir</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            <TitleBox title="Cajón de herramientas" />
            <Row>
              {(pedidoData?.carroceria_usada?.med_cajon_herramientas ?? 0) >
              0 ? (
                <>
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria_usada?.med_cajon_herramientas}
                    unit="mm"
                    convertToCM
                    isFirst
                  />
                  <Cell
                    title="Ubicación"
                    value={
                      pedidoData?.carroceria_usada?.ubicacion_cajon_herramientas
                    }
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
              {(pedidoData?.carroceria_usada?.arcos_por_puerta ?? 0 > 0) ? (
                <>
                  <Cell
                    title="Arcos por puerta"
                    value={pedidoData?.carroceria_usada?.arcos_por_puerta}
                    isFirst
                  />
                  <Cell
                    title="Tipos de arcos"
                    value={pedidoData?.carroceria_usada?.tipos_arcos}
                    flex={2}
                  />
                </>
              ) : (
                <Cell title="Arcos" value="No lleva arcos" isFirst />
              )}
            </Row>
            <TitleBox title="Alargues baranda a cumbrera" />
            <Row>
              {pedidoData?.carroceria_usada?.alargue_tipo_1 ===
              "baranda a cumbrera" ? (
                <>
                  <Cell
                    title="Cantidad"
                    value={pedidoData?.carroceria_usada?.cant_alargue_1}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria_usada?.med_alargue_1}
                    unit="mm"
                    convertToCM
                  />
                  <Cell
                    title="Tipo"
                    value={
                      pedidoData?.carroceria_usada?.alargue_tipo_1 ===
                      "baranda a cumbrera"
                        ? pedidoData?.carroceria_usada?.quiebre_alargue_1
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
              {pedidoData?.carroceria_usada?.alargue_tipo_2 ===
              "sobre cumbrera" ? (
                <>
                  <Cell
                    title="Cantidad"
                    value={pedidoData?.carroceria_usada?.cant_alargue_2}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={pedidoData?.carroceria_usada?.med_alargue_2}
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
            <Row isLast>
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
      {/* Otras Modificaciones */}
      <View>
        <Subtitle>Otras Modificaciones</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            <Row isLast>
              <Cell value={pedidoData?.carroceria_usada?.modificaciones} isFirst />
            </Row>
          </Box>
        </View>
      </View>
    </View>
  </MultiPageTemplate>
);
