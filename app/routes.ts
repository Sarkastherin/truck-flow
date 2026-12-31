import {
  type RouteConfig,
  index,
  route,
  layout,
  prefix,
} from "@react-router/dev/routes";

export default [
  
  route("login", "routes/login.tsx"),
  layout("layouts/main.tsx", [
    //route("pdf", "routes/pdfDEV.tsx"),
    index("routes/home.tsx"),
    ...prefix("pedidos", [
      index("routes/pedidos/index.tsx"),
      route("params/:query", "routes/pedidos/$query.tsx"),
      route("nuevo", "routes/pedidos/nuevo.tsx"),
      layout("layouts/layoutPedido.tsx", [
        route(":pedidoId", "routes/pedidos/$pedidoId.tsx"),
        route("camion/:pedidoId", "routes/pedidos/$camionId.tsx"),
        route("carroceria/:pedidoId", "routes/pedidos/$carroceriaId.tsx"),
        route(
          "carroceria-usada/:pedidoId",
          "routes/pedidos/$carroceriaUsadaId.tsx",
        ),
        route(
          "trabajos-chasis/:pedidoId",
          "routes/pedidos/$trabajosChasisId.tsx",
        ),
        route(
          "datos-colocacion/:pedidoId",
          "routes/pedidos/$datosColocacionId.tsx",
        ),
        route(
          "ordenes-trabajo/:pedidoId",
          "routes/pedidos/$ordenesTrabajoId.tsx",
        ),
        route(
          "controles-calidad/:pedidoId",
          "routes/pedidos/$controlesCalidadId.tsx",
        ),
      ]),
    ]),
    ...prefix("configuraciones", [
      index("routes/configuraciones/index.tsx"),
      route(
        "socios-comerciales",
        "routes/configuraciones/socios-comerciales.tsx",
      ),
      route(
        "parametros-generales",
        "routes/configuraciones/parametros-generales.tsx",
      ),
      route("carrozados", "routes/configuraciones/carrozados.tsx"),
      layout("layouts/layoutConfgCarrozado.tsx", [
        route(
          "carrozados/valores-predefinidos/:carrozadoId",
          "routes/configuraciones/$valoresPredefinidosId.tsx",
        ),
        route(
          "carrozados/control-carrozado/:carrozadoId",
          "routes/configuraciones/$controlesCalidadId.tsx",
        ),
      ]),
      route("usuarios-roles", "routes/configuraciones/usuarios-roles.tsx"),
    ]),
    ...prefix("administracion", [
      index("routes/administracion/index.tsx"),
      route(
        "cuentas-corrientes",
        "routes/administracion/cuentas-corrientes.tsx",
      ),
      route(
        "cuentas-corrientes/:socioId",
        "routes/administracion/$cuentaCorrienteId.tsx",
      ),
      route("cheques", "routes/administracion/cheques.tsx"),
      route("cheques/:chequeId", "routes/administracion/$chequeId.tsx"),
    ]),
    ...prefix("rrhh",[
      index("routes/rrhh/index.tsx"),
      route("nomina", "routes/rrhh/nomina.tsx"),
      route("premios", "routes/rrhh/premios.tsx"),
      route("saldos", "routes/rrhh/saldos.tsx"),
      route("liquidacion/historial", "routes/rrhh/liquidacion/historial/index.tsx"),
      route(
        "liquidacion/historial/:liquidacionId",
        "routes/rrhh/liquidacion/historial/$liquidacionId.tsx",
      ),
      route("liquidacion/:liquidacionId","routes/rrhh/liquidacion/$liquidacionId.tsx")
    ]),
    ...prefix("carrocerias-usadas", [
      index("routes/carrocerias-usadas/index.tsx"),
      route(":carroceriaUsadaId", "routes/carrocerias-usadas/$carroceriaUsadaId.tsx"),
      route("nueva", "routes/carrocerias-usadas/nueva.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
