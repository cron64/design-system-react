import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { MailIcon, SearchIcon } from '../Icon/icons';
import { Input } from './Input';

const meta = {
  component: Input,
  tags: ['ai-generated', 'autodocs'],
  args: {
    label: 'Correo electrónico',
    placeholder: 'tu@correo.com',
    helperText: 'Nunca compartiremos tu correo',
  },
  argTypes: { icon: { control: false } },
  decorators: [(Story) => <div className="w-[280px]"><Story /></div>],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: <SearchIcon /> } };

export const Typing: Story = {
  args: { icon: <MailIcon /> },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Correo electrónico');
    await userEvent.type(input, 'arturo@correo.com');
    await expect(input).toHaveFocus();
    await expect(input).toHaveValue('arturo@correo.com');
  },
};

export const WithError: Story = {
  args: { label: 'Contraseña', type: 'password', placeholder: '', error: 'Mínimo 8 caracteres' },
  play: async ({ canvas }) => {
    const input = canvas.getByLabelText('Contraseña');
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(input).toHaveAccessibleDescription('Mínimo 8 caracteres');
  },
};

export const Disabled: Story = { args: { disabled: true, icon: <SearchIcon /> } };

export const WithoutLabel: Story = {
  args: { label: undefined, helperText: undefined, 'aria-label': 'Buscar', placeholder: 'Buscar…', icon: <SearchIcon /> },
};
