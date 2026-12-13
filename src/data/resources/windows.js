import { CATEGORY_ID, RESOURCE_TYPE } from "../constants.js";
import { defineCategoryResources } from "./define-category-resources.js";

export const windowsResources = defineCategoryResources(CATEGORY_ID.WINDOWS, [
{
    id: "win-ram-check",
    title: "Comprobar el estado de la RAM",
    description: "Ejecutar diagnostico de memoria de Windows.",
    group: "Diagnostico",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["ram", "diagnostico", "windows"],
    commands: ["Windows + R", "mdsched.exe"],
  },
{
    id: "win-system-diagnostics-report",
    title: "Generar informe de diagnostico del sistema",
    description: "Crear un informe de Windows con avisos sobre rendimiento, controladores, servicios y configuracion del equipo.",
    group: "Diagnostico",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["rendimiento", "fallos", "errores", "diagnostico", "windows"],
    commands: ["CMD", "perfmon /report"],
    detailsHtml: `<p>Abre el <strong>Simbolo del sistema</strong>, ejecuta el comando y espera aproximadamente un minuto mientras Windows recopila los datos.</p>
      <p>Al terminar se abre un informe con el estado del sistema, advertencias de rendimiento y problemas que pueden estar relacionados con controladores, servicios o la configuracion. Sirve para detectar indicios de fallos, pero no los corrige automaticamente.</p>`,
  },
{
    id: "win-reliability-monitor",
    title: "Ver el historial de confiabilidad",
    description: "Consultar por dias los fallos de aplicaciones, Windows y hardware registrados en el equipo.",
    group: "Diagnostico",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["confiabilidad", "fallos", "errores", "diagnostico", "windows"],
    commands: ["Windows + R", "perfmon /rel"],
    detailsHtml: `<p>Abre el <strong>Monitor de confiabilidad</strong>, una linea de tiempo que resume los problemas detectados cada dia y muestra el indice de estabilidad del sistema (de 1 a 10).</p>
      <ul>
        <li>Selecciona un dia para revisar errores de aplicaciones, fallos de Windows, errores de hardware y otros errores.</li>
        <li>Los eventos informativos reflejan instalaciones o actualizaciones; no son fallos.</li>
        <li>Abre un evento para ver sus detalles tecnicos y relacionarlo con un programa, controlador o actualizacion instalada ese dia.</li>
      </ul>
      <p>Es util para localizar desde que fecha comenzo un problema. No repara errores ni determina por si solo su causa: complementalo con el Visor de eventos o el diagnostico especifico que corresponda.</p>`,
  },
{
    id: "win-disk-check",
    title: "Comprobar discos duros",
    description: "Usar chkdsk para revisar discos y reparar errores.",
    group: "Diagnostico",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["discos", "chkdsk"],
    commands: ["cmd - chkdsk", "cmd - chkdsk c: /f"],
  },
{
    id: "win-malware-removal",
    title: "Eliminacion de software malintencionado",
    description: "Abrir la herramienta MRT integrada en Windows.",
    group: "Seguridad",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["seguridad", "mrt", "malware"],
    commands: ["Windows + R", "mrt"],
  },
{
    id: "win-maintenance",
    title: "Mantenimiento del sistema",
    description: "Ejecutar el diagnostico de mantenimiento.",
    group: "Mantenimiento",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["mantenimiento", "diagnostico"],
    commands: ["MSDT -id MaintenanceDiagnostic"],
  },
{
    id: "win-remote-desktop",
    title: "Conexion a Escritorio remoto",
    description: "Abrir RDP para conectarse a otro equipo por nombre o IP.",
    group: "Red",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["rdp", "mstsc", "red"],
    commands: ["Windows + R", "mstsc"],
  },
{
    id: "win-temp-files",
    title: "Eliminar archivos temporales",
    description: "Ubicaciones rapidas para limpiar temporales.",
    group: "Mantenimiento",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["temporales", "limpieza"],
    commands: ["prefetch", "%temp%", "temp"],
  },
{
    id: "win-god-mode",
    title: "Activar modo dios",
    description: "Crear carpeta especial con accesos avanzados del Panel de control.",
    group: "Configuracion",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["godmode", "panel-control"],
    commands: ["GodMode.{ED7BA470-8E54465-825C-99712043E01C}"],
  },
{
    id: "win-bios-shortcut",
    title: "Iniciar BIOS desde el escritorio",
    description: "Acceso directo para reiniciar hacia firmware UEFI/BIOS.",
    group: "Configuracion",
    type: RESOURCE_TYPE.COMMAND,
    tags: ["bios", "uefi", "shutdown"],
    commands: ["Crear acceso directo", "shutdown /r /fw", "Ejecutar en modo Administrador"],
  }
]);
