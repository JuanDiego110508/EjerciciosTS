/**1. Gestor de Tareas */
type EstadoTarea = "pendiente" | "en_progreso" | "finalizada";

type Tarea = {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: EstadoTarea;
};

function obtenerTareasActivas(listaTareas: Tarea[]): Tarea[] {
  return listaTareas.filter(tarea => 
    tarea.estado === "pendiente" || tarea.estado === "en_progreso"
  );
}

/**2. Transacciones */

type TipoTransaccion = "ingreso" | "egreso";

type Transaccion = {
  monto: number;
  tipo: TipoTransaccion;
  categoria: string;
};

function calcularTotales(lista: Transaccion[]) {
  let totalIngreso = 0;
  let totalEgreso = 0;

  lista.forEach(transaccion => {
    if (transaccion.tipo === "ingreso") {
      totalIngreso += transaccion.monto;
    } else {
      totalEgreso += transaccion.monto;
    }
  });

  return {
    ingreso: totalIngreso,
    egreso: totalEgreso
  };
}

/**3. Notificaciones */

type Notificacion =
  | { tipo: "sms"; numero: string; mensaje: string }
  | { tipo: "email"; correo: string; mensaje: string }
  | { tipo: "push"; dispositivo: string };

function enviarNotificacion(notificacion: Notificacion) {
  if (notificacion.tipo === "sms") {
    console.log("Enviando SMS a", notificacion.numero);
  } 
  else if (notificacion.tipo === "email") {
    console.log("Enviando Email a", notificacion.correo);
  } 
  else {
    console.log("Enviando Push a", notificacion.dispositivo);
  }
}

/**4. Validacion de formularios */

type Campo = {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
};

function validarFormulario(campos: Campo[]): string[] {
  let camposInvalidos: string[] = [];

  campos.forEach(campo => {
    if (campo.tipo === "texto") {
      if (typeof campo.valor !== "string" || campo.valor === "") {
        camposInvalidos.push(campo.nombre);
      }
    }

    if (campo.tipo === "numero") {
      if (typeof campo.valor !== "number") {
        camposInvalidos.push(campo.nombre);
      }
    }

    if (campo.tipo === "email") {
      if (
        typeof campo.valor !== "string" ||
        !campo.valor.includes("@")
      ) {
        camposInvalidos.push(campo.nombre);
      }
    }
  });

  return camposInvalidos;
}

/**5. Historial de cambios */

type Cambio = {
  tipo: "nombre" | "correo" | "password";
};

function contarCambios(listaCambios: Cambio[]) {
  let nombre = 0;
  let correo = 0;
  let password = 0;

  listaCambios.forEach(cambio => {
    if (cambio.tipo === "nombre") nombre++;
    if (cambio.tipo === "correo") correo++;
    if (cambio.tipo === "password") password++;
  });

  return { nombre, correo, password };
}

/**6. Calificaciones */

type Calificacion = {
  estudianteId: number;
  categoria: "tareas" | "quices" | "examen";
  nota: number;
};

function promedioPorCategoria(lista: Calificacion[], id: number) {
  let sumaTareas = 0, countTareas = 0;
  let sumaQuices = 0, countQuices = 0;
  let sumaExamen = 0, countExamen = 0;

  lista.forEach(calificacion => {
    if (calificacion.estudianteId === id) {
      if (calificacion.categoria === "tareas") {
        sumaTareas += calificacion.nota;
        countTareas++;
      }
      if (calificacion.categoria === "quices") {
        sumaQuices += calificacion.nota;
        countQuices++;
      }
      if (calificacion.categoria === "examen") {
        sumaExamen += calificacion.nota;
        countExamen++;
      }
    }
  });

  return {
    tareas: sumaTareas / (countTareas || 1),
    quices: sumaQuices / (countQuices || 1),
    examen: sumaExamen / (countExamen || 1)
  };
}

/**7. Stock */

type Producto = {
  nombre: string;
  cantidad: number;
  categoria: "alimentos" | "tecnologia" | "papeleria";
};

function tieneBajoStock(producto: Producto): boolean {
  if (producto.categoria === "alimentos") {
    return producto.cantidad < 20;
  }

  if (producto.categoria === "tecnologia") {
    return producto.cantidad < 5;
  }

  return producto.cantidad < 50;
}

/**8. Usuario */

type Usuario = {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
};

function filtrarUsuarios(lista: Usuario[]): Usuario[] {
  return lista.filter(usuario =>
    usuario.edad >= 18 &&
    usuario.activo &&
    usuario.rol !== "visitante"
  );
}

/**9. Conversor */

type Unidad = "cm" | "m" | "km";

function convertir(valor: number, de: Unidad, a: Unidad): number {
  let metros = 0;

  if (de === "cm") metros = valor / 100;
  if (de === "m") metros = valor;
  if (de === "km") metros = valor * 1000;

  if (a === "cm") return metros * 100;
  if (a === "m") return metros;
  return metros / 1000;
}

/**10. Pagos */

type Pago =
  | { metodo: "tarjeta"; numero: string; cvv: string }
  | { metodo: "transferencia"; banco: string; cuenta: string }
  | { metodo: "efectivo" };

function validarPago(pago: Pago): boolean {
  if (pago.metodo === "tarjeta") {
    return pago.numero !== "" && pago.cvv !== "";
  }

  if (pago.metodo === "transferencia") {
    return pago.banco !== "" && pago.cuenta !== "";
  }

  return true;
}