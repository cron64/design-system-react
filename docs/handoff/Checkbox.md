# Handoff — Checkbox

> Úsalo como descripción del PR.

## Qué se agrega

Componente `Checkbox`: casilla con etiqueta y descripción opcional, con estados marcado, sin marcar, indeterminado y deshabilitado.

- Figma: [Checkbox en Design-system-React](https://www.figma.com/design/ZJdRsAVXjbzKBYargqhRcc/Design-system-React?node-id=10-98)
- Referencia de hover / focus: [estados CSS](https://www.figma.com/design/ZJdRsAVXjbzKBYargqhRcc/Design-system-React?node-id=10-100)
- Storybook: `Components/Checkbox` (`npm run storybook`). Cuando esté publicado, poner aquí la URL.

## Archivos

| Archivo | Cambio |
| --- | --- |
| `src/components/Checkbox/Checkbox.tsx` | Nuevo componente |
| `src/components/Checkbox/Checkbox.stories.tsx` | 6 historias, 5 con pruebas de interacción |
| `src/components/index.ts` | Export de `Checkbox` |
| `src/App.tsx` | Sección Checkbox en la página de muestra |
| `src/index.css` | Se agrega `--radius-full: 999px` (faltaba respecto a Figma) |

## API

```tsx
<Checkbox label="Acepto los términos" description="Puedes cancelar cuando quieras." />
<Checkbox label="Seleccionar todo" checked="indeterminate" onCheckedChange={setAll} />
```

| Prop | Tipo | Por defecto | Figma |
| --- | --- | --- | --- |
| `label` | `string` | obligatorio | label (Text) |
| `description` | `string` | — | description + showDescription |
| `checked` | `boolean \| "indeterminate"` | — (controlado) | checked (variante) |
| `defaultChecked` | `boolean` | `false` | — |
| `onCheckedChange` | `(checked: boolean) => void` | — | — |
| `disabled` | `boolean` | `false` | disabled (variante) |

También acepta los atributos nativos del input (`name`, `value`, `required`…).

Hover y focus se resuelven en CSS (`hover:border-focus`, `focus-visible:ring-focus`); no son props.

## Accesibilidad

- Input nativo `type="checkbox"`: rol checkbox, se marca con Espacio.
- Todo el texto es clickeable (`<label htmlFor>`).
- La descripción va enlazada con `aria-describedby`.
- `indeterminate` se pone por JS y el navegador lo expone como `aria-checked="mixed"`.

## Tokens

No hay tokens nuevos. Usa `bg-primary`, `border-strong`, `border-focus`, `text-default`, `text-muted`, `text-on-primary`, `radius-sm`, `spacing-2`.

Revisión de tokens Figma ↔ código: 57 de 58 coincidían; el que faltaba (`radius/full`) se agrega en este cambio.

## Cómo probarlo

```bash
npx vitest --project storybook run   # 28 pruebas
npx tsc -b
```

Revisión visual contra Figma hecha en claro: default, hover, focus, marcado, indeterminado, deshabilitado.
