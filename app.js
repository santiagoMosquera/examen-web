// =========================
// Datos (arreglos)
// =========================
let vendedores = [
  { cedula:"1714616123",nombre: "Santiago", apellido: "Mosquera", ventas:10, nivel:""},
  { cedula:"1708934242",nombre: "Paúl", apellido: "Torres", ventas:12, nivel:""},
];

let vendedoresVIP = [
    { cedula:"0720304056",nombre: "Josselyn", apellido: "Pillajo", ventas:17, nivel:"oro"},
    { cedula:"1945504089",nombre: "Alexandra", apellido: "Analuisa", ventas:10, nivel:"bronce"},

];

inicializar=function(){
  pintarListaVendedores();
  pintarListaVendedoresVip();
}

pintarListaVendedores=function(){
  let cmpLista = document.getElementById("listaVendedores");
  let contenido = "<ul>";
  let LisVendedores;
  for ( let a=0; a<vendedores.length; a++){
    LisVendedores=vendedores[a];

    contenido += "<li>"
    +LisVendedores.cedula + " | "
    +LisVendedores.nombre + LisVendedores.apellido + " | Ventas: "
    +LisVendedores.ventas +
    "</li>";
  }

  contenido += "</ul>";

  cmpLista.innerHTML = contenido;
  mostrarHtmlEnDiv("contenedorIzquierda",contenido);
  TotalVentas=calcularTotalVentas();
  mostrarHtmlEnDiv("totalVentas",TotalVentas);
  mostrarHtmlEnDiv("contadorVendedores",vendedores.length);
}

pintarListaVendedoresVip=function(){
  let cmpLista = document.getElementById("listaVendedoresVip");
  let contenido = "<ul>";
  let LisVendedoresVip;
  for ( let a=0; a<vendedoresVIP.length; a++){
    LisVendedoresVip=vendedoresVIP[a];

    contenido += "<li>"
    +LisVendedoresVip.nombre + " " + LisVendedoresVip.apellido + " >> nivel: "
    +LisVendedoresVip.nivel +
    "</li>";
    
  }
  
  contenido += "</ul>";

  cmpLista.innerHTML = contenido;
  mostrarHtmlEnDiv("contenedorDerecha",contenido);
  mostrarHtmlEnDiv("contadorVendedoresVIP",vendedoresVIP.length);
}

agregarVendedor=function(vendedor){
  vendedores.push(vendedor);
  
}

agregarVendedorAction=function(){
  Cedula=recuperarTexto("txtCedula");
  Nombre=recuperarTexto("txtNombre");
  Apellido=recuperarTexto("txtApellido");
  Ventas=recuperarEntero("txtVentas");
  let existe = buscarVendedor(Cedula);
  if (existe != -1){
    alert ("Ya existe el vendedor con esa cédula, no se puede agregar");
  }else{
    let vendedor={
      cedula : Cedula,
      nombre : Nombre,
      apellido : Apellido,
      ventas : Ventas
    }
    agregarVendedor(vendedor);
    pintarListaVendedores();
    alert ("Vendedor agregado correctamente");
    limpiar();
  }
}

buscarVendedor=function(cedula){
  let posicion;
  for (let a=0; a<vendedores.length; a++){
    posicion=vendedores[a];
    if ( posicion.cedula == cedula){
      return posicion;
    }
  }
  return -1;
}

buscarVendedorPorNombres=function(nombre, apellido){
  for (let a=0; a<vendedores.length; a++){
    let posicion = vendedores[a];
    if (posicion.nombre === nombre && posicion.apellido === apellido){
      return posicion;
    }
  }
  return -1;
}


buscarVendedorAction=function(){
  Cedula=recuperarTexto("txtBuscarCedula");
  VendedorEnco=buscarVendedor(Cedula);
  if ( VendedorEnco == -1){
    mostrarHtmlEnDiv("resultadoBusqueda","El vendedor con dicha cédula no existe");
    DesahabilitarComponente("btnMover");
  }else{
    mostrarHtmlEnDiv("resultadoBusqueda",VendedorEnco.nombre + " " + VendedorEnco.apellido);
    habilitarComponente("btnMover");
  }
}
moverAction=function(){
  BusquedaCaja = recuperarTextoDiv("resultadoBusqueda");
  let partes = BusquedaCaja.split(" ");
  let nombre = partes[0];
  let apellido = partes[1];
  let EmpleadoEncontrado = buscarVendedorPorNombres(nombre, apellido);
  if (EmpleadoEncontrado != -1){
    EmpleadoEncontrado.nivel=calcularNivel(EmpleadoEncontrado.ventas);
    vendedoresVIP.push(EmpleadoEncontrado);
    for (let a=0; a<vendedores.length; a++){
      if (vendedores[a].cedula == EmpleadoEncontrado.cedula){
        vendedores.splice(a,1);
        break;
      }
    }
    pintarListaVendedores();
    pintarListaVendedoresVip();
    DesahabilitarComponente("btnMover"); 
    mostrarHtmlEnDiv("resultadoBusqueda","");
    mostrarTextoEnCaja("txtBuscarCedula","");
  }
}

calcularNivel=function(ventas){
  if (ventas>=10 && ventas<=12){
    return "bronce";
  }else if(ventas>=13 && ventas<=15){
    return "plata";
  }else if(ventas>15){
    return "oro";
  }else{
    return "";
  }
}

calcularTotalVentas = function(){
  let Total = 0; 
  let VendedorRecu;
  for (let t = 0; t < vendedores.length; t++){
    VendedorRecu = vendedores[t]; 
    Total += VendedorRecu.ventas; 
  }
  return Total; 
}

// =========================
// Búsqueda / movimiento
// =========================
function limpiarBusqueda() {
  indiceEncontrado = -1;
  btnMover.disabled = true;
  resultadoBusquedaEl.innerHTML = "<span class='muted'>Sin búsqueda aún</span>";
  telefonoBuscarEl.value = "";
}

limpiar = function(){
  mostrarTextoEnCaja("txtCedula","");
  mostrarTextoEnCaja("txtNombre","");
  mostrarTextoEnCaja("txtApellido","");
  mostrarTextoEnCaja("txtVentas","");
  mostrarTextoEnCaja("txtBuscarCedula","");
  mostrarHtmlEnDiv("resultadoBusqueda",""); 
}




