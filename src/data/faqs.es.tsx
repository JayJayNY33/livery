import { PhoneLink } from '../components/PhoneLink'
import type { Faq } from './faqs'
import { Main, Secondary, UrgentInline, UrgentLines } from './faqParts'
import { EMAIL, EMAIL_HREF } from './site'

/*
 * Spanish translation of faqs.tsx. Keep the same numbers, categories and meaning;
 * when an English answer changes, update this one too.
 */
export const FAQS_ES: Faq[] = [
  {
    n: 1,
    category: 'services',
    question: '¿Qué servicios ofrece Fast Track Car Service?',
    answer: (
      <p>
        Fast Track Car Service ofrece transporte médico que no es de emergencia (NEMT, por sus siglas en inglés), y
        ayuda a los pacientes a ir y volver de sus citas médicas de forma segura, cómoda y confiable. Sabemos lo
        importante que es contar con un transporte confiable cuando se trata de su salud. Nuestra meta es que cada viaje
        sea lo más práctico, cómodo y tranquilo posible.
      </p>
    ),
  },
  {
    n: 2,
    category: 'services',
    question: '¿Qué zonas cubre Fast Track Car Service?',
    answer: (
      <p>
        Fast Track Car Service tiene su sede en Long Island, Nueva York, y atiende a clientes elegibles en todas
        nuestras zonas de servicio aprobadas. Comuníquese con nuestra oficina para confirmar la disponibilidad de
        transporte en su zona.
      </p>
    ),
  },
  {
    n: 3,
    category: 'services',
    question: '¿Ofrecen transporte a citas de diálisis?',
    answer: (
      <p>
        ¡Sí! Ayudamos a los pacientes a ir y volver de sus tratamientos de diálisis programados. Entendemos lo
        importante que es un transporte constante para los pacientes que dependen de atención médica continua. Nuestro
        equipo trabaja para ofrecer horarios confiables y un viaje cómodo.
      </p>
    ),
  },
  {
    n: 4,
    category: 'services',
    question: '¿Ofrecen transporte a médicos, hospitales y especialistas?',
    answer: (
      <p>
        Nuestros servicios de transporte pueden incluir citas de atención primaria, visitas a especialistas,
        procedimientos ambulatorios, terapia física, rehabilitación y otras citas médicas elegibles.
      </p>
    ),
  },
  {
    n: 5,
    category: 'medicaid',
    question: '¿Aceptan solicitudes de transporte de Medicaid?',
    answer: (
      <p>
        Fast Track Car Service trabaja con arreglos de transporte de Medicaid a través de Medical Answering Services
        (MAS), sujeto a elegibilidad, autorización y asignación. Comuníquese con nuestra oficina si necesita ayuda para
        entender el proceso de transporte.
      </p>
    ),
  },
  {
    n: 6,
    category: 'medicaid',
    question: '¿Cómo pido a Fast Track Car Service como mi proveedor de transporte?',
    answer: (
      <p>
        Al coordinar un viaje elegible de Medicaid a través de MAS, puede preguntar si pueden asignar a Fast Track Car
        Service como su proveedor de transporte preferido. La selección del proveedor depende de los requisitos y la
        disponibilidad de MAS. Para pedir a Fast Track Car Service, comuníquese con MAS al{' '}
        <strong>
          <PhoneLink phone="mas" />
        </strong>
        .
      </p>
    ),
  },
  {
    n: 7,
    category: 'ride',
    question: '¿Puedo pedir el mismo chofer para mis citas regulares?',
    answer: (
      <p>
        Entendemos que la familiaridad y la constancia son importantes, sobre todo para los pacientes con citas
        recurrentes. Hacemos todo lo posible por respetar su preferencia de chofer cuando los horarios y la
        disponibilidad lo permiten. Nuestros choferes son como familia, y todos nosotros nos preocupamos por cada
        cliente.
      </p>
    ),
  },
  {
    n: 8,
    category: 'ride',
    question: '¿Qué pasa si mi cita médica se atrasa?',
    answer: (
      <>
        <p>
          Si su cita se atrasa, comuníquese con nuestra oficina lo antes posible. Trabajaremos con usted para coordinar
          su viaje de regreso según los horarios y la autorización del viaje.
        </p>
        <p>
          <Main />
          <br />
          <Secondary />
          <UrgentLines />
        </p>
      </>
    ),
  },
  {
    n: 9,
    category: 'medicaid',
    question: '¿Puedo programar transporte recurrente para citas médicas semanales? ¿Qué es una orden permanente?',
    answer: (
      <>
        <p>
          <strong>¡Sí!</strong> Muchos pacientes necesitan viajes regulares para diálisis, terapia física,
          rehabilitación u otros tratamientos continuos. Una <strong>orden permanente</strong> (standing order) es un
          arreglo de transporte recurrente para citas con un horario fijo, por ejemplo, lunes, miércoles y viernes.
        </p>
        <p>
          <strong>Beneficios de una orden permanente:</strong>
        </p>
        <ul>
          <li>
            <strong>Horarios más fáciles:</strong> Una vez aprobada y establecida, los viajes recurrentes se pueden
            programar con anticipación sin tener que coordinar cada viaje por separado.
          </li>
          <li>
            <strong>Transporte constante:</strong> Un horario regular ayuda a nuestro equipo de despacho a coordinar
            choferes y rutas.
          </li>
          <li>
            <strong>Menos estrés:</strong> Los pacientes y cuidadores pueden concentrarse en la atención médica.
          </li>
          <li>
            <strong>Mejor planificación:</strong> Avisar con anticipación ayuda a reducir problemas de último momento.
          </li>
          <li>
            <strong>Tranquilidad:</strong> Los arreglos recurrentes dan más confianza.
          </li>
        </ul>
        <p>
          <strong>¿Cómo establezco una?</strong> Comuníquese con su cuidador o coordinador de atención para establecer
          una orden permanente a través de MAS al{' '}
          <strong>
            <PhoneLink phone="mas" />
          </strong>
          . Puede pedir a Fast Track como su proveedor preferido, sujeto a la aprobación, asignación y disponibilidad de
          MAS.
        </p>
        <p>
          <strong>En Fast Track Car Service creemos que el transporte debe ser una preocupación menos.</strong>
        </p>
        <p className="faq-note">
          <em>
            Las órdenes permanentes dependen de los requisitos de elegibilidad, aprobación y horarios; no garantizan un
            chofer ni un proveedor específico.
          </em>
        </p>
      </>
    ),
  },
  {
    n: 10,
    category: 'about',
    question: '¿Qué hace diferente a Fast Track Car Service de otras compañías de transporte?',
    answer: (
      <>
        <p>
          Creemos que el transporte médico es mucho más que ir de un lugar a otro. Se trata de un servicio confiable,
          compasivo y personalizado, y de tratar a cada pasajero con dignidad, respeto, paciencia y profesionalismo.
        </p>
        <p>
          <strong>
            Después de una cita larga, sobre todo de diálisis u otros tratamientos, entendemos que los pacientes quieren
            llegar a casa lo más pronto y cómodamente posible.
          </strong>
        </p>
        <p>
          Por eso nuestro equipo hace todo lo razonablemente posible para atender a los clientes y coordinar un regreso
          más temprano cuando se pueda. Si su cita termina antes, comuníquese con nuestra oficina. Según la
          disponibilidad de choferes, los horarios y la autorización del transporte, haremos lo posible por llevarle a
          casa más pronto en lugar de hacerle esperar sin necesidad.
        </p>
        <p>
          Valoramos las relaciones duraderas y nos esforzamos por dar la atención personal, la flexibilidad y el
          cuidado que nuestros clientes merecen.
        </p>
        <p>
          <strong>En Fast Track, usted es mucho más que otro viaje.</strong>
        </p>
      </>
    ),
  },
  {
    n: 11,
    category: 'ride',
    question:
      '¿Puede un familiar o cuidador coordinar el transporte de un paciente, agregar pasajeros o pedir arreglos especiales?',
    answer: (
      <>
        <p>
          Sí. Los familiares y cuidadores pueden ayudar a coordinar el transporte. Para viajes de Medicaid, comuníquese
          con{' '}
          <strong>
            MAS al <PhoneLink phone="mas" />
          </strong>{' '}
          para coordinar el transporte y pedir pasajeros adicionales o arreglos especiales. Una vez coordinado,
          comuníquese con Fast Track para:
        </p>
        <ul>
          <li>
            <strong>Confirmar su viaje:</strong> Verificar que la solicitud se recibió y se asignó a Fast Track.
          </li>
          <li>
            <strong>Verificar pasajeros adicionales:</strong> Confirmar que se incluyeron los cuidadores o familiares
            aprobados.
          </li>
          <li>
            <strong>Hablar sobre sillas de ruedas y andadores:</strong> Usamos sedanes estándar, incluidos Hyundai
            Sonata y Elantra, <strong>no vehículos accesibles para sillas de ruedas</strong>. No podemos transportar a
            un pasajero sentado en una silla de ruedas. Si el pasajero puede pasarse de forma segura a un asiento
            normal, es posible que podamos llevar una silla de ruedas plegable o un andador que quepa de forma segura en
            el maletero; por favor, confírmelo con nosotros con anticipación.
          </li>
          <li>
            <strong>Asientos de seguridad y elevadores para niños:</strong> Los clientes son responsables de traer su
            propio asiento de seguridad o elevador adecuado para la edad y el tamaño del niño. Si no tiene uno, avísenos
            con anticipación para programar su viaje con un asiento de Fast Track. Avise también a MAS y asegúrese de
            que el asiento esté bien instalado, como lo exige la ley de Nueva York.
          </li>
          <li>
            <strong>Necesidades especiales de transporte:</strong> Infórmenos sobre limitaciones de movilidad,
            necesidades de asistencia e instrucciones de recogida.
          </li>
          <li>
            <strong>Información de recogida:</strong> Verifique el lugar, la hora y las instrucciones de recogida.
          </li>
        </ul>
        <p className="faq-important">
          <strong>Importante:</strong> Los pasajeros adicionales y los arreglos especiales deben ser autorizados por MAS
          cuando se requiera. Los pacientes que deben permanecer sentados en una silla de ruedas deben pedir a MAS
          transporte accesible para sillas de ruedas.
        </p>
        <p>
          Nos esforzamos por atender las necesidades de cada persona, manteniendo la seguridad y la comodidad como
          nuestras principales prioridades.
        </p>
        <p>
          <Main /> | <Secondary />
          <UrgentInline />
        </p>
      </>
    ),
  },
  {
    n: 12,
    category: 'ride',
    question: '¿Qué debo hacer si necesito cancelar mi viaje, y por qué es importante evitar las ausencias?',
    answer: (
      <>
        <p>
          Entendemos que los planes pueden cambiar.{' '}
          <strong>
            Le pedimos amablemente al menos cuatro (4) horas de aviso para cancelar, siempre que sea posible.
          </strong>
        </p>
        <p>
          <strong>¿Por qué es importante?</strong>
        </p>
        <ul>
          <li>
            <strong>El tiempo de los choferes:</strong> Un viaje enviado sin necesidad usa tiempo y recursos.
          </li>
          <li>
            <strong>Otros pacientes:</strong> Avisar con anticipación puede permitirnos atender a otro paciente.
          </li>
          <li>
            <strong>Ausencias (no-shows):</strong> Si un paciente no está disponible al momento de la recogida y no nos
            avisó, el viaje puede registrarse como ausencia según los procedimientos aplicables.
          </li>
          <li>
            <strong>Viajes sin pago:</strong> Por lo general, los proveedores no reciben pago por viajes no
            completados, incluidas las ausencias.
          </li>
          <li>
            <strong>Horarios confiables:</strong> Su cooperación nos ayuda a atender a todos.
          </li>
        </ul>
        <p>
          <strong>¿Menos de cuatro horas de aviso?</strong> Llame de inmediato. Es mejor cancelar tarde que hacer que un
          chofer llegue para un viaje innecesario. Una cancelación tardía no significa automáticamente una ausencia.
        </p>
        <p>
          Avise a MAS cuando se requiera para actualizar o cancelar su viaje autorizado,{' '}
          <strong>y comuníquese directamente con Fast Track</strong> para que nuestro equipo de despacho pueda avisar al
          chofer.
        </p>
        <p>
          <Main /> | <Secondary /> | <strong>MAS:</strong> <PhoneLink phone="mas" />
          <UrgentInline />
        </p>
        <p>
          <strong>Una pequeña cortesía hace una gran diferencia. Gracias por ayudarnos a atender mejor a todos.</strong>
        </p>
      </>
    ),
  },
  {
    n: 13,
    category: 'medicaid',
    question: '¿Con cuánta anticipación debo programar mi transporte médico? ¿Y si tengo una cita urgente?',
    answer: (
      <>
        <p>
          <strong>Citas regulares:</strong> Los pacientes deben comunicarse con MAS{' '}
          <strong>con al menos tres (3) días de anticipación</strong> para coordinar el transporte. Programar con
          anticipación ayuda a MAS a procesar las solicitudes y a nuestro equipo de despacho a planificar rutas y
          choferes.
        </p>
        <p>
          <strong>Citas urgentes o de último momento:</strong> Si una cita médicamente necesaria e inesperada no se
          puede programar con tres días de anticipación,{' '}
          <strong>comuníquese con MAS y con Fast Track lo antes posible.</strong>
        </p>
        <ul>
          <li>
            <strong>MAS:</strong> Explique la urgencia y pida la autorización del transporte.
          </li>
          <li>
            <strong>Fast Track:</strong> Indíquenos la fecha y hora de la cita, el lugar de recogida y sus necesidades
            de transporte.
          </li>
          <li>
            <strong>Disponibilidad:</strong> Revisaremos si el viaje cabe en nuestro horario.
          </li>
          <li>
            <strong>Confirmación:</strong> El servicio depende de la autorización de MAS, la disponibilidad de choferes
            y de poder atenderle de forma segura.
          </li>
        </ul>
        <p>
          Haremos todo lo razonablemente posible para atender solicitudes urgentes, pero no podemos garantizar un viaje
          de último momento.
        </p>
        <p>
          <Main /> | <Secondary /> | <strong>MAS:</strong> <PhoneLink phone="mas" />
          <UrgentInline />
        </p>
        <p className="faq-important">
          <em>
            En emergencias médicas que ponen en peligro la vida, llame al <a href="tel:911">911</a>. Fast Track no es un
            servicio de ambulancia. Confirme las reglas de aviso previo de MAS y sus excepciones antes de depender de la
            guía de tres días.
          </em>
        </p>
      </>
    ),
  },
  {
    n: 14,
    category: 'services',
    question: '¿Trabajan con hogares de ancianos, centros de rehabilitación y centros médicos?',
    answer: (
      <p>
        Los consultorios médicos, coordinadores de salud, centros de rehabilitación y otras organizaciones pueden
        comunicarse con nosotros para hablar de sus necesidades de transporte y de los arreglos de servicio
        disponibles.
      </p>
    ),
  },
  {
    n: 15,
    category: 'about',
    question: '¿Cómo me comunico con Fast Track Car Service?',
    answer: (
      <>
        <p>
          Nuestro equipo puede responder preguntas sobre los servicios de transporte, horarios, órdenes permanentes y
          disponibilidad.
        </p>
        <p>
          <Main />
          <br />
          <Secondary long />
          <br />
          <strong>Correo electrónico:</strong> <a href={EMAIL_HREF}>{EMAIL}</a>
          <br />
          <strong>Citas con MAS:</strong> <PhoneLink phone="mas" />
          <UrgentLines />
        </p>
      </>
    ),
  },
]
