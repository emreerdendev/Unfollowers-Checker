import type { Guide } from './types'

export const es: Guide[] = [
  {
    slug: 'see-who-unfollowed-you-on-instagram',
    title: 'Cómo ver quién no te sigue de vuelta en Instagram',
    description:
      'Instagram no te dice quién no te sigue de vuelta. Míralo gratis con un script de código abierto en GitHub, sin dar tu contraseña a ninguna app.',
    published: '2026-11-13',
    updated: '2026-11-30',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Instagram no te avisa cuando alguien te deja de seguir, y no tiene ninguna lista de personas que no te siguen de vuelta. La única forma de saberlo es comparar dos listas: las cuentas que sigues y las cuentas que te siguen.',
          'Con una cuenta pequeña puedes hacerlo a mano, pero a partir de unos cientos se vuelve poco práctico. Esta guía te muestra una forma gratuita de hacerlo automáticamente, sin instalar ninguna app ni darle tu contraseña a nadie.',
        ],
      },
      {
        heading: 'Qué necesitas',
        bullets: [
          'Un ordenador con un navegador de escritorio como Chrome, Edge, Firefox o Safari.',
          'Tener la sesión iniciada en instagram.com en ese navegador.',
          'Unos cinco minutos. Las cuentas grandes tardan más en analizarse.',
        ],
      },
      {
        heading: 'Paso a paso',
        steps: [
          'Abre la página de Instagram en Unfollowers Checker y pulsa “Copiar el código”.',
          'Ve a instagram.com en el mismo navegador y comprueba que tienes la sesión iniciada.',
          'Abre la consola de desarrollador: F12 o Ctrl+Shift+J en Windows y Linux, Cmd+Option+J en Mac. Haz clic en la pestaña Console (Consola).',
          'Pega el script y pulsa Enter. Aparecerá un panel en una esquina de la página.',
          'Pulsa “Analizar ahora”. El panel carga tus seguidores, compara con ellos a todas las cuentas que sigues y te muestra a todos los que no te siguen de vuelta.',
          'Si quieres, selecciona cuentas y deja de seguirlas. El panel espacia las peticiones y verifica con Instagram cada dejar de seguir.',
        ],
      },
      {
        heading: '¿Por qué un script de consola y no una app?',
        paragraphs: [
          'Instagram no tiene una API pública para las listas de seguidores. Las apps que lo prometen suelen pedirte tu usuario y contraseña e iniciar sesión desde sus propios servidores, lo que pone tu cuenta en riesgo.',
          'Un script que ejecutas en instagram.com usa la sesión que ya tienes iniciada. Tu contraseña nunca sale de tu navegador y no se envía nada a servidores de terceros. El script es de código abierto, así que puedes leer exactamente qué hace antes de ejecutarlo.',
        ],
      },
      {
        heading: 'El script en GitHub',
        paragraphs: [
          'El script es de código abierto y está en GitHub, en github.com/emreerdendev/Unfollowers-Checker, en el archivo public/instagram-unfollower.js. No necesitas cuenta de GitHub, Node.js ni Python, y no hay que clonar nada: la página de Instagram copia la versión actual por ti.',
          'Muestra quién no te sigue de vuelta en este momento. No puede decirte cuándo te dejó de seguir alguien.',
        ],
      },
      {
        heading: 'Consejos',
        bullets: [
          'Si el análisis se detiene a mitad, vuelve a abrir el panel: el progreso se guarda después de cada página, así que puedes continuar en lugar de empezar de cero.',
          'Mantén los tiempos predeterminados. Son lentos a propósito para parecer un uso normal.',
          'No dejes de seguir a cientos de cuentas de una sola vez. Reparte las limpiezas grandes en varios días.',
        ],
      },
    ],
  },
  {
    slug: 'are-instagram-unfollower-apps-safe',
    title: '¿Son seguras las apps de unfollowers de Instagram?',
    description:
      'Muchas apps de unfollowers piden tu contraseña de Instagram. Así distingues una herramienta arriesgada de una segura y reduces el riesgo de bloqueo.',
    published: '2026-11-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Si buscas “quién me dejó de seguir en Instagram” encontrarás decenas de apps. Algunas son inofensivas; otras ponen tu cuenta en riesgo de verdad. La diferencia suele reducirse a una cosa: lo que la herramienta te pide que le entregues.',
        ],
      },
      {
        heading: 'Señales de alarma',
        bullets: [
          'Te pide tu contraseña de Instagram. Que un tercero inicie sesión como tú puede marcarse como sospechoso, y no tienes ningún control sobre lo que hace con la sesión.',
          'Solo muestra parte de la lista y quiere una suscripción para “desbloquear” el resto.',
          'Promete mostrar quién ha visto tu perfil o tus historias. Instagram no expone esos datos, así que la promesa es falsa.',
          'No queda claro quién la hace, qué guarda ni adónde van tus datos.',
        ],
      },
      {
        heading: 'Alternativas más seguras',
        bullets: [
          'Herramientas que funcionan en tu propia sesión del navegador en instagram.com, así tu contraseña nunca sale de tu dispositivo.',
          'Herramientas que trabajan con la exportación oficial de datos de Instagram, que descargas tú mismo.',
          'Herramientas de código abierto, donde cualquiera puede leer el código y confirmar qué hace.',
        ],
      },
      {
        heading: 'Cómo evitar un bloqueo de acciones',
        paragraphs: [
          'Incluso una herramienta que nunca ve tu contraseña puede activar los límites de Instagram si actúa demasiado rápido. Instagram puede entonces bloquear temporalmente acciones como seguir y dejar de seguir.',
        ],
        bullets: [
          'Deja de seguir en tandas pequeñas, con pausas entre cada cuenta.',
          'Para si Instagram te muestra una advertencia y espera uno o dos días antes de continuar.',
          'No uses varias herramientas de automatización a la vez.',
        ],
      },
      {
        heading: 'Cómo lo gestiona Unfollowers Checker',
        paragraphs: [
          'Unfollowers Checker funciona como un script en tu propia sesión del navegador, nunca pide tu contraseña y no envía nada a sus propios servidores. Añade esperas aleatorias y pausas de enfriamiento, se detiene automáticamente cuando Instagram le pide que vaya más despacio y verifica cada dejar de seguir. Toda actividad automatizada conlleva algún riesgo, así que úsalo con cuidado.',
        ],
      },
    ],
  },
  {
    slug: 'bluesky-who-doesnt-follow-you-back',
    title: 'Cómo ver quién no te sigue de vuelta en Bluesky',
    description:
      'Mira gratis qué cuentas de Bluesky sigues y no te siguen de vuelta, y deja de seguirlas en bloque con el inicio de sesión oficial de Bluesky.',
    published: '2026-11-13',
    updated: '2026-12-13',
    platform: 'bluesky',
    sections: [
      {
        paragraphs: [
          'Bluesky muestra cuántos seguidores y seguidos tienes, pero no quién falta en una lista o en la otra. Como las listas de seguimiento de Bluesky son públicas, puedes compararlas sin iniciar sesión.',
        ],
      },
      {
        heading: 'Paso a paso',
        steps: [
          'Abre la página de Bluesky en Unfollowers Checker.',
          'Escribe tu identificador, por ejemplo nombre.bsky.social o tu dominio propio. También puedes pegar el enlace de tu perfil de bsky.app.',
          'Pulsa Comprobar. Verás todas las cuentas que sigues y que no te siguen de vuelta.',
          'Para dejar de seguir, pulsa “Iniciar sesión con Bluesky”. El inicio de sesión usa el OAuth oficial de Bluesky, así que nunca escribes una contraseña ni una contraseña de aplicación.',
          'Selecciona las cuentas que quieras y pulsa “Dejar de seguir a los seleccionados”.',
        ],
      },
      {
        heading: '¿Se puede ver quién te dejó de seguir en Bluesky?',
        paragraphs: [
          'No directamente: Bluesky te avisa cuando alguien te sigue, pero no cuando alguien deja de seguirte. Comparar tus dos listas muestra todas las cuentas que sigues y que ahora no te siguen, incluidas las que te dejaron de seguir.',
        ],
      },
      {
        heading: 'Conviene saber',
        bullets: [
          'Puedes revisar cualquier identificador público, no solo el tuyo. Dejar de seguir solo afecta a tu propia cuenta.',
          'No se guarda nada: las listas se obtienen, se comparan y se devuelven solo para esa petición.',
          'Las cuentas muy grandes se comparan hasta un límite, por lo que sus resultados pueden ser parciales.',
          'En Bluesky los seguimientos son públicos y no se pueden ocultar: cualquiera puede ver a quién sigues y quién te sigue.',
        ],
      },
    ],
  },
  {
    slug: 'download-your-x-twitter-archive',
    title: 'Cómo descargar tu archivo de datos de X (Twitter)',
    description:
      'Paso a paso: solicita tu archivo de datos de X, encuentra following.js y follower.js dentro y mira quién no te sigue de vuelta, sin la API de X.',
    published: '2026-11-13',
    platform: 'twitter',
    sections: [
      {
        paragraphs: [
          'X ya no ofrece una forma gratuita para que las herramientas lean listas de seguidores, pero aún puedes obtener tus propias listas: X permite a cada cuenta descargar un archivo con sus datos. Dos archivos de ese paquete, following.js y follower.js, son todo lo que necesitas para saber quién no te sigue de vuelta.',
        ],
      },
      {
        heading: 'Solicita el archivo',
        steps: [
          'En X, abre Más opciones (o el menú de tu perfil) y ve a Configuración y privacidad.',
          'Elige Tu cuenta y luego Descargar un archivo de tus datos.',
          'Confirma tu contraseña. X también puede enviarte un código de verificación a tu correo o teléfono.',
          'Pulsa Solicitar archivo.',
        ],
      },
      {
        heading: 'Espera a que esté listo',
        paragraphs: [
          'X prepara el archivo en segundo plano. Suele tardar alrededor de un día, a veces más en cuentas grandes. Recibirás un correo y una notificación en la app cuando esté listo, y la descarga sigue disponible durante unos días.',
        ],
      },
      {
        heading: 'Encuentra los dos archivos',
        steps: [
          'Descarga el archivo (un .zip) y descomprímelo.',
          'Abre la carpeta data que hay dentro.',
          'Busca following.js y follower.js. Las cuentas grandes pueden tener partes adicionales, como following-part1.js: guárdalas también.',
        ],
      },
      {
        heading: 'Compáralos',
        paragraphs: [
          'Abre la página de X en Unfollowers Checker y arrastra los dos archivos (y cualquier archivo de partes). La comparación se hace por completo en tu navegador: los archivos nunca se suben. Cada resultado enlaza al perfil en X, donde puedes dejar de seguir.',
        ],
      },
      {
        heading: 'Conviene saber',
        bullets: [
          'El archivo solo contiene ID de cuenta, no nombres de usuario, así que los resultados muestran ID. Al hacer clic en uno se abre el perfil correcto.',
          'El archivo es una instantánea. Para volver a comprobar más adelante, solicita uno nuevo.',
          'El resto del archivo (publicaciones, mensajes, configuración) no se lee: solo se usan los dos archivos de seguimiento.',
        ],
      },
    ],
  },
  {
    slug: 'github-who-doesnt-follow-you-back',
    title: 'Cómo ver quién no te sigue de vuelta en GitHub',
    description:
      'GitHub no muestra quién no te sigue de vuelta: míralo gratis y deja de seguirlos en bloque. ¿Buscas el script de GitHub para Instagram? También está aquí.',
    published: '2026-11-13',
    updated: '2026-11-30',
    platform: 'github',
    seeAlso: {
      text: '¿Buscas un script de GitHub para ver quién no te sigue en Instagram?',
      platform: 'instagram',
      link: 'Ver el script para Instagram',
    },
    sections: [
      {
        paragraphs: [
          'GitHub muestra cuánta gente te sigue y a cuántos sigues, pero no quién falta en una lista o en la otra. Como las listas de seguimiento de GitHub son públicas, se pueden comparar sin iniciar sesión.',
        ],
      },
      {
        heading: 'Paso a paso',
        steps: [
          'Abre la página de GitHub en Unfollowers Checker.',
          'Escribe un usuario de GitHub, el tuyo o el de cualquiera. También sirve un enlace al perfil.',
          'Pulsa Comprobar. Verás todas las cuentas que sigue ese usuario y que no le siguen de vuelta.',
          'Para limpiar tu propia lista, pulsa Iniciar sesión arriba. El inicio de sesión usa el OAuth oficial de GitHub; el token de acceso se queda en el servidor.',
          'Selecciona las cuentas que quieras y pulsa Dejar de seguir a los seleccionados.',
        ],
      },
      {
        heading: 'Conviene saber',
        bullets: [
          'Para ver cualquier cuenta pública no hace falta iniciar sesión. Dejar de seguir solo afecta a tu propia cuenta, y te pide confirmación antes.',
          'No se guarda nada: las listas se obtienen, se comparan y se devuelven solo para esa petición.',
          'Las cuentas muy grandes se comparan hasta un límite, por lo que sus resultados pueden ser parciales; la página te avisa cuando ocurre.',
        ],
      },
    ],
  },
  {
    slug: 'instagram-action-blocked',
    title: 'Acción bloqueada en Instagram: cuánto dura',
    description:
      'Cuánto suele durar un bloqueo de acciones en Instagram, por qué ocurre, si se puede quitar antes y cómo evitarlo cuando dejas de seguir cuentas.',
    published: '2026-11-13',
    updated: '2026-12-07',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'La mayoría de los bloqueos de acciones en Instagram se levantan en unas horas o unos pocos días. Deja de hacer la acción bloqueada, espera al menos un día y no sigas reintentándola: eso suele alargar el bloqueo.',
          '“Acción bloqueada” (o “Inténtalo de nuevo más tarde”) es una restricción temporal que Instagram aplica a una cuenta que hace algo demasiado, demasiado rápido. Suele afectar a acciones como seguir, dejar de seguir, dar me gusta o comentar, mientras el resto de la app sigue funcionando.',
        ],
      },
      {
        heading: 'Por qué ocurre',
        bullets: [
          'Muchos seguimientos o dejar de seguir en poco tiempo, lo que parece automatizado.',
          'Repetir una acción justo después de que Instagram la haya rechazado.',
          'Apps de terceros que inician sesión como tú o actúan en tu nombre.',
          'Una cuenta nueva o modificada recientemente, que Instagram vigila más de cerca.',
        ],
      },
      {
        heading: 'Los mensajes que puedes ver',
        bullets: [
          '“Acción bloqueada” o “Inténtalo de nuevo más tarde”: Instagram ha pausado un tipo de acción, como seguir o dar me gusta, durante un tiempo. Todo lo demás sigue funcionando.',
          '“Restringimos ciertas actividades para proteger a nuestra comunidad”: el mismo tipo de límite temporal, que aparece cuando la actividad parecía automatizada o spam.',
          'Un aviso de que tu cuenta está suspendida o desactivada es otra cosa: no es un bloqueo de acciones y esperar no lo levantará. En ese caso, sigue los pasos de ese aviso.',
        ],
      },
      {
        heading: 'Cuánto dura',
        paragraphs: [
          'Instagram no publica límites ni duraciones exactos. La mayoría de los bloqueos se levantan en unas horas o unos pocos días.',
          'Si la misma cuenta vuelve a bloquearse poco después, el siguiente bloqueo puede durar más. Reintentar mientras estás bloqueado también suele alargar la espera.',
        ],
      },
      {
        heading: '¿Se puede quitar antes?',
        paragraphs: [
          'En realidad no: ningún ajuste ni botón lo elimina. Reinstalar la app, cerrar sesión y volver a entrar o cambiar de red tampoco lo reinicia, porque el límite está en tu cuenta, no en tu teléfono.',
          'Lo que ayuda es no darle a Instagram motivos nuevos para mantenerlo: deja la acción bloqueada, quita las apps que no uses y usa la cuenta con normalidad (navegar, publicar, responder mensajes) uno o dos días antes de volver a seguir o dejar de seguir.',
        ],
      },
      {
        heading: 'Qué hacer',
        steps: [
          'Deja de hacer la acción que se bloqueó y no sigas reintentándola.',
          'Espera: deja pasar al menos un día antes de volver a intentarlo.',
          'Abre Configuración y actividad → Estado de la cuenta para ver si Instagram ha limitado algo más en tu cuenta.',
          'Revisa Configuración → Aplicaciones y sitios web, y quita cualquier app que no reconozcas o que ya no uses.',
          'Si crees que otra persona ha usado tu cuenta, cambia tu contraseña y activa la autenticación en dos pasos.',
          'Si el mensaje dice que fue un error, puedes decírselo a Instagram desde el propio aviso.',
        ],
      },
      {
        heading: 'Si dura más de unos días',
        paragraphs: [
          'Busca un motivo en Estado de la cuenta y comprueba que no haya sesiones abiertas en dispositivos que no reconozcas: Centro de cuentas → Contraseña y seguridad → Dónde has iniciado sesión.',
          'Si nada lo explica, infórmalo desde Configuración y actividad → Ayuda → Informar de un problema, y mantén en pausa la acción bloqueada hasta que se levante.',
        ],
      },
      {
        heading: 'Dejar de seguir sin que te bloqueen',
        bullets: [
          'Deja de seguir en tandas pequeñas, con pausas entre cada cuenta.',
          'Reparte una limpieza grande en varios días.',
          'Evita las herramientas que piden tu contraseña.',
        ],
      },
      {
        heading: 'Cómo lo gestiona Unfollowers Checker',
        paragraphs: [
          'El panel de Instagram de Unfollowers Checker funciona en tu propia sesión del navegador, añade esperas aleatorias y pausas de enfriamiento, y se detiene automáticamente cuando Instagram le pide que vaya más despacio. Toda actividad automatizada conlleva algún riesgo, así que mantén los tiempos predeterminados.',
        ],
      },
    ],
  },
  {
    slug: 'gitlab-who-doesnt-follow-you-back',
    title: 'Cómo ver quién no te sigue de vuelta en GitLab',
    description:
      'GitLab muestra tus seguidores y a quién sigues, pero no los compara. Así ves gratis quién no te sigue de vuelta en gitlab.com.',
    published: '2026-12-02',
    platform: 'gitlab',
    sections: [
      {
        paragraphs: [
          'Un perfil de GitLab tiene las pestañas “Followers” y “Following”, pero no muestra quién está en una y falta en la otra. La API de GitLab solo da esas listas a usuarios con sesión iniciada, así que inicias sesión con GitLab y revisas tu propia cuenta.',
        ],
      },
      {
        heading: 'Paso a paso',
        steps: [
          'Abre la página de GitLab en Unfollowers Checker.',
          'Pulsa “Iniciar sesión con GitLab”. El inicio de sesión usa el OAuth oficial de GitLab, así que nunca escribes tu contraseña en este sitio.',
          'Autoriza el acceso en gitlab.com. Se carga tu propia lista: todas las cuentas que sigues y que no te siguen de vuelta.',
          'Selecciona las cuentas que quieras y pulsa “Dejar de seguir a los seleccionados”. Se te pide confirmación antes de cambiar nada.',
        ],
      },
      {
        heading: 'Qué autorizas al iniciar sesión',
        paragraphs: [
          'Para dejar de seguir hace falta el permiso “api” de GitLab. Es amplio, pero GitLab no ofrece uno más limitado para esto. Unfollowers Checker lo usa solo para leer tus dos listas y dejar de seguir las cuentas que selecciones.',
          'Puedes retirar el acceso cuando quieras: en los ajustes de usuario de GitLab, abre “Applications” y revoca Unfollowers Checker en “Authorized applications” (Revoke).',
        ],
      },
      {
        heading: 'Dejar de seguir a mano',
        paragraphs: [
          'Para una o dos cuentas no necesitas ninguna herramienta: abre el perfil de GitLab de esa persona, o pasa el cursor sobre su nombre, y pulsa “Unfollow”.',
        ],
      },
      {
        heading: 'Conviene saber',
        bullets: [
          'Funciona con cuentas de gitlab.com, también gratuitas. GitLab autoalojado todavía no es compatible.',
          'GitLab limita a cuántas personas puede seguir una cuenta, así que limpiar seguidos antiguos también deja sitio para otros nuevos.',
          'Desactivar “Enable follow users” en tus preferencias de GitLab no sirve para ocultar tu lista: GitLab borra entonces todos tus seguidores y seguidos actuales.',
          'No se guarda nada: las listas se obtienen, se comparan y se devuelven solo para esa petición.',
        ],
      },
    ],
  },
  {
    slug: 'mastodon-who-doesnt-follow-you-back',
    title: 'Cómo ver quién no te sigue de vuelta en Mastodon',
    description:
      'Mastodon muestra los seguimientos mutuos, pero no quién no te sigue de vuelta. Así los ves gratis en cualquier instancia y dejas de seguirlos.',
    published: '2026-12-02',
    platform: 'mastodon',
    sections: [
      {
        paragraphs: [
          'Mastodon tiene en sus preferencias la página “Siguiendo y seguidores”. Puede mostrar seguidores, seguidos o cuentas mutuas, pero no tiene un filtro para las que no te siguen de vuelta. Si tus listas son públicas, se pueden comparar sin iniciar sesión.',
        ],
      },
      {
        heading: 'Paso a paso',
        steps: [
          'Abre la página de Mastodon en Unfollowers Checker.',
          'Escribe tu usuario completo con el formato user@instancia, por ejemplo nombre@mastodon.social. La instancia importa, porque el mismo nombre de usuario puede existir en muchos servidores.',
          'Pulsa Comprobar. Verás todas las cuentas que sigues y que no te siguen de vuelta.',
          'Para dejar de seguir, pulsa “Iniciar sesión con Mastodon”. El inicio de sesión usa el OAuth oficial de Mastodon y por ahora funciona con cuentas de mastodon.social.',
          'Selecciona las cuentas que quieras y pulsa “Dejar de seguir a los seleccionados”.',
        ],
      },
      {
        heading: 'Si estás en otra instancia',
        paragraphs: [
          'Puedes revisar tu cuenta igualmente: solo el inicio de sesión está limitado a mastodon.social. Para dejar de seguir, abre “Siguiendo y seguidores” en las preferencias de tu instancia, marca las cuentas de la lista y elige “Dejar de seguir a los usuarios seleccionados”.',
        ],
      },
      {
        heading: 'Si tus listas están ocultas',
        paragraphs: [
          'Mastodon permite ocultar tus seguidos y seguidores en tu perfil. Cuando están ocultos, las listas no se pueden comparar, y la página te lo indica en lugar de mostrar un resultado. Muéstralos en tu perfil, haz la comprobación y vuelve a ocultarlos si quieres.',
        ],
      },
      {
        heading: 'Conviene saber',
        bullets: [
          'Puedes revisar cualquier cuenta con listas públicas, no solo la tuya. Dejar de seguir solo afecta a tu propia cuenta.',
          'Algunos servidores rechazan las peticiones anónimas. En ese caso la página muestra un error en lugar de una lista.',
          'Las cuentas muy grandes se comparan hasta un límite, por lo que sus resultados pueden ser parciales.',
          'No se guarda nada: las listas se obtienen, se comparan y se devuelven solo para esa petición.',
        ],
      },
    ],
  },
  {
    slug: 'unfollower-apps-scripts-or-by-hand',
    title: '¿App, script o a mano? Cómo ver quién no te sigue',
    description:
      'Cuatro formas de ver quién no te sigue: a mano, la exportación de datos, un script en el navegador o una app. Qué te pide cada una y qué riesgo tiene.',
    published: '2026-12-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Hay cuatro formas de saber quién no te sigue de vuelta: revisarlo a mano, descargar tus datos de la plataforma, ejecutar un script en tu navegador o usar una app o una web. Se diferencian en lo que te piden entregar, en lo actualizado que está el resultado y en el riesgo que conllevan.',
          'No hay un método que sea el mejor en todas partes. El adecuado depende de la plataforma, del tamaño de tu cuenta y de cuánto confíes en la herramienta. Aquí tienes una comparación honesta, incluidos los casos en los que una herramienta no compensa.',
        ],
      },
      {
        heading: 'Revisarlo a mano',
        paragraphs: [
          'Abre la lista de cuentas que sigues y, para cada una, comprueba si también está en tu lista de seguidores. La mayoría de plataformas permiten buscar dentro de la lista de seguidores, lo que acelera el proceso.',
        ],
        bullets: [
          'Ventaja: sin herramientas, nada que instalar y ningún riesgo para tu cuenta.',
          'Inconveniente: es lento y resulta fácil equivocarse a partir de un centenar de cuentas.',
          'Ideal para: cuentas pequeñas o para comprobar a unas pocas personas concretas.',
        ],
      },
      {
        heading: 'La exportación de datos de la plataforma',
        paragraphs: [
          'Instagram (Centro de cuentas → Tu información y permisos → Descargar tu información) y X (Configuración y privacidad → Tu cuenta → Descargar un archivo de tus datos) te permiten descargar una copia de tus datos, incluidas las cuentas que sigues y las que te siguen. Después comparas las dos listas tú mismo o con una herramienta que lea esos archivos.',
        ],
        bullets: [
          'Ventaja: es oficial y nadie inicia sesión en tu nombre.',
          'Inconveniente: hay que esperar a la exportación (en X suele tardar alrededor de un día) y el resultado es una foto de ese momento.',
          'Ideal para: X, donde es la única vía gratuita, y para quien prefiera no ejecutar código.',
        ],
      },
      {
        heading: 'Un script en tu navegador',
        paragraphs: [
          'Un script se ejecuta en la propia web de la plataforma, en la sesión que ya tienes iniciada. Lee tus listas igual que lo hace la web y las compara en tu dispositivo.',
        ],
        bullets: [
          'Ventaja: tu contraseña nunca se comparte y la lista está actualizada.',
          'Inconveniente: necesitas un navegador de escritorio, e ir demasiado rápido puede activar límites o un bloqueo temporal de acciones.',
          'Ejecuta solo scripts cuyo código fuente puedas leer. El código pegado en la consola tiene acceso total a tu cuenta, y precisamente por eso los estafadores piden a la gente que pegue código.',
          'Ideal para: Instagram, que no tiene una API pública para las listas de seguidores.',
        ],
      },
      {
        heading: 'Apps y webs',
        paragraphs: [
          'Aquí la clave es cómo obtiene la herramienta tus listas. En GitHub, Bluesky y la mayoría de cuentas de Mastodon, las listas de seguidores son públicas, así que a una herramienta le basta un nombre de usuario y las lee mediante la API oficial de la plataforma. En GitLab las listas no son públicas, así que una herramienta debería usar el botón oficial «Iniciar sesión con GitLab». En ambos casos nunca escribes una contraseña en la herramienta.',
          'Instagram y X no tienen una API gratuita para las listas de seguidores. Una app que aun así las promete suele pedirte la contraseña e iniciar sesión desde sus propios servidores, lo que puede hacer que marquen tu cuenta.',
        ],
        bullets: [
          'Te pide la contraseña de Instagram o de X.',
          'Muestra parte de la lista y cobra por «desbloquear» el resto.',
          'Promete mostrar quién ha visitado tu perfil. Ninguna plataforma comparte ese dato.',
          'No dice quién la hace, qué guarda ni adónde van tus datos.',
        ],
      },
      {
        heading: 'Qué método para cada plataforma',
        bullets: [
          'Instagram: a mano en cuentas pequeñas, la exportación de datos si no te importa esperar, o un script de código abierto para una lista actualizada. Evita las apps que piden tu contraseña.',
          'X (Twitter): el archivo de tus datos. La API gratuita de X no lee listas de seguidores, así que es la única fuente gratuita.',
          'GitHub, Bluesky y Mastodon: una herramienta que use la API pública. Basta con el nombre de usuario.',
          'GitLab: una herramienta que use el inicio de sesión oficial de GitLab, porque las listas no son públicas.',
        ],
      },
      {
        heading: 'Cinco preguntas para cualquier herramienta',
        steps: [
          '¿Me pide la contraseña? Si es así, busca otra.',
          '¿Puedo leer su código fuente?',
          '¿Guarda mis listas? ¿Dónde?',
          '¿Quién la hace y cómo puedo contactar con esa persona?',
          '¿Promete algo que la plataforma no comparte, como las visitas al perfil?',
        ],
      },
      {
        heading: 'Dónde encaja Unfollowers Checker',
        paragraphs: [
          'Unfollowers Checker usa el método que corresponde a cada plataforma: la API pública en GitHub, Bluesky y Mastodon, el inicio de sesión oficial en GitLab, tu archivo de datos en X y un script de consola de código abierto en Instagram. Nunca pide una contraseña y no guarda nada en sus servidores.',
          'Muestra quién no te sigue de vuelta ahora mismo; no puede decirte cuándo dejó de seguirte alguien. Y si solo sigues a unas pocas decenas de cuentas, revisarlo a mano funciona igual de bien.',
        ],
      },
    ],
  },
]
