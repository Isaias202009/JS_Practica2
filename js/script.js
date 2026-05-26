//el punto de partida de este programa es el boton calcular precios

//1.Controlamos el boton de calcular precios usando JS
const btnCalcular = document.getElementById("btnCalcular");

//2. Agregamos un "Event Listener" al boton para controlar lo que suecede cuando el usuario haga click en el.
btnCalcular.addEventListener("click",function(e){
    
    //3. Evitamos que el formulario se envie y se recargue la pagina
    e.preventDefault();//El form no se manda

    //4. Obtenemos los valores ingresados por el usuario
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value) || 0;
    const cantidad = parseInt(document.getElementById("cantidad").value) || 0;
    const descuento = parseFloat(document.getElementById("descuento").value) || 0;
    const opcionIVA = document.getElementById("iva").value;

    let valorIva;
    //5. Obtener valor de IVA
    if(opcionIVA==1){
        valorIva =13; //iva del 13%
    }else{
        valorIva =0; //no se aplica IVA
    }
    //6.Obtener los valores calculados
    const subtotal = precio * cantidad;

    const valorDescuento = subtotal*(descuento/100);
    const precioDescuento = subtotal-valorDescuento;

    const valordeIVA = subtotal * (valorIva/100);
    const precioConIVA= subtotal + valordeIVA

    const total = subtotal - valorDescuento + valordeIVA

    //7. Mostrar los resultados al usuario
    document.getElementById("precioOriginal").textContent = "$"+ subtotal.toFixed(2);
    document.getElementById("valorIVA").textContent = "$"+ valordeIVA.toFixed(2);
    document.getElementById("valorDescuento").textContent = "$"+ precioDescuento.toFixed(2);
    document.getElementById("precioFinal").textContent = "$"+ total.toFixed(2);

    //8. retirar la clase d-none para mostrar el div de resultados
    document.getElementById("resultado").classList.remove("d-none");
});