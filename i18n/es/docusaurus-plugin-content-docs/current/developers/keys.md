---
title: "Crea y cuida una clave"
sidebar_label: "Claves"
description: "Crea una clave de la API de Tilawah solo con los permisos que necesita, vuelve a verla en los diez minutos tras iniciar sesión, renuévala sin cortes o revócala."
sidebar_position: 1
topics: [api, keys, security]
---

Una clave actúa en tu nombre, así que dale lo menos que necesite.

## Crear uno {#make}

Abre **Configuración**, luego **Conexiones**, luego **Claves**. Elige un nombre que reconozcas dentro de un año, qué puede hacer y cuándo termina: en 30 días, 90 días o un año.

| Puede | Permiso |
|---|---|
| Leer sesiones y horas libres | `sessions:read` |
| Leer hifz y repaso | `hifz:read` |
| Leer tareas y notas del docente | `homework:read` |
| Pedir y mover sesiones | `sessions:write` |
| Marcar tareas como hechas | `homework:write` |
| Cancelar sesiones | `sessions:delete` |

Cancelar está apagado si no lo marcas.

## Vuelve a verla {#show}

Una clave se puede mostrar durante los **diez minutos después de iniciar sesión**. Más tarde, inicia sesión otra vez y elige **Mostrar**. Con la verificación en dos pasos activada, se pide además un código nuevo.

## Mantenla segura {#safe}

Su sitio es un servidor o un gestor de contraseñas, nunca una página web, una app o un repositorio público. Quien la tenga puede hacer lo que ella puede.

## Renuévala {#renew}

**Renovar** te da una clave nueva con el mismo nombre y los mismos permisos. La anterior sirve un día más, lo que da tiempo para cambiarla.

## Detenlo {#revoke}

**Revocar** termina una clave al instante. Si una se filtró, revócala primero y busca la causa después. La lista muestra cuándo se usó cada una por última vez.

## Comprueba qué puede hacer una clave {#check}

```bash
curl "https://gejirwkltchrlhmfavpv.supabase.co/functions/v1/api/v1/token" \
  -H "Authorization: Bearer $TILAWAH_KEY"
```

Responde con los permisos de la clave y su fecha de fin.
