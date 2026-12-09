import { Badge, Button, Card, Input, MailIcon } from '../components';

// Mismo ejemplo que el frame "Ejemplo / Formulario de registro" en Figma:
// una pantalla armada solo con instancias de los componentes.
export function SignUpForm() {
  return (
    <Card className="max-w-[400px]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-fg">Crea tu cuenta</h2>
        <Badge tone="info">Gratis 14 días</Badge>
      </div>
      <p className="-mt-2 text-sm text-muted">Sin tarjeta de crédito. Cancela cuando quieras.</p>
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <Input
          label="Correo electrónico"
          type="email"
          placeholder="tu@correo.com"
          icon={<MailIcon />}
        />
        <Input label="Contraseña" type="password" error="Mínimo 8 caracteres" />
        <Button type="submit" size="lg" className="w-full">
          Crear cuenta
        </Button>
        <Button variant="ghost" className="w-full">
          Ya tengo cuenta
        </Button>
      </form>
    </Card>
  );
}
