import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { ArrowRightIcon, PlusIcon } from '../Icon/icons';
import { Button } from './Button';

const meta = {
  component: Button,
  tags: ['ai-generated', 'autodocs'],
  args: { children: 'Button' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { children: 'Guardar' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Guardar' })).toHaveAttribute('type', 'button');
  },
};

export const Secondary: Story = { args: { variant: 'secondary', children: 'Secundario' } };
export const Ghost: Story = { args: { variant: 'ghost', children: 'Cancelar' } };
export const Danger: Story = { args: { variant: 'danger', children: 'Eliminar' } };
export const WithIcon: Story = { args: { icon: <PlusIcon />, children: 'Agregar' } };

export const Disabled: Story = {
  args: { disabled: true, children: 'Deshabilitado' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Deshabilitado' })).toBeDisabled();
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg" icon={<ArrowRightIcon />}>Large</Button>
    </div>
  ),
};

// Comprueba que los tokens y Tailwind cargaron: bg-primary = --bg-primary (#4F46E5 en Light).
export const CssCheck: Story = {
  args: { children: 'Enviar' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Enviar' });
    await expect(getComputedStyle(button).backgroundColor).toBe('rgb(79, 70, 229)');
    await expect(getComputedStyle(button).borderTopLeftRadius).toBe('8px');
  },
};
