import { MvtoByClienteTemplate } from "~/components/pdf/MvtosByCliente";
import { PDFViewer } from "@react-pdf/renderer";
import type { Cheque, CtaCte } from "~/types/cuentas-corrientes";
import type { Route } from "./+types/pdfDEV";
import { formatCuit } from "~/components/InputsForm";
import { formatCurrency, formatDateUStoES } from "~/utils/formats";
import { useSociosComercial } from "~/context/SociosComercialesContext";
import { usePedido } from "~/context/PedidoContext";
export function meta({}: Route.MetaArgs) {
  return [{ title: "PDF" }, { name: "description", content: "Página de PDF" }];
}
export default function PDFdev() {
  const { getPedidoNumber } = usePedido();
  const { socios } = useSociosComercial();
  const ctaCte: CtaCte = {
    cliente: {
      id: "698b8949-3f88-44ee-8031-af7aa9336a22",
      created_at: "2025-11-10",
      razon_social: "TRANSPORTE Y LOGISTICA PARANA",
      cuit_cuil: "30717331806",
      nombre_contacto: "",
      email_contacto: "",
      telefono_contacto: "",
      direccion: "TIMBÚES",
      localidad_id: "",
      localidad: "",
      provincia_id: "",
      provincia: "",
      condicion_iva: "Responsable Inscripto",
      vendedor_id: "",
      notas: "",
      tipo: "cliente",
      updated_at: "",
      created_by: "",
      updated_by: "",
      active: true,
    },
    debe: 40000001,
    haber: 62000000,
    isClosed: false,
    movimientos: [
      {
        id: "c8bc4945-71d7-4d3f-8615-e4381bd36f9e",
        created_at: "2026-02-09",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-02-09",
        tipo_movimiento: "deuda",
        origen: "pedido",
        medio_pago: "no_aplica",
        referencia: "PED-0105",
        pedido_id: "",
        concepto: "Deuda generada por pedido PED-0105",
        debe: 20000000,
        haber: 0,
        created_by: "",
        updated_by: "",
        updated_at: "",
        active: true,
        cheques: [],
        documentos: [],
      },
      {
        id: "9d0aa751-5768-4bce-aeed-7af9b78ab4c4",
        created_at: "2026-02-12",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-02-12",
        tipo_movimiento: "deuda",
        origen: "pedido",
        medio_pago: "no_aplica",
        referencia: "PED-0113",
        pedido_id: "",
        concepto: "Deuda generada por pedido PED-0113",
        debe: 20000000,
        haber: 0,
        created_by: "",
        updated_by: "",
        updated_at: "",
        active: true,
        cheques: [],
        documentos: [],
      },
      {
        id: "83f06d07-fc94-42b2-b485-34fbecdb5ceb",
        created_at: "2026-02-24",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-02-24",
        tipo_movimiento: "nota_credito",
        origen: "manual",
        medio_pago: "no_aplica",
        referencia: "",
        pedido_id: "",
        concepto: "DOBLE CARGA",
        debe: 0,
        haber: 20000000,
        created_by: "",
        updated_by: "",
        updated_at: "",
        active: true,
        cheques: [],
        documentos: [],
      },
      {
        id: "560c54c0-4586-4248-8257-8c6cda6ab1b9",
        created_at: "2026-02-24",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-02-23",
        tipo_movimiento: "pago",
        origen: "cheque",
        medio_pago: "cheque",
        referencia: "",
        pedido_id: "",
        concepto: "",
        debe: 0,
        haber: 20000000,
        created_by: "",
        updated_by: "",
        updated_at: "",
        active: true,
        cheques: [
          {
            id: "fc106d5f-fd11-47c6-afc1-0f36cc892b32",
            created_at: "2026-02-24",
            movimiento_id: "560c54c0-4586-4248-8257-8c6cda6ab1b9",
            tipo: "fisico",
            banco: "CREDICOOP",
            numero: 85106907,
            importe: 5000000,
            fecha_ingreso: "2026-02-23",
            fecha_cobro: "2026-07-31",
            status: "endosado",
            fecha_deposito: "",
            fecha_acreditacion: "",
            fecha_endoso: "2026-02-24",
            proveedor_id: "429ac17a-c348-484f-86ab-bbfa656f7962",
            fecha_anulacion: "",
            motivo_anulacion: "",
            fecha_rechazo: "",
            motivo_rechazo: "",
            notas: "",
            created_by: "",
            updated_by: "",
            updated_at: "",
            active: true,
          },
          {
            id: "7ce8c1f8-fc9d-4f9c-b015-2901830b80b6",
            created_at: "2026-02-24",
            movimiento_id: "560c54c0-4586-4248-8257-8c6cda6ab1b9",
            tipo: "fisico",
            banco: "CREDICOOP",
            numero: 85106905,
            importe: 5000000,
            fecha_ingreso: "2026-02-23",
            fecha_cobro: "2026-05-31",
            status: "endosado",
            fecha_deposito: "",
            fecha_acreditacion: "",
            fecha_endoso: "2026-02-24",
            proveedor_id: "ef8dc122-dc05-476d-a2a3-78c0cc4963ec",
            fecha_anulacion: "",
            motivo_anulacion: "",
            fecha_rechazo: "",
            motivo_rechazo: "",
            notas: "",
            created_by: "",
            updated_by: "",
            updated_at: "",
            active: true,
          },
          {
            id: "163eb367-78ac-4c5a-a0b2-f4f6e0f27b65",
            created_at: "2026-02-24",
            movimiento_id: "560c54c0-4586-4248-8257-8c6cda6ab1b9",
            tipo: "fisico",
            banco: "CREDICOOP",
            numero: 85106906,
            importe: 5000000,
            fecha_ingreso: "2026-02-23",
            fecha_cobro: "2026-06-30",
            status: "endosado",
            fecha_deposito: "",
            fecha_acreditacion: "",
            fecha_endoso: "2026-02-24",
            proveedor_id: "429ac17a-c348-484f-86ab-bbfa656f7962",
            fecha_anulacion: "",
            motivo_anulacion: "",
            fecha_rechazo: "",
            motivo_rechazo: "",
            notas: "",
            created_by: "",
            updated_by: "",
            updated_at: "",
            active: true,
          },
          {
            id: "c460e0ed-106e-4c98-856a-a755d5dc92c3",
            created_at: "2026-02-24",
            movimiento_id: "560c54c0-4586-4248-8257-8c6cda6ab1b9",
            tipo: "fisico",
            banco: "CREDICOOP",
            numero: 85106908,
            importe: 5000000,
            fecha_ingreso: "2026-02-23",
            fecha_cobro: "2026-08-31",
            status: "endosado",
            fecha_deposito: "",
            fecha_acreditacion: "",
            fecha_endoso: "2026-02-25",
            proveedor_id: "03d9ddc6-9492-40b1-bce4-93efd823bb4b",
            fecha_anulacion: "",
            motivo_anulacion: "",
            fecha_rechazo: "",
            motivo_rechazo: "",
            notas: "",
            created_by: "",
            updated_by: "",
            updated_at: "",
            active: true,
          },
        ],
        documentos: [],
      },
      {
        id: "30b412c1-ea74-4216-9fc2-b15af9df1446",
        created_at: "2026-03-18",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-03-18",
        tipo_movimiento: "deuda",
        origen: "pedido",
        medio_pago: "no_aplica",
        referencia: "PED-0154",
        pedido_id: "",
        concepto: "Deuda generada por pedido PED-0154",
        debe: 1,
        haber: 0,
        created_by: "",
        updated_by: "",
        updated_at: "",
        active: true,
        cheques: [],
        documentos: [],
      },
      {
        id: "d26b0c93-7f5f-4480-9b9f-69f2dddd0302",
        created_at: "2026-08-26",
        cliente_id: "698b8949-3f88-44ee-8031-af7aa9336a22",
        fecha_movimiento: "2026-08-26",
        tipo_movimiento: "pago",
        origen: "cheque",
        medio_pago: "cheque",
        referencia: "",
        pedido_id: "",
        concepto: "",
        debe: 0,
        haber: 22000000,
        created_by: "8eb41ebb-452f-4f3d-977b-c79a2bbd3b13",
        updated_by: "8eb41ebb-452f-4f3d-977b-c79a2bbd3b13",
        updated_at: "2026-08-26",
        active: true,
        cheques: [],
        documentos: [],
      },
    ],
    active: true,
  };
  const Label = ({ children }: { children: React.ReactNode }) => (
    <p style={{ fontSize: "11pt", color: "#4b5563" }}>{children}</p>
  );
  const SaldosCell = ({ label, value }: { label: string; value: string }) => (
    <div
      style={{
        flex: 1,
        padding: "4pt 8pt",
        borderRight: "1px solid #78716c",
      }}
    >
      <p style={{ fontSize: "10pt", fontWeight: "bold", color: "#44403c" }}>
        {label}
      </p>
      <p>{value}</p>
    </div>
  );
  const Table = ({ children }: { children: React.ReactNode }) => (
    <div
      style={{
        width: "100%",
        textTransform: "uppercase",
        border: "1px solid #9ca3af",
        marginTop: "10pt",
      }}
    >
      {children}
    </div>
  );
  const TableHead = ({ children }: { children: React.ReactNode }) => (
    <div style={{ backgroundColor: "#e5e5e5" }}>{children}</div>
  );
  const TableRowHead = ({ children }: { children: React.ReactNode }) => (
    <div style={{ display: "flex", flexDirection: "row" }}>{children}</div>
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
    <div
      style={{
        flex: flex,
        padding: "3pt 6pt",
        letterSpacing: "0.5pt",
        borderRight: isLast ? "none" : "1px solid #9ca3af",
        fontSize: "9pt",
        fontWeight: "bold",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
  const TableBody = ({ children }: { children: React.ReactNode }) => (
    <div style={{ borderTop: "1px solid #9ca3af" }}>{children}</div>
  );
  const TableRowBody = ({
    children,
    isLast = false,
  }: {
    children?: React.ReactNode;
    isLast?: boolean;
  }) => (
    <div
      style={{
        borderBottom: isLast ? "none" : "1px solid #6b7280",
        fontSize: "10pt",
      }}
    >
      {children}
    </div>
  );
  const TableSecondaryRow = ({ children }: { children: React.ReactNode }) => (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        borderBottom: "1px dashed #9ca3af",
      }}
    >
      {children}
    </div>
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
    <p
      style={{
        flex: flex,
        padding: "3pt 6pt",
        letterSpacing: "0.5pt",
        borderRight: isLast ? "none" : "1px dashed #9ca3af",
        fontSize: "9pt",
      }}
    >
      {children}
    </p>
  );
  const TableDetailSection = ({
    children,
    pedidoAsociado,
    concepto,
    cheques,
  }: {
    children?: React.ReactNode;
    pedidoAsociado?: string;
    concepto?: string;
    cheques: Cheque[];
  }) => (
    <div style={{ padding: "3pt 6pt" }}>
      <div style={{ display: "flex", flexDirection: "row" }}>
        <div style={{ display: "flex", flexDirection: "row", flex: 1 }}>
          <p style={{ fontWeight: "bold" }}>Pedido asociado: </p>
          <p>{pedidoAsociado ? "PED-001" : "No aplica"}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "row", flex: 2 }}>
          <p style={{ fontWeight: "bold" }}>Concepto: </p>
          <p>{concepto}</p>
        </div>
      </div>
      {cheques && cheques.length > 0 && (
        <div>
          <p>Cheques: </p>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              fontSize: "9pt",
              fontWeight: "bold",
              backgroundColor: "#e9d5ff",
              padding: "2pt 5pt",
            }}
          >
            <p style={{ flex: 0.5 }}>Tipo</p>
            <p style={{ flex: 1 }}>Banco</p>
            <p style={{ flex: 0.75 }}>Número</p>
            <p style={{ flex: 0.75 }}>F. cobro</p>
            <p style={{ flex: 1 }}>Importe</p>
            <p style={{ flex: 1.5 }}>Destino</p>
            <p style={{ flex: 0.5 }}>Status</p>
          </div>
          {cheques.map((cheq, index) => (
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                fontSize: "9pt",
                padding: "2pt 5pt",
                backgroundColor: index % 2 === 0 ? "white" : "#f1f5f9",
              }}
            >
              <p style={{ flex: 0.5 }}>{cheq.tipo}</p>
              <p style={{ flex: 1 }}>{cheq.banco}</p>
              <p style={{ flex: 0.75 }}>{cheq.numero}</p>
              <p style={{ flex: 0.75 }}>{formatDateUStoES(cheq.fecha_cobro)}</p>
              <p style={{ flex: 1 }}>{formatCurrency(cheq.importe)}</p>
              <p style={{ flex: 1.5 }}>
                {
                  socios.find((soc) => soc.id === cheq.proveedor_id)
                    ?.razon_social
                }
              </p>
              <p style={{ flex: 0.5 }}>{cheq.status}</p>
            </div>
          ))}
        </div>
      )}

      {children}
    </div>
  );
  return (
    <>
      <main className="w-[21cm] h-[27cm] border mx-auto my-8 p-10 fontRoboto">
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{}}>
            <Label>Razón social</Label>
            <p style={{ fontSize: "14pt", fontWeight: "bold" }}>
              {ctaCte.cliente.razon_social}
            </p>
            <Label>CUIT: {formatCuit(ctaCte.cliente.cuit_cuil)}</Label>
          </div>
          <div>
            <Label>Saldo Actual</Label>
            <p
              style={{
                background: "#dc2626",
                color: "white",
                fontSize: "14pt",
                fontWeight: "bold",
                borderRadius: 6,
                padding: 6,
              }}
            >
              {formatCurrency(ctaCte.debe - ctaCte.haber)}
            </p>
          </div>
        </div>
        <div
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
          />
        </div>
        {/* Detalles */}
        <div style={{ marginTop: "16pt" }}>
          <p style={{ fontSize: "14pt", fontWeight: "bold", color: "#292524" }}>
            Detalles de movimiento ({ctaCte.movimientos.length} registros)
          </p>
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
                    ></TableDetailSection>
                  </TableRowBody>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </main>
      <PDFViewer className="w-full h-screen">
        <MvtoByClienteTemplate ctaCte={ctaCte} socios={socios||[]} getPedidoNumber={getPedidoNumber}/>
      </PDFViewer>
    </>
  );
}
