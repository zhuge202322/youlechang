import {
  articleRecords,
  productCategoryRecords,
  productRecords,
  projectRecords,
  solutionRecords,
} from "../records.ts";
import type {
  ArticleContent,
  LocalizedContent,
  ProductContent,
  ProjectContent,
} from "./types.ts";

const productContent = {
  "modular-trampoline-play-zone": {
    name: "Zona modular de trampolines",
    category: "Saltos",
    age: "A partir de 3 años",
    venue: "Parque de trampolines y centro de juego activo",
    size: "A medida",
    description: "Un conjunto flexible de trampolines diseñado para saltos dinámicos, juegos en grupo y retos activos.",
  },
  "round-safety-trampoline": {
    name: "Trampolín circular de seguridad",
    category: "Saltos",
    age: "A partir de 3 años",
    venue: "Centro de juego interior y espacio familiar",
    size: "A medida",
    description: "Un trampolín circular cerrado que permite saltar de forma controlada en espacios familiares compactos.",
  },
  "flower-jumping-platform": {
    name: "Plataforma de salto con forma de flor",
    category: "Saltos",
    age: "A partir de 3 años",
    venue: "Centro de actividades infantiles",
    size: "A medida",
    description: "Una divertida unidad de salto con forma de flor que aporta un punto focal colorido a las zonas de juego activo.",
  },
  "trampoline-foam-pit": {
    name: "Trampolín con foso de espuma",
    category: "Saltos",
    age: "A partir de 3 años",
    venue: "Parque de aventuras e instalación deportiva",
    size: "A medida",
    description: "Una combinación de trampolín y foso de espuma creada para ofrecer distintas rutas de salto y aterrizajes suaves.",
  },
  "adventure-climbing-frame": {
    name: "Estructura de escalada de aventura",
    category: "Escalada",
    age: "A partir de 3 años",
    venue: "Parque de aventuras y centro de entrenamiento",
    size: "A medida",
    description: "Una estructura multiactividad que combina escaleras, redes y retos elevados para progresar mediante el juego de escalada.",
  },
  "rock-wall-training-station": {
    name: "Estación de entrenamiento con rocódromo",
    category: "Escalada",
    age: "A partir de 3 años",
    venue: "Escuela, club y centro de actividades",
    size: "A medida",
    description: "Una estación de escalada con presas de rocódromo y elementos de escalera para desarrollar fuerza, coordinación y confianza.",
  },
  "soft-climbing-platform": {
    name: "Plataforma blanda de escalada",
    category: "Escalada",
    age: "A partir de 3 años",
    venue: "Centro para niños pequeños y zona de juego blando",
    size: "A medida",
    description: "Una plataforma de escalada acolchada que introduce a los más pequeños en la altura, el equilibrio y el movimiento.",
  },
  "wooden-triangle-climber": {
    name: "Triángulo de escalada de madera",
    category: "Escalada",
    age: "A partir de 3 años",
    venue: "Preescolar y centro de educación infantil",
    size: "A medida",
    description: "Un triángulo compacto de madera para trepar que favorece el movimiento libre, la planificación motriz y el juego supervisado.",
  },
  "transparent-rolling-cylinder": {
    name: "Cilindro rodante transparente",
    category: "Gateo",
    age: "A partir de 3 años",
    venue: "Centro de juego interior y zona sensorial",
    size: "A medida",
    description: "Un cilindro transparente para rodar y gatear que fomenta la conciencia espacial y el movimiento coordinado.",
  },
  "inflatable-crawl-tunnel": {
    name: "Túnel inflable de gateo",
    category: "Gateo",
    age: "A partir de 3 años",
    venue: "Espacio para fiestas y centro de juego blando",
    size: "A medida",
    description: "Un túnel inflable blando para recorridos de gateo, circuitos de obstáculos y actividades imaginativas en grupo.",
  },
  "double-safety-swing": {
    name: "Columpio doble de seguridad",
    category: "Balanceo",
    age: "A partir de 3 años",
    venue: "Parque infantil interior y centro familiar",
    size: "A medida",
    description: "Un conjunto de dos columpios con asientos de apoyo para disfrutar de un movimiento cómodo y repetido.",
  },
  "tire-swing": {
    name: "Columpio de neumático",
    category: "Balanceo",
    age: "A partir de 3 años",
    venue: "Parque de aventuras y centro de actividades",
    size: "A medida",
    description: "Un columpio suspendido tipo neumático que incorpora equilibrio dinámico y juego social en distribuciones compactas.",
  },
  "unicorn-rocking-rider": {
    name: "Balancín de unicornio",
    category: "Balanceo",
    age: "A partir de 3 años",
    venue: "Centro para niños pequeños y zona de juego comercial",
    size: "A medida",
    description: "Un simpático balancín que aporta movimiento suave y un personaje imaginativo a las zonas para niños pequeños.",
  },
  "spiral-tube-slide": {
    name: "Tobogán tubular en espiral",
    category: "Deslizamiento",
    age: "A partir de 3 años",
    venue: "Parque infantil interior y parque temático",
    size: "A medida",
    description: "Un tobogán cerrado en espiral que crea un descenso más largo y envolvente dentro de estructuras de juego verticales.",
  },
  "inflatable-slide-course": {
    name: "Circuito inflable con tobogán",
    category: "Deslizamiento",
    age: "A partir de 3 años",
    venue: "Espacio para fiestas y parque de inflables",
    size: "A medida",
    description: "Un circuito blando e inflable de escaleras y tobogán, diseñado para recorridos rápidos y un alto flujo de participantes.",
  },
  "double-playground-slide": {
    name: "Tobogán doble para parque infantil",
    category: "Deslizamiento",
    age: "A partir de 3 años",
    venue: "Centro familiar y patio escolar",
    size: "A medida",
    description: "Un tobogán de dos carriles que permite jugar en paralelo y agiliza el movimiento en espacios concurridos.",
  },
  "soft-play-slide-set": {
    name: "Conjunto de tobogán de juego blando",
    category: "Deslizamiento",
    age: "A partir de 3 años",
    venue: "Centro para niños pequeños y zona de juego blando",
    size: "A medida",
    description: "Un conjunto acolchado de tobogán y escalones para practicar los primeros movimientos en entornos de juego blando supervisados.",
  },
  "square-mesh-ball-pool": {
    name: "Piscina cuadrada de bolas con malla",
    category: "Piscina de bolas",
    age: "A partir de 3 años",
    venue: "Centro de juego interior y espacio familiar",
    size: "A medida",
    description: "Una piscina cuadrada de bolas con laterales de malla visibles que facilita la supervisión y la planificación flexible del espacio.",
  },
  "padded-rectangle-ball-pool": {
    name: "Piscina rectangular acolchada de bolas",
    category: "Piscina de bolas",
    age: "A partir de 3 años",
    venue: "Centro para niños pequeños y zona de juego blando",
    size: "A medida",
    description: "Una amplia piscina acolchada de bolas diseñada para facilitar el acceso, el juego en grupo y el mantenimiento.",
  },
  "tunnel-ball-pool": {
    name: "Piscina de bolas con túnel",
    category: "Piscina de bolas",
    age: "A partir de 3 años",
    venue: "Parque infantil interior y espacio comercial",
    size: "A medida",
    description: "Una piscina circular de bolas con un túnel integrado que combina el juego sensorial con la actividad de gateo.",
  },
  "round-pop-up-ball-pool": {
    name: "Piscina circular plegable de bolas",
    category: "Piscina de bolas",
    age: "A partir de 3 años",
    venue: "Espacio para eventos y zona de juego compacta",
    size: "A medida",
    description: "Una piscina circular y compacta de bolas, ideal para eventos temporales, espacios pequeños y distribuciones de juego modulares.",
  },
  "classic-playground-seesaw": {
    name: "Balancín clásico para parque infantil",
    category: "Equilibrio",
    age: "A partir de 3 años",
    venue: "Escuela, club y centro de actividades",
    size: "A medida",
    description: "Un balancín clásico para dos niños que desarrolla la sincronización, la cooperación y el equilibrio dinámico.",
  },
  "wooden-balance-beam": {
    name: "Barra de equilibrio de madera",
    category: "Equilibrio",
    age: "A partir de 3 años",
    venue: "Escuela y centro de actividades infantiles",
    size: "A medida",
    description: "Una barra baja de madera para practicar pasos medidos, control corporal y juegos de movimiento que refuerzan la confianza.",
  },
  "arched-balance-bridge": {
    name: "Puente arqueado de equilibrio",
    category: "Equilibrio",
    age: "A partir de 3 años",
    venue: "Centro de juego interior y zona de entrenamiento",
    size: "A medida",
    description: "Un puente arqueado que introduce cambios de altura mientras favorece un movimiento estable y controlado.",
  },
  "suspended-rope-bridge": {
    name: "Puente colgante de cuerdas",
    category: "Equilibrio",
    age: "A partir de 3 años",
    venue: "Parque de aventuras y circuito de obstáculos",
    size: "A medida",
    description: "Un puente colgante que incorpora movimiento reactivo y un reto de equilibrio específico a los recorridos de juego.",
  },
  "zigzag-stepping-beam": {
    name: "Barra de pasos en zigzag",
    category: "Equilibrio",
    age: "A partir de 3 años",
    venue: "Escuela, club y espacio familiar",
    size: "A medida",
    description: "Un recorrido de pasos en zigzag para trabajar la colocación de los pies, la coordinación y crear circuitos de obstáculos variados.",
  },
} satisfies Record<(typeof productRecords)[number]["slug"], ProductContent>;

const solutionContent = {
  "soft-foam-toddler-zone": {
    name: "Zona blanda de espuma para niños pequeños",
    category: "Solución de parque para niños pequeños",
    age: "A partir de 3 años",
    venue: "Guardería y centro para niños pequeños",
    size: "Mediano",
    description: "Un entorno completamente acolchado para niños pequeños que combina escalada suave, toboganes, juego sensorial y piscina de bolas.",
  },
  "inflatable-obstacle-course": {
    name: "Circuito inflable de obstáculos",
    category: "Solución de parque de inflables",
    age: "A partir de 3 años",
    venue: "Espacio para fiestas y eventos",
    size: "Grande",
    description: "Un circuito inflable de retos con túneles, paredes de escalada, pruebas de balanceo y recorridos activos.",
  },
  "gym-sports-training-area": {
    name: "Zona de entrenamiento deportivo",
    category: "Solución de parque deportivo",
    age: "A partir de 3 años",
    venue: "Gimnasio y centro deportivo",
    size: "Grande",
    description: "Una distribución completa para el entrenamiento activo que combina trampolines, escalada, agilidad y elementos de deportes de pelota.",
  },
  "indoor-ball-pit-playground": {
    name: "Parque infantil interior con piscina de bolas",
    category: "Solución de parque interior",
    age: "A partir de 3 años",
    venue: "Centro de juego interior",
    size: "Grande",
    description: "Un parque infantil interior de varios niveles con toboganes, piscinas de bolas, pruebas de escalada y recorridos de juego conectados.",
  },
  "water-inflatable-play-park": {
    name: "Parque acuático de juegos inflables",
    category: "Solución de parque acuático",
    age: "A partir de 3 años",
    venue: "Parque acuático y complejo turístico",
    size: "Grande",
    description: "Una solución de juego acuático que combina piscinas inflables, toboganes, pruebas de salto y elementos interactivos.",
  },
  "wooden-outdoor-adventure-fort": {
    name: "Fortaleza de madera para aventuras al aire libre",
    category: "Solución de parque al aire libre",
    age: "A partir de 3 años",
    venue: "Parque al aire libre y complejo turístico",
    size: "Grande",
    description: "Una solución de aventura al aire libre con torres, toboganes, retos de cuerdas y juegos de escalada inspirados en la naturaleza.",
  },
} satisfies Record<(typeof solutionRecords)[number]["slug"], ProductContent>;

const projectContent = {
  "dubai-family-entertainment-center": {
    city: "Dubái",
    country: "Emiratos Árabes Unidos",
    type: "Centro de entretenimiento familiar de lujo",
  },
  "london-urban-adventure-playground": {
    city: "Londres",
    country: "Reino Unido",
    type: "Parque infantil urbano de aventuras",
  },
  "singapore-trampoline-ninja-arena": {
    city: "Singapur",
    country: "Singapur",
    type: "Arena de trampolines y circuito ninja",
  },
  "orlando-immersive-theme-park": {
    city: "Orlando",
    country: "Estados Unidos",
    type: "Zona inmersiva de parque temático",
  },
} satisfies Record<(typeof projectRecords)[number]["id"], ProjectContent>;

const articleContent = {
  "planning-the-right-play-mix": {
    title: "Cómo planificar la combinación de juegos adecuada para su espacio",
    category: "Planificación",
    readTime: "6 min de lectura",
    excerpt: "Equilibre los grupos de edad, el juego activo y las zonas imaginativas para aprovechar mejor cada metro cuadrado.",
    heroAlt: "Colorido parque infantil interior de varios niveles con toboganes, actividades de escalada y zonas de juego abiertas",
    intro: "La combinación adecuada de juegos convierte un conjunto de atracciones en una experiencia coherente para los visitantes. Ofrece motivos para participar a distintos grupos de edad, mantiene una circulación cómoda en las horas punta y alinea la distribución con los objetivos comerciales del espacio.",
    sections: [
      {
        heading: "Empiece por los visitantes a los que espera atender",
        paragraphs: [
          "Una buena combinación de juegos comienza con un perfil claro del público, no con una lista de equipos. Determine los intervalos de edad, la duración media de la visita, el tamaño máximo de los grupos y los motivos por los que las familias elegirán el espacio. Un centro de juego de barrio puede necesitar una amplia capacidad para niños pequeños y líneas de visión cómodas para los padres, mientras que un centro de entretenimiento familiar concebido como destino puede ofrecer recorridos más largos y exigentes.",
          "Diferencie las necesidades de los niños pequeños, los de educación infantil, los visitantes en edad escolar y los adultos acompañantes. Cada grupo se mueve a un ritmo distinto y necesita un nivel de supervisión diferente. Definir esas necesidades desde el principio evita que una gran atracción domine la planta mientras otros grupos importantes de visitantes quedan desatendidos.",
        ],
      },
      {
        heading: "Diseñe una oferta equilibrada de actividades",
        paragraphs: [
          "Los mejores espacios alternan niveles de energía y formas de juego. Las actividades de mucho movimiento generan emoción, las zonas imaginativas invitan a repetir y los espacios de menor intensidad permiten que los niños recuperen fuerzas. Esta variedad ayuda a que los grupos con edades diversas permanezcan más tiempo, porque cada niño puede encontrar una actividad acorde con su confianza y su estado de ánimo.",
        ],
        bullets: [
          "Juego activo: escalada, toboganes, trampolines y retos de obstáculos",
          "Juego social: juegos de pelota, retos interactivos y actividades en grupo",
          "Juego imaginativo: escenarios de representación, salas temáticas y elementos sensoriales",
          "Espacios de descanso: zonas para niños pequeños, rincones tranquilos y asientos para los padres",
        ],
      },
      {
        heading: "Planifique conjuntamente la capacidad y la circulación",
        paragraphs: [
          "La capacidad es mucho más que el número de niños que puede albergar una estructura. Las entradas, el espacio para guardar el calzado, las salas de fiestas, los aseos, el servicio de comidas y los asientos influyen en la fluidez con la que los visitantes recorren el espacio. Trace el recorrido completo desde la llegada hasta la salida y compruébelo con la afluencia de un fin de semana concurrido, no con la de un día laborable medio.",
          "Una circulación clara también mejora la supervisión. Evite los rincones ocultos, los callejones estrechos sin salida y los cruces entre niños muy pequeños y otros mayores que se desplazan con rapidez. Las líneas de visión abiertas en los puntos de decisión clave ayudan al personal a gestionar el comportamiento y permiten que los padres se sientan tranquilos sin tener que seguir a sus hijos por todas las zonas.",
        ],
      },
      {
        heading: "Vincule el plan de juego con el modelo de negocio",
        paragraphs: [
          "Cada zona principal debe responder a un objetivo comercial: atraer a un público prioritario, prolongar la estancia, aumentar las visitas recurrentes o crear una oportunidad de mejora del servicio. Las salas de fiestas deben estar bien conectadas con las zonas de juego y de servicio. Los retos prémium pueden ofrecer progresión a los visitantes frecuentes, mientras que un espacio flexible puede acoger programas de temporada sin necesidad de reconstruir el establecimiento.",
          "Antes de aprobar el concepto, revise la combinación según el precio previsto de la entrada, el nivel de personal y el presupuesto de mantenimiento. Un plan visualmente impactante solo tiene éxito cuando el operador puede gestionarlo de forma constante y los visitantes siguen queriendo volver después de la primera visita.",
        ],
      },
      {
        heading: "Un punto de control práctico para la planificación",
        paragraphs: [
          "Antes de pasar al diseño detallado, confirme que cada grupo de edad prioritario dispone de un recorrido de juego relevante, que las zonas concurridas cuentan con suficiente capacidad de apoyo y que el personal puede ver y alcanzar todas las áreas críticas. Este punto de control proporciona al equipo de diseño un encargo fiable y reduce los cambios costosos en fases posteriores del proyecto.",
        ],
      },
    ],
  },
  "easier-playground-operations": {
    title: "Cinco detalles que facilitan la operación de un parque infantil",
    category: "Operaciones",
    readTime: "5 min de lectura",
    excerpt: "Un acceso bien pensado, buenas líneas de visión y materiales adecuados pueden simplificar la limpieza, la dotación de personal y el mantenimiento diario.",
    heroAlt: "Parque infantil interior con piscina de bolas, barreras acolchadas, toboganes y equipos de juego de varios niveles",
    intro: "El rendimiento operativo se define mucho antes de que el espacio abra sus puertas. Unos cuantos detalles de diseño bien resueltos pueden acortar las rutinas diarias, mejorar la supervisión y hacer que el mantenimiento resulte menos perturbador durante toda la vida útil del parque infantil.",
    sections: [
      {
        heading: "1. Facilite un acceso directo para la limpieza",
        paragraphs: [
          "La limpieza es más rápida y fiable cuando el personal puede acceder a todas las plataformas, túneles y elementos cerrados sin desmontar la atracción. Las puertas de servicio, los paneles desmontables y los puntos de acceso adecuados deben planificarse junto con el recorrido de juego. El espacio entre los equipos también debe permitir el uso de las herramientas empleadas en las rutinas de limpieza diaria y profunda del establecimiento.",
          "Preste especial atención a las piscinas de bolas, las esquinas con red, las salidas de los toboganes y las zonas situadas bajo las plataformas. Si el acceso es difícil, las pequeñas tareas de mantenimiento se retrasan y terminan convirtiéndose en problemas operativos mayores.",
        ],
      },
      {
        heading: "2. Diseñe para favorecer la supervisión natural",
        paragraphs: [
          "Unas buenas líneas de visión reducen el número de puntos ciegos que debe vigilar el personal y facilitan la supervisión por parte de los padres. Sitúe las actividades con mayor afluencia donde puedan verse desde la planta principal y utilice redes transparentes o protecciones abiertas cuando los requisitos de seguridad lo permitan. Los puestos del personal deben dominar las entradas, las salidas y los puntos de transición más activos.",
          "La supervisión natural no sustituye a los monitores formados, pero permite que el equipo detecte antes los problemas incipientes y responda con mayor eficacia.",
        ],
      },
      {
        heading: "3. Cree zonas de mantenimiento claramente definidas",
        paragraphs: [
          "Los controles eléctricos, los componentes mecánicos y el almacén de repuestos deben ser accesibles para el personal autorizado sin interrumpir la experiencia de los visitantes. Siempre que sea posible, mantenga las rutas de servicio separadas de la circulación de juego y deje suficiente espacio de trabajo alrededor de los equipos que necesitan inspecciones periódicas.",
          "También resulta útil contar con una ruta de inspección documentada. Cuando las comprobaciones siguen cada día la misma secuencia lógica, es menos probable que se omita alguna y resulta más fácil gestionar los cambios de turno.",
        ],
      },
      {
        heading: "4. Especifique materiales adecuados para las condiciones reales de uso",
        paragraphs: [
          "La selección de materiales debe tener en cuenta el clima, los productos de limpieza, la afluencia prevista y el tipo de juego. Los acolchados de contacto frecuente necesitan revestimientos duraderos y costuras resistentes. Los acabados del suelo deben equilibrar la absorción de impactos, la resistencia al deslizamiento y la facilidad de limpieza. Los componentes exteriores requieren una resistencia adecuada a la corrosión y a los rayos ultravioleta según el entorno de instalación.",
          "Pregunte qué aspecto tendrá cada acabado después de muchas limpiezas, no solo el día de la apertura. Una paleta coordinada con superficies reemplazables en las zonas de mayor desgaste suele envejecer mejor que una propuesta basada en delicados acabados decorativos.",
        ],
      },
      {
        heading: "5. Haga reemplazables los componentes de mayor desgaste",
        paragraphs: [
          "El desgaste es inevitable en las entradas, las presas de escalada, los elementos de golpeo, las uniones de las redes y las zonas de llegada de los toboganes. Los acolchados modulares, las fijaciones estandarizadas y los repuestos claramente identificados permiten reparar un problema localizado sin cerrar una atracción completa.",
          "Antes de la entrega, obtenga una lista de piezas, un programa de mantenimiento y un procedimiento claro para solicitar repuestos. Estos sencillos documentos protegen la continuidad del servicio y ayudan al equipo de operaciones a presupuestar todo el ciclo de vida del establecimiento.",
        ],
      },
    ],
  },
  "from-idea-to-opening-day": {
    title: "De la primera idea al día de la apertura",
    category: "Guía de proyectos",
    readTime: "7 min de lectura",
    excerpt: "Una visión práctica de las decisiones que llevan un proyecto de ocio desde el concepto inicial hasta una entrega satisfactoria.",
    heroAlt: "Centro de entretenimiento familiar terminado en Dubái con estructuras de juego coloridas y zonas de actividades temáticas",
    intro: "Los proyectos de ocio de éxito avanzan mediante una serie de decisiones conectadas. Cuando el encargo, el diseño, la coordinación técnica y el plan de entrega se mantienen alineados, el equipo puede proteger la calidad y, a la vez, conservar un calendario de apertura realista.",
    sections: [
      {
        heading: "Convierta la idea de negocio en un encargo útil",
        paragraphs: [
          "El encargo del proyecto debe vincular la experiencia de los visitantes con objetivos operativos medibles. Registre el público objetivo, el tamaño del establecimiento, el intervalo presupuestario, la capacidad deseada, las atracciones principales, la fecha de apertura y los requisitos normativos locales. Incluya cuanto antes toda la información práctica disponible, como la posición de las columnas, las alturas de los techos, las rutas de acceso y las acometidas existentes.",
          "Un encargo claro proporciona a los diseñadores un marco para tomar decisiones y aumenta la precisión de las primeras conversaciones sobre costes. También debe identificar qué elementos son imprescindibles para la apertura y cuáles pueden incorporarse en una fase posterior.",
        ],
      },
      {
        heading: "Desarrolle y ponga a prueba el concepto",
        paragraphs: [
          "El diseño conceptual establece la zonificación, la circulación, el valor lúdico y la narrativa visual del establecimiento. Revíselo desde varias perspectivas: la de un visitante que acude por primera vez y busca orientarse, la de un padre que supervisa a más de un niño, la de un monitor que responde a un incidente y la de un técnico de mantenimiento que necesita llegar a un punto de servicio.",
          "En esta fase, confirme que la combinación de atracciones encaja con el público y el modelo de negocio. Los cambios importantes siguen siendo manejables durante el desarrollo del concepto; esos mismos cambios se vuelven más lentos y costosos una vez iniciadas la ingeniería y la fabricación.",
        ],
      },
      {
        heading: "Coordine el diseño técnico",
        paragraphs: [
          "La coordinación detallada integra los equipos de juego con el edificio. Las cargas estructurales, la estrategia contra incendios, las vías de evacuación, la iluminación, la ventilación, los rociadores, la alimentación eléctrica, los pavimentos y el tratamiento acústico deben revisarse como un único sistema. El diseñador del espacio, el proveedor de los equipos, los consultores y el equipo local de aprobación necesitan planos actualizados y un proceso claro para resolver interferencias.",
          "Fije las dimensiones críticas solo después de comprobar las mediciones del emplazamiento y las conexiones técnicas. Un proceso de aprobación riguroso protege tanto la intención del diseño como el calendario de instalación.",
        ],
      },
      {
        heading: "Prepare con antelación la fabricación y la logística",
        paragraphs: [
          "La planificación de la producción debe incluir la aprobación de materiales, los controles de calidad, el montaje de prueba cuando proceda y una secuencia de embalaje documentada. La planificación logística requiere la misma atención: el método de envío, la documentación aduanera, el acceso para la entrega, los equipos de descarga y el almacenamiento seguro en la obra pueden afectar al calendario.",
          "Etiquetar los paquetes por zona de instalación ayuda al equipo de obra a encontrar los componentes en el orden en que los necesita. También reduce la manipulación innecesaria y aumenta la fiabilidad de los controles de inventario.",
        ],
      },
      {
        heading: "Instale, inspeccione y forme al personal",
        paragraphs: [
          "La instalación debe seguir los planos aprobados bajo supervisión cualificada, con el progreso registrado y los cambios en obra revisados formalmente. Antes de abrir, complete las inspecciones obligatorias, compruebe los procedimientos operativos y resuelva todos los aspectos críticos para la seguridad. El operador debe recibir los planos, certificados, instrucciones de mantenimiento, información sobre repuestos y registros de inspección.",
          "La formación del personal da vida al espacio físico. Ensaye las comprobaciones de apertura y cierre, las instrucciones a los visitantes, el control de aforo, las rutinas de limpieza, la respuesta ante incidentes y los procedimientos de evacuación antes de recibir al público.",
        ],
      },
      {
        heading: "Considere el día de la apertura como el inicio de la mejora",
        paragraphs: [
          "Las primeras semanas revelan cómo utilizan realmente el espacio los visitantes. Registre las colas, el tiempo de permanencia, las preguntas recurrentes, los problemas de mantenimiento y los comentarios del personal de sala. Los pequeños ajustes en la señalización, la posición del personal o la duración de las sesiones pueden mejorar rápidamente la experiencia, mientras que las observaciones de mayor alcance deben orientar la siguiente fase de desarrollo del establecimiento.",
        ],
      },
    ],
  },
} satisfies Record<(typeof articleRecords)[number]["slug"], ArticleContent>;

export const spanishContent = {
  productCategories: {
    jumping: "Saltos",
    climbing: "Escalada",
    crawling: "Gateo",
    swinging: "Balanceo",
    falling: "Deslizamiento",
    "ball-pool": "Piscina de bolas",
    balance: "Equilibrio",
  },
  products: productContent,
  solutions: solutionContent,
  projects: projectContent,
  articles: articleContent,
} satisfies LocalizedContent<
  (typeof productCategoryRecords)[number]["id"],
  (typeof productRecords)[number]["slug"],
  (typeof solutionRecords)[number]["slug"],
  (typeof projectRecords)[number]["id"],
  (typeof articleRecords)[number]["slug"]
>;
