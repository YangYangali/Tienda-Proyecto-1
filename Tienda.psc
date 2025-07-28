Algoritmo Tienda
	Definir Peso_Total Como Real
	
	Definir Cantidad_A_Comprar Como Entero
	Definir TieneCupo Como Logico
	
	definir Producto como Real
	dimension Producto[2]
	
	Producto[1] = 500//Precio sin iva
	Producto[2] = 0.18//Peso de la manzana
	
	definir Respuesta como caracter
	Repetir 
		Limpiar Pantalla
		Escribir "Bienvenido a la tienda de manzanas"
		Escribir "Precio(Sin IVA) por unidad: ", Producto[1], "$"
		Escribir "Peso promedio de 1 manzana: ", Producto[2], "kg"
		Escribir "¿Cuantas desea comprar?"
		Escribir "Por una compra mayor igual a 50 hay un 30% de descuento"
		Leer Cantidad_A_Comprar		
	Hasta Que Cantidad_A_Comprar >= 1
	
	precio_Base = Cantidad_A_Comprar * Producto[1]
	//====================AQUI SE APLICA O NO, EL DESCUENTO POR CANTIDAD===============
	Si Cantidad_A_Comprar >= 50 Entonces
		descuento_cantidad = precio_Base * 0.3
	SiNo
		descuento_cantidad = 0
	FinSi
	//==================================================================================	
	//====================AQUI SE APLICA O NO, EL DESCUENTO POR CUPON===================
	Repetir 
		Limpiar Pantalla
		Escribir "¿Pose un cupon de descuento?(Si/No)"
		Leer Respuesta	
	Hasta Que Respuesta = "Si" o Respuesta = "No"
	
	Si Respuesta = "Si" Entonces
		descuento_cupon = precio_Base * 0.2
	SiNo
		descuento_cantidad = 0		
	FinSi	
	//=================================================================================
	//====================AQUI SE HACE EL AUMENTO POR COSTE DE ENVIO===================
	Repetir 
		Limpiar Pantalla
		Escribir "Por coste de envio a su domicilio que esta a 30 kilometros se le cobrará 200$ por kilo y 100 por kilometro, (si no acepta tendra que recoger el producto en la tienda)"
		Escribir "¿Acepta?"
		Leer Respuesta	
	Hasta Que Respuesta = "Si" o Respuesta = "No"
	
	Si Respuesta = "Si" Entonces
		costo_envío = (200 * (Cantidad_A_Comprar * Producto[2])) + (100 *30)
	SiNo
		costo_envío = 0		
	FinSi	
	//==================================================================================
	impuestos =(precio_Base + costo_envío) * 0.19
	//==================================================================================
	Escribir "===================BOLETA==================="
	Escribir "========CARGOS========== "
	Escribir "Precio Base: ", precio_Base
	Escribir "Impuestos(19%): ", impuestos
	Escribir "Coste de envio: ", costo_envío
	Escribir "TOTAL CARGOS: ", precio_Base + impuestos + costo_envío
	Escribir "========DESCUENTOS==========="
	Escribir "Descuento del cupon(20% del precio base): ", descuento_cupon
	Escribir "Descuento por cantidad(30% del precio base): ", descuento_cantidad
	Escribir "TOTAL DESCUENTOS: ", descuento_cupon + descuento_cantidad
	Escribir "==========PRECIO FINAL============= "
	Escribir "PRECIO FINAL: ", (precio_Base + impuestos + costo_envío) - (descuento_cupon + descuento_cantidad)		

FinAlgoritmo
