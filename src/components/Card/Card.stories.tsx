import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { SignUpForm } from '../../examples/SignUpForm';
import { Button } from '../Button/Button';
import { Card } from './Card';

const meta = {
  component: Card,
  tags: ['ai-generated', 'autodocs'],
  args: {
    title: 'Plan Pro',
    description: 'Todo lo que necesitas para lanzar tu producto.',
  },
  argTypes: { footer: { control: false }, children: { control: false } },
  decorators: [(Story) => <div className="w-[360px]"><Story /></div>],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <p className="text-sm">Contenido libre: esto es el slot children.</p>,
    footer: (
      <>
        <Button variant="ghost">Cancelar</Button>
        <Button>Elegir plan</Button>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Plan Pro' })).toBeVisible();
    await expect(canvas.getByText(/slot children/)).toBeVisible();
  },
};

export const WithoutFooter: Story = {
  args: { children: <p className="text-sm">Sin botones al pie.</p> },
};

export const TitleOnly: Story = { args: { description: undefined } };

// Composición: el formulario de registro del frame "Ejemplo" de Figma.
export const SignUpExample: Story = {
  decorators: [(Story) => <div className="w-[400px]"><Story /></div>],
  render: () => <SignUpForm />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Correo electrónico'), 'arturo@correo.com');
    await expect(canvas.getByLabelText('Correo electrónico')).toHaveValue('arturo@correo.com');
    await expect(canvas.getByRole('button', { name: 'Crear cuenta' })).toHaveAttribute('type', 'submit');
  },
};
