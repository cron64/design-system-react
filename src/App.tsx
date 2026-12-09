import { useState } from 'react';
import {
  ArrowRightIcon,
  Badge,
  Button,
  Card,
  CheckIcon,
  Checkbox,
  Input,
  PlusIcon,
  SearchIcon,
} from './components';
import { SignUpForm } from './examples/SignUpForm';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-lg font-semibold text-fg">{title}</h2>
      {children}
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <div data-theme={theme} className="min-h-svh bg-surface text-fg">
      <main className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold">Design System React</h1>
            <p className="text-sm text-muted">
              Los mismos componentes y tokens del archivo de Figma, ya en código.
            </p>
          </div>
          <Button
            variant="secondary"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
          </Button>
        </header>

        <Section title="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button icon={<PlusIcon />}>Agregar</Button>
            <Button variant="secondary">Secundario</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Eliminar</Button>
            <Button disabled>Deshabilitado</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg" icon={<ArrowRightIcon />}>
              Large
            </Button>
          </div>
        </Section>

        <Section title="Input">
          <div className="grid gap-6 sm:grid-cols-2">
            <Input label="Buscar" placeholder="Buscar productos" icon={<SearchIcon />} />
            <Input
              label="Correo electrónico"
              placeholder="tu@correo.com"
              helperText="Nunca compartiremos tu correo"
            />
            <Input label="Contraseña" type="password" error="Mínimo 8 caracteres" />
            <Input label="Empresa" placeholder="No editable" disabled />
          </div>
        </Section>

        <Section title="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">Borrador</Badge>
            <Badge tone="info">Nuevo</Badge>
            <Badge tone="success">Activo</Badge>
            <Badge tone="warning">Pendiente</Badge>
            <Badge tone="danger">Vencido</Badge>
          </div>
        </Section>

        <Section title="Checkbox">
          <div className="flex flex-wrap gap-8">
            <Checkbox label="Acepto los términos" description="Puedes cancelar cuando quieras." />
            <Checkbox label="Recordarme" defaultChecked />
            <Checkbox label="Seleccionar todo" checked="indeterminate" />
            <Checkbox label="No disponible" disabled />
          </div>
        </Section>

        <Section title="Card + composición">
          <div className="flex flex-wrap items-start gap-6">
            <Card
              className="max-w-[360px]"
              title="Plan Pro"
              description="Todo lo que necesitas para lanzar tu producto."
              footer={
                <>
                  <Button variant="ghost">Cancelar</Button>
                  <Button>Elegir plan</Button>
                </>
              }
            >
              <ul className="flex flex-col gap-2 text-sm">
                {['Proyectos ilimitados', 'Soporte prioritario', 'Dominio propio'].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckIcon className="text-success-fg" />
                    {f}
                  </li>
                ))}
              </ul>
            </Card>
            <SignUpForm />
          </div>
        </Section>
      </main>
    </div>
  );
}
