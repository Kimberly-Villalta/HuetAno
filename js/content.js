/*
  TODO EL TEXTO DEL SITIO ESTÁ AQUÍ.
  Para cambiar una frase, cambia el texto entre comillas.
  Cada cosa tiene versión en español (es) y en inglés (en).
  Para agregar una foto o un audio: pon el archivo en la carpeta /assets
  y escribe su nombre en "foto" o "audio" (por ejemplo: "assets/tia.jpg").
*/
window.CONTENT = {

  meses: {
    es: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
    en: ['January','February','March','April','May','June','July','August','September','October','November','December']
  },

  // Cuántas casas (de 27) tienen luz cada mes. 3 casas nunca se prenden: sus dueños no pueden volver.
  casasConLuz: [7, 6, 6, 6, 6, 9, 14, 11, 6, 6, 9, 24],

  // Los meses en 4 capítulos. Cada capítulo tiene una voz de las entrevistas.
  capitulos: [
    { meses: [0, 1, 2, 3, 4], es: 'Las casas solas', en: 'The empty houses', clip: 'madre-sola' },
    { meses: [5, 6, 7], es: 'Verano', en: 'Summer', clip: 'prima-casa' },
    { meses: [8, 9, 10], es: 'El pueblo se prepara', en: 'The town gets ready', clip: 'madre-calles' },
    { meses: [11], es: 'Diciembre', en: 'December', clip: 'madre-feria' }
  ],

  // Una frase corta por mes. Cámbienlas con detalles reales de la Parte 1.
  frases: {
    es: [
      'Se acabó la fiesta. Las trocas regresan al norte.',
      'Quedan los que viven aquí todo el año.',
      'Alguien barre el patio de una casa que no es suya.',
      'El calor de Tierra Caliente. El pueblo sigue su vida.',
      'Llegan remesas, no personas.',
      'Empiezan las vacaciones en Estados Unidos.',
      'Vacaciones de verano. Regresan más familias.',
      'Los del verano se van otra vez.',
      'Fiestas patrias, con pocas casas abiertas.',
      'En el norte ya se compran los boletos.',
      'Se pintan fachadas. El pueblo se prepara.',
      'Llegan todos. Toca una casa para ver quién vive ahí.'
    ],
    en: [
      'The party is over. The trucks head back north.',
      'Only the year-round residents remain.',
      'Someone sweeps the patio of a house that isn’t theirs.',
      'Tierra Caliente heat. The town goes on.',
      'Money arrives, people don’t.',
      'Summer vacation starts in the US.',
      'Summer break. More families come back.',
      'The summer visitors leave again.',
      'Independence Day, with few houses open.',
      'Up north, people are buying tickets.',
      'Façades get painted. The town gets ready.',
      'Everyone arrives. Tap a house to see who lives there.'
    ]
  },

  /*
    LAS HISTORIAS DE LAS CASAS.
    tipo: "vive" (vive en Huetamo), "regresa" (regresa cada año), "cada5" (regresa cada varios años),
          "segunda" (nació en EE. UU.), "novuelve" (no puede volver: casa oscura, SIN nombre ni foto).
    pendiente: true = todavía falta la entrevista.
  */
  historias: [
    { id: 'tia', etiqueta: { es: 'Doraly', en: 'Doraly' }, gen: { es: 'residente', en: 'resident' }, tipo: 'vive', foto: '', audio: '',
      quien: { es: 'Doraly', en: 'Doraly' },
      rol: { es: 'Vive en Huetamo todo el año', en: 'Lives in Huetamo year-round' },
      cita: { es: 'Los cambios que hay en huetamo es que se oye la alegria la fiesta en cada casa donde yegan sus familiares de los Estados Unidos.',
              en: 'The change in Huetamo is that you hear the joy, the party, in every house where family arrives from the United States.' },
      cita2: { es: 'Y si la Expo feria se hizo para los paisanos que vienen en diciembre tengan esque distraerse.',
               en: 'And yes, the Expo Feria was made so the paisanos who come in December have something to do.' } },
    { id: 'rentada', etiqueta: { es: 'Casa rentada', en: 'Rented house' }, gen: { es: 'según Doraly', en: 'per Doraly' }, tipo: 'rentada', foto: '', audio: '',
      quien: { es: 'Una casa rentada', en: 'A rented house' },
      rol: { es: 'Lo cuenta Doraly, que vive en Huetamo', en: 'As told by Doraly, who lives in Huetamo' },
      cita: { es: 'casas solitas no hay muchas xque las rentan las personas que se ban para Estados Unidos Para que no seles destruyan sus casitas para que cuando diosito les de licencia de regresar encuentren sus casitas casi ta bien',
              en: 'There aren’t many empty houses, because the people who leave for the United States rent them out so their little houses don’t fall apart, so that when God gives them leave to return, they find their houses almost fine.' } },
    { id: 'madre', etiqueta: { es: 'Maricela', en: 'Maricela' }, gen: { es: '1.ª gen', en: '1st gen' }, tipo: 'regresa', foto: '', clips: [
      { audio: 'assets/voces/madre-sola.m4a', es: 'Llegamos, me incluyo, porque mi casa siempre está sola, y ya cuando llegamos pues es más bonito porque llegan muchas familias y las casas están más llenas.', en: 'We come, I include myself, because my house is always empty, and when we arrive it’s nicer because many families come and the houses are fuller.' },
      { audio: 'assets/voces/madre-feria.m4a', es: 'En diciembre se pone muy bonito por la feria, los bailes, los grupos que llegan a tocar.', en: 'In December it gets really beautiful with the feria, the dances, the bands that come to play.' },
      { audio: 'assets/voces/madre-calles.m4a', es: 'Arreglan las calles, adornan las calles y todo se ve muy bonito.', en: 'They fix the streets, they decorate the streets, and everything looks beautiful.' }
    ],
      quien: { es: 'Maricela', en: 'Maricela' },
      rol: { es: 'Primera generación. Regresa cada diciembre', en: 'First generation. Returns every December' },
      cita: { es: 'Llegan todos los familiares de acá de Estados Unidos. Llegamos, me incluyo, porque mi casa siempre está sola.',
              en: 'All the relatives come from here in the United States. We come, I include myself, because my house is always empty.' } },
    { id: 'padre', etiqueta: { es: 'Margarito', en: 'Margarito' }, gen: { es: '1.ª gen', en: '1st gen' }, tipo: 'regresa', foto: '', clips: [
      { audio: 'assets/voces/padre-vacaciones.m4a', es: 'Siento que estoy de vacaciones porque ya nos acostumbramos a vivir en Estados Unidos.', en: 'I feel like I’m on vacation, because we’ve gotten used to living in the United States.' },
      { audio: 'assets/voces/padre-expo.m4a', es: 'Como la Expo Feria Huetamo que se hace cada año en nuestro pueblo, y las fiestas, como eventos de grupos musicales famosos.', en: 'Like the Expo Feria Huetamo held every year in our town, and the parties, like shows by famous bands.' }
    ],
      quien: { es: 'Margarito', en: 'Margarito' },
      rol: { es: 'Primera generación. Regresa cada diciembre', en: 'First generation. Returns every December' },
      cita: { es: 'Ya nos acostumbramos a vivir en Estados Unidos.', en: 'We’ve gotten used to living in the United States.' } },
    { id: 'segunda', etiqueta: { es: 'María', en: 'María' }, gen: { es: '2.ª gen', en: '2nd gen' }, tipo: 'segunda', foto: '', clips: [
      { audio: 'assets/voces/prima-ellos.m4a', tr: 'Para ellos es el lugar donde pasaron su niñez. Para mí, es un lugar donde me reconecto con las raíces de mi familia y entiendo más de dónde vengo.', es: 'For them, it’s the place where they spent their childhood. For me, it’s a place where I get to reconnect with my family roots and understand more about my background.', en: 'For them, it’s the place where they spent their childhood. For me, it’s a place where I get to reconnect with my family roots and understand more about my background.' },
      { audio: 'assets/voces/prima-afuera.m4a', tr: 'Me he sentido como de afuera porque crecí en Estados Unidos. Hay cosas que no conozco tanto como la gente que ha vivido en Huetamo toda su vida.', es: 'I have felt personally being an outsider since I grew up in the United States. There are certain things that I’m not as familiar with compared to people who have lived in Huetamo their whole entire lives.', en: 'I have felt personally being an outsider since I grew up in the United States. There are certain things that I’m not as familiar with compared to people who have lived in Huetamo their whole entire lives.' },
      { audio: 'assets/voces/prima-casa.m4a', tr: 'Cuando estoy en Huetamo, se siente más como estar en casa, porque ahí están las raíces de mi familia. Aunque crecí en otro lugar, estar ahí me conecta con mi cultura.', es: 'When I’m in Huetamo, I would say it feels more like home, because that’s where my family has roots. Even though I grew up somewhere else, being there allows me to connect with my culture.', en: 'When I’m in Huetamo, I would say it feels more like home, because that’s where my family has roots. Even though I grew up somewhere else, being there allows me to connect with my culture.' }
    ],
      quien: { es: 'María', en: 'María' },
      rol: { es: 'Segunda generación. Nació en EE. UU.', en: 'Second generation. Born in the US' },
      cita: { es: 'Para ellos es el lugar donde pasaron su niñez. Para mí, es un lugar donde me reconecto con las raíces de mi familia.',
              en: 'For them, it’s the place where they spent their childhood. For me, it’s a place where I get to reconnect with my family roots.' },
      cita2: { es: 'A veces sí me he sentido como de afuera, porque crecí en Estados Unidos.',
               en: 'Sometimes, yes, I have felt like an outsider, since I grew up in the United States.' },
      nota: { es: 'Habla en inglés.', en: '' } },
    { id: 'novuelve', etiqueta: { es: 'Germán', en: 'Germán' }, gen: { es: 'no ha vuelto', en: 'never back' }, tipo: 'novuelve', foto: '', clips: [
      { audio: 'assets/voces/tio-26.m4a', es: 'Hace 26 años que no he regresado a Huetamo.', en: 'It’s been 26 years since I’ve gone back to Huetamo.' },
      { audio: 'assets/voces/tio-ninez.m4a', es: 'Y nosotros como niños, me acuerdo, quemábamos cuetes, andábamos ahí en la calle jugando con los amigos, con los vecinos, fútbol, íbamos al río…', en: 'And as kids, I remember, we set off firecrackers, we were out in the street playing with friends, with the neighbors, soccer, we went to the river…' },
      { audio: 'assets/voces/tio-semaforo.m4a', es: 'Había solamente un semáforo, no había luces en las calles. Había muchas calles que eran de tierra, no eran pavimentadas.', en: 'There was only one traffic light, no streetlights. Many streets were dirt, not paved.' },
      { audio: 'assets/voces/tio-panteon.m4a', es: 'Pues ir a ver a mis padres, al panteón, porque ya no existen, ya no están vivos.', en: 'Well, go see my parents at the cemetery, because they’re gone, they’re no longer alive.' },
      { audio: 'assets/voces/tio-ayer.m4a', es: 'Como si apenas me hubiera venido ayer para acá. Hace 34 años ya.', en: 'As if I had only come over here yesterday. It’s been 34 years now.' }
    ],
      quien: { es: 'Germán', en: 'Germán' },
      rol: { es: '26 años sin regresar a Huetamo. Su casa no se prende ni en diciembre', en: '26 years without going back. The house stays dark even in December' },
      cita: { es: 'Pues ir a ver a mis padres, al panteón, porque ya no existen, ya no están vivos.',
              en: 'Well, go see my parents at the cemetery, because they’re gone, they’re no longer alive.' },
      cita2: { es: 'Como si apenas me hubiera venido ayer para acá.', en: 'As if I had only come over here yesterday.' } }
  ],


  definiciones: {
    primera: {
      es: { t: 'Primera generación', d: 'Nació en Huetamo y se fue. Regresa a un lugar que fue su casa. El pueblo cambió, y ella también.', voz: 'Ahí nací, ahí crecí, fui a la escuela.', quien: 'Germán' },
      en: { t: 'First generation', d: 'Born in Huetamo, then left. Returns to a place that was home. The town changed, and so did they.', voz: 'I was born there, I grew up there, I went to school there.', quien: 'Germán' }
    },
    segunda: {
      es: { t: 'Segunda generación', d: 'Nació en Estados Unidos. Huetamo es la tierra de sus papás. La conoce de visita.', voz: 'Todavía estoy aprendiendo sobre Huetamo.', quien: 'María' },
      en: { t: 'Second generation', d: 'Born in the United States. Huetamo is their parents’ land. They know it as a visitor.', voz: 'I’m still learning about Huetamo.', quien: 'María' }
    }
  },

  // ¿ES TURISMO? Cada lectura de la clase, con una voz de Huetamo.
  // MAPA DEL SITIO (sección "Sobre el proyecto")
  mapa: [
    { href: '#casas', es: ['Las casas solas', 'Desliza los meses. En diciembre, toca una casa.'], en: ['The empty houses', 'Slide through the months. In December, tap a house.'] },
    { href: '#voces', es: ['Escucha las voces', 'Las entrevistas, en clips cortos.'], en: ['Listen to the voices', 'The interviews, in short clips.'] },
    { href: '#palabras', es: ['Una palabra, muchos sentidos', 'Volver, reconectar, nostalgia y vacaciones, con las lecturas de clase.'], en: ['One word, many meanings', 'Going back, reconnecting, nostalgia and vacation, with the class readings.'] },
    { href: '#ser', es: ['¿Ser o visitar?', 'Quién es turista, persona por persona. Y tu propio quiz.'], en: ['To be, or to visit?', 'Who is a tourist, person by person. Plus your own quiz.'] },
    { href: '#huetano', es: ['#HuetAño', 'Vivir y cuidar la cultura de Huetamo todo el año.'], en: ['#HuetAño', 'Living and caring for Huetamo’s culture all year.'] },
    { href: '#fuentes', es: ['Fuentes', 'Lecturas, datos y entrevistas.'], en: ['Sources', 'Readings, data and interviews.'] }
  ],

  // PALABRAS CLAVE. Cada palabra, con lo que significa para cada persona (nuestra lectura) y su voz.
  // marcar: raíces de palabras que se resaltan en las citas del sitio.
  palabras: [
    { id: 'volver', es: 'volver', en: 'going back',
      marcar: 'regres\\p{L}*|volver|vuelv\\p{L}*|llegamos|llegan|come back|go back|going back',
      lecturas: [
        { autor: 'Urry y Larsen, The Tourist Gaze 3.0, p. 4', cita: 'There is intention to return ‘home’ within a relatively short period of time.',
          tr: 'Hay intención de regresar “a casa” en un tiempo relativamente corto.',
          es: 'El turista siempre piensa volver a casa. Pero cuando regresas a Huetamo en diciembre, ¿cuál es la casa?', en: 'A tourist always plans to go back home. But when you return to Huetamo in December, which one is home?' },
        { autor: 'Ana Iris Simón, “Los turistas siempre son los otros”, El País (2026)', cita: 'Porque los turistas siempre son los otros.',
          es: 'Simón ve un video contra los turistas en Granada y luego su celular le recuerda sus propias fotos de turista ahí. En Huetamo, el paisano tampoco se ve como turista.', en: 'Simón watches a video against tourists in Granada, then her phone reminds her of her own tourist photos there. In Huetamo, the paisano doesn’t see himself as a tourist either.' }
      ],
      sentidos: [
        { quien: 'madre', clip: 'madre-sola', es: 'Volver es llenar la casa que pasa el año sola.', en: 'Going back means filling the house that sits empty all year.' },
        { quien: 'segunda', clip: 'prima-casa', es: 'Volver es visitar la tierra de sus papás y sentirse en casa.', en: 'Going back means visiting her parents’ land and feeling at home.' },
        { quien: 'novuelve', clip: 'tio-26', es: 'Volver es imposible desde hace 26 años.', en: 'Going back has been impossible for 26 years.' },
        { quien: 'tia', cita: 'rentada', es: 'Volver es lo que hacen los demás. Ella se queda, cuida y recibe.', en: 'Going back is what others do. She stays, looks after things and receives them.' }
      ] },
    { id: 'reconectar', es: 'reconectar', en: 'reconnecting',
      marcar: 'reconect\\p{L}*|reconnect\\p{L}*|ra[ií]ces|roots|conect\\p{L}*|connect\\p{L}*',
      lecturas: [
        { autor: 'Culler, “The Semiotics of Tourism”', cita: 'The tourist is interested in everything as a sign of itself.',
          tr: 'Al turista le interesa todo como signo de sí mismo.',
          es: 'Para reconectar, la comida, la música y los objetos se vuelven señales de “lo nuestro”. Los uchepos se vuelven “tamales de elote”; las playeras dicen “raíces”.', en: 'To reconnect, food, music and objects become signs of “ours.” Uchepos become “corn tamales”; T-shirts say “roots.”' },
        { autor: 'Crouch, “Flirting with Space”, p. 29', cita: 'The feeling of being together can animate the space.', tr: 'El sentimiento de estar juntos puede darle vida al lugar.',
          es: 'El turismo se vive con el cuerpo y con otros: se come, se baila, se escucha en familia. Por eso reconectar pasa por la comida, la música y la fiesta.', en: 'Tourism is lived with the body and with others: eating, dancing, listening as a family. That’s why reconnecting goes through food, music and the fiesta.' }
      ],
      sentidos: [
        { quien: 'segunda', clip: 'prima-ellos', es: 'Reconectar con raíces que conoce por las historias de sus papás.', en: 'Reconnecting with roots she knows from her parents’ stories.' },
        { quien: 'madre', clip: 'madre-uchepos', es: 'Reconectar por la comida. Hasta los uchepos cambian de nombre en Estados Unidos.', en: 'Reconnecting through food. Even uchepos get a new name in the US.' },
        { quien: 'novuelve', clip: 'tio-ninez', es: 'Reconectar solo con la memoria: la calle, los amigos, el río.', en: 'Reconnecting only through memory: the street, friends, the river.' }
      ] },
    { id: 'nostalgia', es: 'nostalgia', en: 'nostalgia',
      marcar: 'nostalgi\\p{L}*|ayer|me acuerdo|recuerd\\p{L}*|extrañ\\p{L}*|childhood|niñez|yesterday|remember',
      lecturas: [
        { autor: 'Urry y Larsen, The Tourist Gaze 3.0, p. 15', cita: 'Tourism results from a basic binary division between the ordinary/everyday and the extraordinary.',
          tr: 'El turismo nace de una división básica entre lo ordinario/cotidiano y lo extraordinario.',
          es: 'Para quien se fue, el pueblo de todos los días se volvió extraordinario. La nostalgia guarda el Huetamo de antes.', en: 'For those who left, the everyday town became extraordinary. Nostalgia keeps the Huetamo of before.' },
        { autor: 'Medina, descripción del curso', cita: 'consumers of their own identity, spectators of themselves',
          tr: 'consumidores de su propia identidad, espectadores de sí mismos',
          es: 'El curso lo dice de los españoles con el turismo. En diciembre, los paisanos también son espectadores de su propio pueblo.', en: 'The course says it of Spaniards and tourism. In December, paisanos are also spectators of their own town.' }
      ],
      sentidos: [
        { quien: 'novuelve', clip: 'tio-ayer', es: 'Lleva 34 años en Estados Unidos y 26 sin volver. Lo recuerda como si fuera ayer.', en: 'He has lived 34 years in the US and 26 without going back. He remembers it like yesterday.' },
        { quien: 'madre', clip: 'madre-feria', es: 'Nostalgia que se vuelve fiesta: la feria, los bailes, la música.', en: 'Nostalgia that turns into a party: the feria, the dances, the music.' },
        { quien: 'segunda', clip: 'prima-afuera', es: 'Sin recuerdos de niña allá. A veces se siente de afuera.', en: 'No childhood memories there. Sometimes she feels like an outsider.' }
      ] },
    { id: 'vacaciones', es: 'vacaciones', en: 'vacation',
      marcar: 'vacaciones|vacation\\p{L}*',
      lecturas: [
        { autor: 'Graburn, “Tourism: The Sacred Journey”', cita: 'functionally and symbolically equivalent to other institutions that humans use to embellish and add meaning to their lives',
          tr: 'equivalente, en su función y su símbolo, a otras instituciones que los humanos usan para adornar y darle sentido a su vida',
          es: 'Las vacaciones son un tiempo especial que se espera todo el año. Para los paisanos, ese tiempo es diciembre en Huetamo.', en: 'Vacation is special time you wait for all year. For paisanos, that time is December in Huetamo.' },
        { autor: 'Richardson, “Reimagining Nation in ¡Bienvenido, Mr. Marshall!”', cita: 'converting it into an image pleasing to their American visitors', tr: 'convirtiéndolo en una imagen que les guste a sus visitantes americanos',
          es: 'Como en la película de Berlanga, el pueblo se arregla para recibir a los que llegan: “arreglan las calles, adornan las calles”.', en: 'Like in Berlanga’s film, the town dresses up to welcome those arriving: “they fix the streets, they decorate the streets.”' },
        { autor: 'Mazorra, Nofre y García Ruiz (2026), párr. 40', cita: 'live increasingly at the expense of the needs of a tourist and transient population', tr: 'viven cada vez más para las necesidades de una población turista y pasajera',
          es: 'En Madrid el turismo saca a los vecinos. En Huetamo, la población pasajera es la que se fue, y los precios suben cuando llega.', en: 'In Madrid, tourism pushes residents out. In Huetamo, the transient population is the people who left, and prices rise when they arrive.' }
      ],
      sentidos: [
        { quien: 'padre', clip: 'padre-vacaciones', es: 'Vacaciones en su propio pueblo.', en: 'A vacation in his own hometown.' },
        { quien: 'madre', clip: 'madre-calles', es: 'El pueblo se arregla para los que llegan.', en: 'The town dresses up for those arriving.' },
        { quien: 'tia', cita: 'economia', es: 'Para quien vive ahí, las vacaciones de otros suben los precios.', en: 'For those who live there, other people’s vacations raise prices.' }
      ] }
  ],

  matriz: {
    criterios: {
      es: ['Viaja fuera de donde vive', 'Se queda poco tiempo', 'Piensa regresar a su casa en otro lugar', 'Vive Huetamo como algo extraordinario, no de todos los días'],
      en: ['Travels away from where they live', 'Stays a short time', 'Plans to go back home somewhere else', 'Experiences Huetamo as extraordinary, not everyday']
    },
    personas: [
      { id: 'tia', marcas: 'nnnn', es: ['Doraly', 'Residente'], en: ['Doraly', 'Resident'] },
      { id: 'madre', marcas: 'sssm', es: ['Maricela y Margarito', 'Primera generación'], en: ['Maricela and Margarito', 'First generation'] },
      { id: 'segunda', marcas: 'ssss', es: ['María', 'Segunda generación'], en: ['María', 'Second generation'] },
      { id: 'novuelve', marcas: 'xxxx', es: ['Germán', 'No ha vuelto'], en: ['Germán', 'Never back'] }
    ],
    lectura: {
      es: 'Según Urry y Larsen, un turista viaja fuera de donde vive, por poco tiempo, y piensa regresar a casa. Con esa definición, quien regresa a Huetamo cada diciembre también es turista.',
      en: 'For Urry and Larsen, a tourist travels away from home, for a short time, and plans to go back. By that definition, people who return to Huetamo every December are tourists too.'
    }
  },

  quiz: [
    { es: ['¿Dónde vives la mayor parte del año?', ['En Huetamo', 'Fuera, pero crecí allá', 'Fuera, nunca he vivido allá']],
      en: ['Where do you live most of the year?', ['In Huetamo', 'Elsewhere, but I grew up there', 'Elsewhere, I never lived there']] },
    { es: ['Cuando vas, ¿dónde te quedas?', ['En mi casa, donde vivo', 'En la casa de la familia que está sola', 'En un hotel o casa rentada']],
      en: ['When you go, where do you stay?', ['In my home, where I live', 'In the family house that sits empty', 'In a hotel or rental']] },
    { es: ['¿Cuándo vas?', ['Estoy ahí todo el año', 'Casi siempre en diciembre', 'Solo para la feria o una fiesta']],
      en: ['When do you go?', ['I’m there all year', 'Usually in December', 'Only for the feria or a party']] },
    { es: ['¿Sabes el nombre de quien te vende en el mercado?', ['Sí, y conozco a su familia', 'De algunos', 'No']],
      en: ['Do you know the name of who sells to you at the market?', ['Yes, and I know their family', 'Some of them', 'No']] },
    { es: ['¿Tomas fotos del pueblo para enseñarlas?', ['Casi nunca', 'A veces', 'Muchas, y las subo a redes']],
      en: ['Do you take photos of the town to show people?', ['Hardly ever', 'Sometimes', 'Lots, and I post them']] },
    { es: ['¿Sabes cómo está Huetamo en julio?', ['Sí, lo vivo', 'Me cuentan', 'Ni idea']],
      en: ['Do you know what Huetamo is like in July?', ['Yes, I live it', 'People tell me', 'No idea']] },
    { es: ['¿En qué gastas más cuando estás ahí?', ['En lo de todos los días', 'En regalos y comida para la familia', 'En fiestas, salidas y recuerdos']],
      en: ['What do you spend the most on there?', ['Everyday things', 'Gifts and food for family', 'Parties, outings and souvenirs']] },
    { es: ['¿Qué sientes cuando llegas?', ['Nada especial, es un día normal', 'Que regreso a casa', 'Que estoy de vacaciones']],
      en: ['How do you feel when you arrive?', ['Nothing special, it’s a normal day', 'That I’m coming home', 'That I’m on vacation']] }
  ],

  resultados: {
    es: {
      vacio: ['Contesta para ver dónde caes.', ''],
      residente: ['Residente.', 'Vives el pueblo todo el año. Ves lo que pasa cuando los demás se van.'],
      visitante: ['Visitante.', 'Regresas a casa, pero ya no vives ahí. El pueblo es tuyo y también te recibe como visita.'],
      turista: ['Turista en tu propia tierra.', 'Huetamo es tu raíz, pero lo vives como un viaje. La pregunta es qué dejas cuando te vas.']
    },
    en: {
      vacio: ['Answer to see where you land.', ''],
      residente: ['Resident.', 'You live the town all year. You see what happens when everyone leaves.'],
      visitante: ['Visitor.', 'You go home, but you don’t live there anymore. The town is yours, and it also welcomes you as a guest.'],
      turista: ['Tourist in your own land.', 'Huetamo is your root, but you live it as a trip. The question is what you leave behind.']
    }
  },

  // ¿QUÉ SIGNIFICA? Se abre debajo de la escala del quiz.
  significado: {
    es: {
      intro: 'Este resultado analiza cómo te relacionas con Huetamo según dónde vives, cuánto tiempo te quedas y qué buscas cuando vas. La escala usa la definición de turista de Urry y Larsen y puede cambiar a lo largo de la vida de una persona.',
      residente: ['Residente', 'Vives en Huetamo la mayor parte del año y tu vida diaria está ahí, en el trabajo, la escuela, el mercado y las fiestas del pueblo. En diciembre recibes a quienes regresan, y tu casa, tu comida y tus costumbres se vuelven parte de lo que ellos vienen a buscar.', 'Tú mantienes las tradiciones como parte de la vida diaria. Cuando llegan visitantes, esas mismas tradiciones también se presentan para otros, y con el tiempo pueden cambiar para parecerse a lo que los visitantes esperan ver.'],
      visitante: ['Visitante', 'Creciste en Huetamo o tienes familia ahí, pero hoy vives en otro lugar. Cuando regresas, te quedas con tu familia y participas en la vida de la casa, aunque sea por unas semanas.', 'Conoces el pueblo desde dentro y desde fuera. Puedes notar lo que ha cambiado y ayudar a que las costumbres de tu familia sigan vivas en los dos lugares.'],
      turista: ['Turista en tu propia tierra', 'Huetamo es parte de tu historia familiar, pero lo vives como un viaje fuera de tu rutina. Vas por la feria, la comida y las fotos, y planeas volver a tu casa en otro lugar. Según Urry y Larsen, estas son las características de un turista.', 'No es algo malo, así pasa cuando una familia migra. Como explica Culler, el turista busca señales de una cultura, como los uchepos, la banda o una playera que dice “raíces”. Cuando el pueblo empieza a ofrecer esas señales para quienes llegan, la cultura se convierte en algo que se presenta y se vende. Un ejemplo es el desfile de Día de Muertos en la Ciudad de México, que empezó en 2016 después de aparecer en una película de James Bond. Por eso #HuetAño propone vivir la comida, la música y las costumbres de Huetamo todo el año, para que se conserven como parte de la vida del pueblo.'],
      implica: '¿Qué implica?'
    },
    en: {
      intro: 'This result looks at how you relate to Huetamo based on where you live, how long you stay and what you look for when you go. The scale uses Urry and Larsen’s definition of a tourist, and it can change over a person’s life.',
      residente: ['Resident', 'You live in Huetamo most of the year, and your daily life is there: work, school, the market and the town’s fiestas. In December you welcome those who return, and your home, your food and your customs become part of what they come looking for.', 'You keep traditions alive as part of daily life. When visitors arrive, those same traditions are also presented for others, and over time they can change to look like what visitors expect to see.'],
      visitante: ['Visitor', 'You grew up in Huetamo or have family there, but today you live somewhere else. When you go back, you stay with family and take part in home life, even if only for a few weeks.', 'You know the town from the inside and the outside. You can notice what has changed and help keep your family’s customs alive in both places.'],
      turista: ['Tourist in your own land', 'Huetamo is part of your family history, but you experience it as a trip outside your routine. You go for the fair, the food and the photos, and you plan to return home somewhere else. For Urry and Larsen, these are the traits of a tourist.', 'It isn’t a bad thing; it happens when a family migrates. As Culler explains, tourists look for signs of a culture, like uchepos, the banda or a T-shirt that says “roots.” When the town starts offering those signs to the people who arrive, culture becomes something performed and sold. One example is Mexico City’s Day of the Dead parade, which began in 2016 after appearing in a James Bond film. That’s why #HuetAño proposes living Huetamo’s food, music and customs all year, so they are kept as part of the town’s life.'],
      implica: 'What does it imply?'
    }
  },

  // Cita de la tía para la sección #HuetAño (tal como la escribió).
  citaEconomia: {
    es: 'Y se yena el mercado las tiendas los restaurantes y el tianguis [...] y suben muchos los presios y asi quedan yamo bajan al precio normal',
    en: 'And the market, the shops, the restaurants and the tianguis fill up [...] and prices go way up and stay that way until they drop back to normal.',
    quien: { es: 'Doraly, residente de Huetamo', en: 'Doraly, Huetamo resident' }
  },

  quiero: {
    es: [['Consentir a mi familia', 'consentir a mi familia'], ['Aprender algo de allá', 'aprender algo de allá'], ['Descansar', 'descansar'], ['Celebrar algo', 'celebrar algo']],
    en: [['Treat my family', 'treat my family'], ['Learn something from there', 'learn something from there'], ['Rest', 'rest'], ['Celebrate something', 'celebrate something']]
  },

  // Cada "me gusta" apunta a un lugar del directorio (por su id).
  meGusta: {
    es: [['Comer rico', 'comer rico', 'fonda'], ['El agua', 'el agua', 'huingo'], ['La naturaleza', 'la naturaleza', 'huarimio'],
         ['Estrenar ropa o zapatos', 'estrenar', 'tienda'], ['Dar regalos', 'dar regalos', 'regalos'], ['Nadar con amigos', 'nadar con amigos', 'balnearios']],
    en: [['Good food', 'good food', 'fonda'], ['Water', 'water', 'huingo'], ['Nature', 'nature', 'huarimio'],
         ['New clothes or shoes', 'new clothes', 'tienda'], ['Giving gifts', 'giving gifts', 'regalos'], ['Swimming with friends', 'swimming with friends', 'balnearios']]
  },

  // DIRECTORIO. confirmado: false = falta confirmar con gente de Huetamo.
  directorio: [
    { id: 'huingo', confirmado: false, es: ['Aguas termales', 'Balneario Huingo', 'Agua termal en Tierra Caliente.'], en: ['Hot springs', 'Balneario Huingo', 'Hot spring water in Tierra Caliente.'] },
    { id: 'balnearios', confirmado: false, es: ['Para nadar', 'Balnearios de Quenchendio y La Libertad', 'Balnearios del municipio.'], en: ['Swimming', 'Quenchendio and La Libertad pools', 'Swimming spots in the municipality.'] },
    { id: 'huarimio', confirmado: false, es: ['Naturaleza', 'Grutas de Huarimio', 'Cuevas cerca de Huetamo.'], en: ['Nature', 'Grutas de Huarimio', 'Caves near Huetamo.'] },
    { id: 'chihuero', confirmado: false, es: ['Turismo comunitario', 'Parador de El Chihuero', 'Proyecto de la comunidad pirinda en la presa. Todavía en construcción.'], en: ['Community tourism', 'El Chihuero stop', 'A Pirinda community project at the dam. Still being built.'] },
    { id: 'fonda', confirmado: false, es: ['Comida', '[Fonda de comida típica]', 'Toqueres, uchepos, panochas, aporreado, chorizo. Falta el nombre.'], en: ['Food', '[Local food stand]', 'Toqueres, uchepos, panochas, aporreado, chorizo. Name to come.'] },
    { id: 'tienda', confirmado: false, es: ['Ropa y zapatos', '[Tienda del centro]', 'Una tienda local que abre todo el año. Falta el nombre.'], en: ['Clothes and shoes', '[Shop downtown]', 'A local shop open all year. Name to come.'] },
    { id: 'regalos', confirmado: false, es: ['Regalos', '[Tienda de regalos]', 'Artesanía o regalos de la región. Falta el nombre.'], en: ['Gifts', '[Gift shop]', 'Regional crafts or gifts. Name to come.'] }
  ],

  fuentes: [
    '“Con 1,640 mdd, Michoacán, primer receptor de remesas en México.” El Independiente, 5 ago. 2018.',
    'Culler, Jonathan. “The Semiotics of Tourism.” Framing the Sign: Criticism and Its Institutions, U of Oklahoma P, 1988, pp. 153-67.',
    'El Huache Calentano [@elhuachecalentanooficial]. Publicación de Instagram, 4 mayo 2024.',
    'Ettinger McEnulty, Catherine Rose, Salvador García Espinosa y Juan Alberto Bedolla Arroyo. “Vivienda, identidad y migración en Michoacán.” Uaricha, vol. 2, núm. 6, 2005, pp. 54-64.',
    '“Expo Feria Huetamo 2025: ¿Qué artistas darán concierto HOY 27 de diciembre en Michoacán?” La Mejor, 27 dic. 2025.',
    'Berlanga, Luis García, director. Bienvenido Mr. Marshall. 1953.',
    'Crouch, David. “Flirting with Space: Tourism Geographies as Sensuous/Expressive Practices.” Seductions of Place, editado por Carolyn Cartier y Alan A. Lew, Routledge, 2005, pp. 23–35.',
    'Simón, Ana Iris. “Los turistas siempre son los otros.” El País, 1 ago. 2026.',
    'Richardson, Nathan E. “Reimagining Nation in ¡Bienvenido, Mr. Marshall!” Ciberletras, vol. 10, www.lehman.cuny.edu/ciberletras/v10/richardson.html.',
    'Medina, Alberto. Descripción del curso. In the Eyes of Another: Tourism and National Identity in Contemporary Spain, Columbia University, otoño 2026.',
    '“James Bond Inspires Mexico City’s First ‘Day of the Dead’ Parade.” ITV News, 30 oct. 2016.',
    'Graburn, Nelson H. H. “Tourism: The Sacred Journey.” Hosts and Guests: The Anthropology of Tourism, editado por Valene L. Smith, U of Pennsylvania P, 2012.',
    'Hernández, César. “¡Ora Coch@s! De Michoacán Pa’l World: El Huache Calentano Playeras & Recuerditos.” Changoonga, 23 ene. 2021.',
    'Hirai, Shinji. “La nostalgia. Emociones y significados en la migración trasnacional.” Nueva Antropología, vol. 27, núm. 81, 2014, pp. 77-94.',
    'Huang, Wei-Jue, Gregory Ramshaw y William C. Norman. “Homecoming or Tourism? Diaspora Tourism Experience of Second-Generation Immigrants.” Tourism Geographies, vol. 18, núm. 1, 2016, pp. 59-79.',
    'Instituto Nacional de Estadística y Geografía (INEGI). Censo de Población y Vivienda 2020.',
    '“Ir a ver a mis hijos a Estados Unidos me cambió la vida: Paloma Mensajera.” Altorre, 6 mar. 2020.',
    'Mazorra, Álvaro, Jordi Nofre y Manuel García Ruiz. “The Interplay between Gentrification and Touristification as the Main Driver of the Suburbanization of Poverty in Contemporary Madrid.” Cidades, Comunidades e Territórios, núm. 51, 2026.',
    'Morales, Yolanda. “Remesas recibidas por mexicanos en el 2025 mostraron caída de 4.6%.” El Economista, 3 feb. 2026.',
    'Rojas Rangel, Teresa. “La crisis del sector rural y el coste migratorio en México.” Iberóforum, vol. 4, núm. 8, 2009, pp. 40-81.',
    'Secretaría de Economía. “Huetamo.” Data México. Consultado el 5 nov. 2026.',
    'Solís Muñoz, Rafaela, y Alejo Maldonado Gallardo. “Un modelo educativo híbrido y sostenible para una región marginada: Huetamo, Michoacán.” Experiencias de investigación multidisciplinar, núm. 2, 2024, pp. 108-135.',
    'Urry, John, y Jonas Larsen. “Theories.” The Tourist Gaze 3.0, SAGE, 2011, pp. 1-23.',
    'Villegas Santibáñez, Hugo. Políticas agrícolas, cambios productivos y migración internacional en Tierra Caliente, Michoacán. 2007. El Colegio de la Frontera Norte, tesis de doctorado.',
    'Wiest, Raymond E. “Wage-Labor Migration and the Household in a Mexican Town.” Journal of Anthropological Research, vol. 29, núm. 3, 1973, pp. 180-209.',
    'Entrevistas (noviembre y diciembre de 2026): Maricela y Margarito, primera generación, regresan cada diciembre (video); Doraly, residente de Huetamo (respuestas escritas, citadas tal como las escribió); María, segunda generación (audio); Germán, 26 años sin poder volver (audio).'
  ]
};
