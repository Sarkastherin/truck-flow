import React from "react";
import { View, Text } from "@react-pdf/renderer";
import type { Pedido } from "~/types/pedido";
import {
  Subtitle,
  Box,
  Row,
  Cell,
  TitleBox,
  MultiPageTemplate,
} from "./pdfComponents";
import { DatosPedido, DatosCamion, DatosColor } from "./commonDataTemplate";
interface OrdenFabricacionProps {
  pedidoData?: Pedido;
  responsable: string;
  carrozadoNombre: string;
  puertaTraseraNombre: string;
  colorCarrozadoNombre: string;
  colorZocaloNombre: string;
  colorLonaNombre: string;
}
export const OrdenFabricacionTemplate: React.FC<OrdenFabricacionProps> = ({
  pedidoData,
  responsable,
  carrozadoNombre,
  puertaTraseraNombre,
  colorCarrozadoNombre,
  colorZocaloNombre,
  colorLonaNombre,
}) => (
  <MultiPageTemplate title="Pedido de Fabricación">
    <View style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <DatosPedido
        pedidoData={pedidoData}
        title_responsable={"Armador"}
        responsable={responsable}
      />
      <DatosCamion pedidoData={pedidoData} toColocaion={false} />
      {pedidoData?.camion?.marca === "scania" && (
        <View
          style={{
            fontSize: "12pt",
            fontWeight: "bold",
            border: "1px solid #444",
            padding: "8pt 10pt",
          }}
        >
          <Text>
            SCANIA V4x2 – Atención: Requiere modificación de escaleras del lado
            acompañante por interferencia con el tanque.
          </Text>
        </View>
      )}

      <View>
        <Subtitle>Detalles de la Carrocería</Subtitle>
        <View style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Box>
            <TitleBox title="Detalles generales" />
            <Row>
              <Cell
                title="Tipo de Carrocería"
                value={carrozadoNombre || "—"}
                flex={3}
                isFirst
              />
            </Row>
            <Row>
              <Cell
                title="Material"
                value={pedidoData?.carroceria?.material}
                isFirst
              />
              <Cell
                title="Espesor"
                value={pedidoData?.carroceria?.espesor_chapa}
                unit="mm"
              />
              <Cell
                title="Alto"
                value={pedidoData?.carroceria?.alto}
                unit="mm"
              />
            </Row>
            <Row>
              <Cell
                title="Largo Int."
                value={pedidoData?.carroceria?.largo_int}
                unit="mm"
                isFirst
              />
              <Cell
                title="Largo Ext."
                value={pedidoData?.carroceria?.largo_ext}
                unit="mm"
              />
              <Cell
                title="Ancho Ext."
                value={pedidoData?.carroceria?.ancho_ext}
                unit="mm"
              />
              <Cell
                title="Ancho Int."
                value={pedidoData?.carroceria?.ancho_int}
                unit="mm"
              />
            </Row>
            <Row>
              <Cell
                title="Puerta Trasera"
                value={puertaTraseraNombre || "—"}
                flex={2}
              />
            </Row>
            <Row>
              <Cell
                title="Altura baranda"
                value={pedidoData?.carroceria?.alt_baranda}
                unit="mm"
                isFirst
              />
              <Cell
                title="Puertas por lado"
                value={pedidoData?.carroceria?.ptas_por_lado}
              />
              <Cell
                title="Arcos por puerta"
                value={pedidoData?.carroceria?.arcos_por_puerta}
              />
            </Row>
            <Row>
              <Cell
                title="Tipos de arcos"
                value={pedidoData?.carroceria?.tipos_arcos.toUpperCase()}
                isFirst
              />
            </Row>
            <Row>
              <Cell
                title="Corte en guardabarros"
                value={pedidoData?.carroceria?.corte_guardabarros}
                isFirst
              />

              <Cell
                title="Cumbreras"
                value={pedidoData?.carroceria?.cumbreras}
              />
            </Row>

            <Row isLast>
              <Cell
                title="Líneas de refuerzo"
                value={pedidoData?.carroceria?.lineas_refuerzo}
                unit="líneas"
                isFirst
              />
              <Cell
                title="Tipo de Zócalo"
                value={pedidoData?.carroceria?.tipo_zocalo
                  ?.toUpperCase()
                  .split("_")
                  .join(" ")}
              />
              <Cell
                title="Tipo de piso"
                value={pedidoData?.carroceria?.tipo_piso?.toUpperCase()}
              />
            </Row>
          </Box>
          {pedidoData?.carroceria?.tipo_zocalo === "recto" && (
            <View
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                border: "1px solid #444",
                padding: "8pt 10pt",
              }}
            >
              <Text>
                ZÓCALO RECTO - Requiere refuerzo o una Paloma adicional en
                parante entre puerta lateral y cuchetin
              </Text>
            </View>
          )}
          {pedidoData?.carroceria?.tipo_zocalo === "gross_nuevo" && (
            <View
              style={{
                fontSize: "12pt",
                fontWeight: "bold",
                border: "1px solid #444",
                padding: "8pt 10pt",
              }}
            >
              <Text>
                ZÓCALO GROSS NUEVO - Requiere refuerzo o una Paloma adicional en
                parante entre puerta lateral y cuchetin
              </Text>
            </View>
          )}
          <Box>
            <TitleBox title="Cuchetín" />
            {pedidoData?.carroceria?.cuchetin ? (
              <>
                <Row>
                  <Cell
                    title="Con chuchetín"
                    value={pedidoData?.carroceria?.cuchetin ? "Sí" : "No"}
                    isFirst
                  />
                  <Cell
                    title="Medida"
                    value={
                      pedidoData?.carroceria?.med_cuchetin
                        ? pedidoData.carroceria.med_cuchetin
                        : "—"
                    }
                    unit="mm"
                  />
                  <Cell
                    title="Alto puerta"
                    value={
                      pedidoData?.carroceria?.alt_pta_cuchetin
                        ? pedidoData.carroceria.alt_pta_cuchetin
                        : "—"
                    }
                    unit="mm"
                  />
                  <Cell
                    title="Altura techo"
                    value={
                      pedidoData?.carroceria?.alt_techo_cuchetin
                        ? pedidoData.carroceria.alt_techo_cuchetin
                        : "—"
                    }
                    unit="mm"
                  />
                </Row>
                <Row isLast>
                  <Cell
                    title="Observaciones"
                    value={pedidoData?.carroceria?.notas_cuchetin}
                    isFirst
                  />
                </Row>
              </>
            ) : (
              <Row isLast>
                <Cell title="No lleva cuchetín" value={""} isFirst />
              </Row>
            )}
          </Box>
          <DatosColor
            pedidoData={pedidoData}
            colorCarrozadoNombre={colorCarrozadoNombre}
            colorZocaloNombre={colorZocaloNombre}
            colorLonaNombre={colorLonaNombre}
          />
          <Box>
            <TitleBox title="Observaciones Generales" />
            <Row isLast>
              <Cell value={pedidoData?.carroceria?.notas} isFirst />
            </Row>
          </Box>
        </View>
      </View>
    </View>
  </MultiPageTemplate>
);
