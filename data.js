window.SLIDES = [
 {
  "n": 1,
  "id": "portada",
  "titulo": "Portada",
  "img": "slides/01.jpg",
  "quien": "Luis",
  "guion": "Buenos días con todos. Somos David García, Estrellita Rodríguez y Luis Gonzales, de la Escuela de Ingeniería Informática de la Universidad Nacional de Piura. Hoy les presentamos Q´UPA WASI, un Sistema de Información Gerencial asistido por visión artificial y gamificación para mejorar la gestión de residuos sólidos en nuestro campus. En pocas palabras: un tacho que reconoce lo que le echas, te premia por reciclar bien y genera datos para que la universidad tome mejores decisiones."
 },
 {
  "n": 2,
  "id": "problema",
  "titulo": "El problema",
  "img": "slides/02.jpg",
  "quien": "David",
  "guion": "Empecemos por el problema. Aplicamos una encuesta a 388 miembros de la comunidad universitaria. El 75.1 % compra a diario productos que generan residuos, como botellas, y gran parte de eso termina, o debería terminar, en los tachos. Pero el 94.8 % percibe que la infraestructura es deficiente: tachos deteriorados, saturados y sin información sobre dónde va cada residuo. Además, el personal de mantenimiento trabaja sin datos: no sabe cuándo un tacho está lleno ni cuándo está fuera de servicio, y muchas veces termina mezclando lo que la comunidad sí separó."
 },
 {
  "n": 3,
  "id": "objetivo",
  "titulo": "Objetivo",
  "img": "slides/03.jpg",
  "quien": "Estrellita",
  "guion": "Frente a esto, nuestro objetivo general es diseñar y validar un sistema de información gerencial que, con visión artificial y gamificación, automatice la segregación de residuos en origen y optimice las decisiones operativas y ambientales del campus. Para que sea viable, en esta primera fase nos limitamos a dos materiales: botellas PET y papel. Nuestra hipótesis es que integrar el sistema de información con el modelo YOLO y un mecanismo de recompensas digitales automatiza la clasificación y mejora significativamente la logística de recojo."
 },
 {
  "n": 4,
  "id": "hardware",
  "titulo": "Nodo de campo",
  "img": "slides/04.jpg",
  "quien": "Luis",
  "guion": "Pasemos a la metodología. En el tacho trabaja un módulo ESP32-S3-CAM, que toma la foto del residuo y controla los sensores. Un punto importante: no confiamos solo en la cámara. Tenemos una validación física antifraude con tres celdas de carga HX711, que pesan el residuo en la compuerta y lo acumulado en cada compartimiento, y sensores infrarrojos que confirman que el residuo realmente cayó. El mismo microcontrolador mueve los servomotores que abren la compuerta y desvían el material, y guía al usuario con una pantalla OLED y un teclado para ingresar su código universitario."
 },
 {
  "n": 5,
  "id": "servidor",
  "titulo": "Servidor central",
  "img": "slides/05.jpg",
  "quien": "David",
  "guion": "El procesamiento pesado no lo hace el tacho. Lo hace un servidor central, una Raspberry Pi 5 de 8 GB, que ejecuta un modelo YOLO, una red neuronal que en tiempo real clasifica cada residuo como botella PET, papel o rechazo. Toda la comunicación entre el tacho y el servidor viaja por una red local Wi-Fi dedicada. Eso significa que no dependemos de Internet: tenemos baja latencia, autonomía y más seguridad dentro del campus."
 },
 {
  "n": 6,
  "id": "fases",
  "titulo": "Dos fases",
  "img": "slides/06.jpg",
  "quien": "Estrellita",
  "guion": "Para no quedarnos en un prototipo más, dividimos el desarrollo en dos fases. Primero, un prototipo de laboratorio, donde validamos que la cámara capture y envíe la imagen, que el modelo reconozca bien PET y papel, y que sensores y servomotores respondan coordinadamente. Después, un piloto en el campus: un primer tacho real dentro de la UNP, donde mediremos cuántas personas lo usan, la tasa de acierto en condiciones reales y el volumen recolectado."
 },
 {
  "n": 7,
  "id": "sig",
  "titulo": "SIG e incentivos",
  "img": "slides/07.jpg",
  "quien": "Luis",
  "guion": "Todo esto alimenta la plataforma de información gerencial. El sistema recibe en tiempo real el porcentaje de llenado, los kilos recuperados y las incidencias, para que Servicios Generales planifique rutas de recojo según los datos y no con cronogramas a ciegas. Y aquí entra la gamificación: cuando el residuo se clasifica bien y su peso se confirma, el estudiante recibe puntos canjeables por beneficios, como descuentos en cafetines o tiendas. También incluimos un factor de arrepentimiento para quienes clasifican mal."
 },
 {
  "n": 8,
  "id": "avance",
  "titulo": "Avance",
  "img": "slides/08.jpg",
  "quien": "David",
  "guion": "¿Dónde estamos hoy? Ya tenemos el modelo de visión artificial funcionando para PET y papel. La Raspberry Pi 5 está configurada y operativa en red local. Definimos la arquitectura de conectividad sin salida a Internet. Completamos la encuesta a 388 personas y las entrevistas con actores del sector de reciclaje y valorización. Además, publicamos una landing page del proyecto y la aplicación ya está lista para recibir la telemetría del hardware."
 },
 {
  "n": 9,
  "id": "discusion",
  "titulo": "Discusión",
  "img": "slides/09.jpg",
  "quien": "Estrellita",
  "guion": "Al compararnos con otras experiencias aprendimos tres cosas. De China, donde en Shanghái la clasificación es obligatoria en cuatro categorías, vimos que el usuario necesita tiempo para aprender; por eso aquí la máquina clasifica y empezamos solo con dos materiales. De España aprendimos que hay que cerrar el ciclo: lo reciclado debe llegar a una cadena de valorización, y por eso conversamos con recicladores. Y de los prototipos latinoamericanos que se abandonaron por falta de dinero, tiempo o apoyo, aprendimos a usar hardware de bajo costo, a validar por fases y a dar datos a las autoridades para ganar su respaldo. Nuestra limitación es clara: los resultados en campo todavía se medirán en el piloto."
 },
 {
  "n": 10,
  "id": "proyeccion",
  "titulo": "Proyección",
  "img": "slides/10.jpg",
  "quien": "David",
  "guion": "Además, vemos una proyección interesante. La misma visión artificial puede llevarse a los tachos convencionales de forma sencilla y barata: basta con instalar una cámara sobre un tacho que ya existe y usar el modelo que ya entrenamos. Y si en el futuro se consigue acceso autorizado a las fotos del comedor universitario, podríamos reconocer quién deposita cada residuo y así tener trazabilidad desde el origen. Claro que esto solo se haría con el consentimiento de la comunidad y respetando la Ley de Protección de Datos Personales."
 },
 {
  "n": 11,
  "id": "conclusiones",
  "titulo": "Conclusiones",
  "img": "slides/11.jpg",
  "quien": "Luis",
  "guion": "Para concluir: limitar el alcance a PET y papel y avanzar por fases hace que la solución sea técnicamente viable y ataca las causas por las que otros prototipos fracasaron. Ya tenemos los componentes centrales listos, y la validación con peso y sensores asegura que los puntos se entreguen solo cuando el residuo se depositó correctamente. El siguiente paso es integrar el tacho con el servidor, desplegar el piloto en el campus, medir resultados reales, explorar la versión de bajo costo con trazabilidad y, con ellos, contrastar nuestra hipótesis y ampliar las categorías de residuos."
 },
 {
  "n": 12,
  "id": "gracias",
  "titulo": "Gracias",
  "img": "slides/12.jpg",
  "quien": "Todos",
  "guion": "Muchas gracias por su atención. Q´UPA WASI busca que reciclar en la universidad sea fácil, que valga la pena y que genere datos útiles. Quedamos atentos a sus preguntas y comentarios."
 }
];
