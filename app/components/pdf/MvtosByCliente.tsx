import React from "react";
import { Text, View, PDFDownloadLink } from "@react-pdf/renderer";
import type { Pedido } from "~/types/pedido";
import { MultiPageTemplate } from "./pdfComponents";
import type { CtaCte } from "~/types/cuentas-corrientes";
import { formatCuit } from "~/components/InputsForm";
import { formatCurrency, formatDateUStoES } from "~/utils/formats";
import type { Cheque } from "~/types/cuentas-corrientes";
import type { SocioComercial } from "~/types/socios";
interface OrdenFabricacionProps {
  ctaCte: CtaCte;
  socios: SocioComercial[];
  getPedidoNumber: (pedidoId: string) => string;
}
const Label = ({ children }: { children: React.ReactNode }) => (
  <Text style={{ fontSize: "11pt", color: "#4b5563" }}>{children}</Text>
);
const SaldosCell = ({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: string;
  isLast?: boolean;
}) => (
  <View
    style={{
      flex: 1,
      padding: "4pt 8pt",
      borderRight: isLast ? "none" : "1px solid #78716c",
    }}
  >
    <Text style={{ fontSize: "10pt", fontWeight: "bold", color: "#44403c" }}>
      {label}
    </Text>
    <Text>{value}</Text>
  </View>
);
const Table = ({ children }: { children: React.ReactNode }) => (
  <View
    style={{
      width: "100%",
      textTransform: "uppercase",
      border: "1px solid #9ca3af",
      marginTop: "10pt",
    }}
  >
    {children}
  </View>
);
const TableHead = ({ children }: { children: React.ReactNode }) => (
  <View style={{ backgroundColor: "#e5e5e5" }}>{children}</View>
);
const TableRowHead = ({ children }: { children: React.ReactNode }) => (
  <View style={{ display: "flex", flexDirection: "row" }}>{children}</View>
);
const TableCellHead = ({
  children,
  flex = 1,
  isLast = false,
}: {
  children: React.ReactNode;
  flex?: number;
  isLast?: boolean;
}) => (
  <Text
    style={{
      flex: flex,
      padding: "3pt 6pt",
      borderRight: isLast ? "none" : "1px solid #9ca3af",
      fontSize: "9pt",
      fontWeight: "bold",
      textAlign: "center",
    }}
  >
    {children}
  </Text>
);
const TableBody = ({ children }: { children: React.ReactNode }) => (
  <View style={{ borderTop: "1px solid #9ca3af" }}>{children}</View>
);
const TableRowBody = ({
  children,
  isLast = false,
}: {
  children?: React.ReactNode;
  isLast?: boolean;
}) => (
  <View
    style={{
      borderBottom: isLast ? "none" : "1px solid #6b7280",
      fontSize: "10pt",
    }}
  >
    {children}
  </View>
);
const TableSecondaryRow = ({ children }: { children: React.ReactNode }) => (
  <View
    style={{
      display: "flex",
      flexDirection: "row",
      borderBottom: "1px dashed #9ca3af",
    }}
  >
    {children}
  </View>
);
const TableCellBody = ({
  children,
  flex = 1,
  isLast = false,
}: {
  children: React.ReactNode;
  flex?: number;
  isLast?: boolean;
}) => (
  <Text
    style={{
      flex: flex,
      padding: "3pt 6pt",
      letterSpacing: "0.5pt",
      borderRight: isLast ? "none" : "1px dashed #9ca3af",
      fontSize: "10pt",
    }}
  >
    {children}
  </Text>
);
const TableDetailSection = ({
  children,
  pedidoAsociado,
  concepto,
  cheques,
  socios,
  getPedidoNumber
}: {
  children?: React.ReactNode;
  pedidoAsociado?: string;
  concepto?: string;
  cheques: Cheque[];
  socios: SocioComercial[];
  getPedidoNumber:(pedidoId: string) => string;
}) => (
  <View style={{ padding: "3pt 6pt" }}>
    <View style={{ display: "flex", flexDirection: "row", fontSize:"9pt" }}>
      <View style={{ display: "flex", flexDirection: "row", flex: 1 }}>
        <Text style={{ fontWeight: "bold" }}>Pedido asociado: </Text>
        <Text>{pedidoAsociado ? getPedidoNumber(pedidoAsociado) : "No aplica"}</Text>
      </View>
      <View style={{ display: "flex", flexDirection: "row", flex: 2 }}>
        <Text style={{ fontWeight: "bold" }}>Concepto: </Text>
        <Text>{concepto}</Text>
      </View>
    </View>
    {cheques && cheques.length > 0 && (
      <View>
        <Text style={{margin: "4pt 0"}}>Cheques: </Text>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            fontSize: "9pt",
            fontWeight: "bold",
            backgroundColor: "#e9d5ff",
            padding: "2pt 5pt",
          }}
        >
          <Text style={{ flex: 0.5 }}>Tipo</Text>
          <Text style={{ flex: 1 }}>Banco</Text>
          <Text style={{ flex: 0.75 }}>Número</Text>
          <Text style={{ flex: 0.75 }}>F. cobro</Text>
          <Text style={{ flex: 1 }}>Importe</Text>
          <Text style={{ flex: 1.5 }}>Destino</Text>
          <Text style={{ flex: 0.75 }}>Status</Text>
        </View>
        {cheques.map((cheq, index) => (
          <View
            style={{
              display: "flex",
              flexDirection: "row",
              fontSize: "9pt",
              padding: "2pt 5pt",
              backgroundColor: index % 2 === 0 ? "white" : "#f1f5f9",
            }}
          >
            <Text style={{ flex: 0.5 }}>{cheq.tipo}</Text>
            <Text style={{ flex: 1 }}>{cheq.banco}</Text>
            <Text style={{ flex: 0.75 }}>{cheq.numero}</Text>
            <Text style={{ flex: 0.75 }}>
              {formatDateUStoES(cheq.fecha_cobro)}
            </Text>
            <Text style={{ flex: 1 }}>{formatCurrency(cheq.importe)}</Text>
            <Text style={{ flex: 1.5 }}>
              {socios.find((soc) => soc.id === cheq.proveedor_id)?.razon_social}
            </Text>
            <Text style={{ flex: 0.75 }}>{cheq.status}</Text>
          </View>
        ))}
      </View>
    )}

    {children}
  </View>
);
export const CustomFooterTemplate = () => {
  return (
    <View
      style={{
        position: "absolute",
        bottom: 30,
        left: 20,
        right: 20,
        fontSize: "8pt",
      }}
    >
      <Text style={{ textAlign: "center" }}>
        Generado el {" "}
        {new Date().toLocaleDateString("es-AR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        })}
      </Text>
    </View>
  );
};
export const MvtoByClienteTemplate: React.FC<OrdenFabricacionProps> = ({
  ctaCte,
  socios,
  getPedidoNumber,
}) => (
  <MultiPageTemplate
    title="Balance de Cuenta Corriente"
    withFooter={true}
    customFootter={<CustomFooterTemplate />}
  >
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <View style={{}}>
        <Label>Razón social</Label>
        <Text style={{ fontSize: "14pt", fontWeight: "bold" }}>
          {ctaCte.cliente.razon_social}
        </Text>
        <Label>CUIT: {formatCuit(ctaCte.cliente.cuit_cuil)}</Label>
      </View>
      <View>
        <Label>Saldo Actual</Label>
        <Text
          style={{
            backgroundColor: "#dc2626",
            color: "white",
            fontSize: "14pt",
            fontWeight: "bold",
            borderRadius: 6,
            padding: 6,
          }}
        >
          {formatCurrency(ctaCte.debe - ctaCte.haber)}
        </Text>
      </View>
    </View>
    <View
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: "16pt",
        fontSize: "12pt",
        textTransform: "uppercase",
        border: "1px solid #78716c",
        borderRadius: 8,
      }}
    >
      <SaldosCell label="Debe" value={formatCurrency(ctaCte.debe)} />
      <SaldosCell label="Haber" value={formatCurrency(ctaCte.haber)} />
      <SaldosCell
        label="Saldo"
        value={formatCurrency(ctaCte.debe - ctaCte.haber)}
        isLast
      />
    </View>
    {/* Detalles */}
    <View style={{ marginTop: "16pt" }}>
      <Text style={{ fontSize: "14pt", fontWeight: "bold", color: "#292524" }}>
        Detalles de movimiento ({ctaCte.movimientos.length} registros)
      </Text>
      <Table>
        <TableHead>
          <TableRowHead>
            <TableCellHead>Fecha</TableCellHead>
            <TableCellHead>Tipo</TableCellHead>
            <TableCellHead>Origen</TableCellHead>
            <TableCellHead flex={1.5}>Medio de pago</TableCellHead>
            <TableCellHead isLast>Importe</TableCellHead>
          </TableRowHead>
        </TableHead>
        <TableBody>
          {ctaCte.movimientos.map((mov, index) => {
            const isLast = ctaCte.movimientos.length === index + 1;
            const pedidoNumero = getPedidoNumber(mov.pedido_id);
            return (
              <TableRowBody key={mov.id} isLast={isLast}>
                <TableSecondaryRow>
                  <TableCellBody>
                    {formatDateUStoES(mov.fecha_movimiento)}
                  </TableCellBody>
                  <TableCellBody>{mov.tipo_movimiento}</TableCellBody>
                  <TableCellBody>{mov.origen}</TableCellBody>
                  <TableCellBody flex={1.5}>
                    {mov.medio_pago === "no_aplica" ? "-" : mov.medio_pago}
                  </TableCellBody>
                  <TableCellBody isLast>
                    {mov.debe > 0
                      ? formatCurrency(mov.debe)
                      : formatCurrency(mov.haber)}
                  </TableCellBody>
                </TableSecondaryRow>
                <TableDetailSection
                  pedidoAsociado={pedidoNumero}
                  concepto={mov.concepto}
                  cheques={mov.cheques || []}
                  socios={socios}
                  getPedidoNumber={getPedidoNumber}
                ></TableDetailSection>
              </TableRowBody>
            );
          })}
        </TableBody>
      </Table>
    </View>
  </MultiPageTemplate>
);
