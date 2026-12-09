import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { Checkbox } from './Checkbox';

const meta = {
  component: Checkbox,
  tags: ['ai-generated', 'autodocs'],
  args: {
    label: 'Acepto los términos',
    description: 'Puedes cancelar cuando quieras.',
    onCheckedChange: fn(),
  },
  argTypes: {
    checked: { control: 'inline-radio', options: [undefined, false, true, 'indeterminate'] },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

// Interacción: hacer clic en el texto marca la casilla y avisa con onCheckedChange.
export const Default: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const box = canvas.getByRole('checkbox', { name: 'Acepto los términos' });
    await expect(box).not.toBeChecked();
    await userEvent.click(canvas.getByText('Acepto los términos'));
    await expect(box).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledWith(true);
    await expect(box).toHaveAccessibleDescription('Puedes cancelar cuando quieras.');
  },
};

export const Checked: Story = { args: { defaultChecked: true } };

export const Indeterminate: Story = {
  args: { checked: 'indeterminate', label: 'Seleccionar todo', description: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBePartiallyChecked();
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toBeDisabled();
  },
};

export const WithoutDescription: Story = { args: { description: undefined } };

// Caso real del estado indeterminado: "Seleccionar todo" sobre una lista.
const items = ['Correo', 'SMS', 'Notificaciones push'];

function SelectAllDemo() {
  const [selected, setSelected] = useState<string[]>(['Correo']);
  const all = selected.length === items.length;
  const some = selected.length > 0 && !all;
  return (
    <div className="flex flex-col gap-3">
      <Checkbox
        label="Seleccionar todo"
        checked={all ? true : some ? 'indeterminate' : false}
        onCheckedChange={(c) => setSelected(c ? items : [])}
      />
      <div className="flex flex-col gap-3 pl-6">
        {items.map((item) => (
          <Checkbox
            key={item}
            label={item}
            checked={selected.includes(item)}
            onCheckedChange={(c) =>
              setSelected((s) => (c ? [...s, item] : s.filter((x) => x !== item)))
            }
          />
        ))}
      </div>
    </div>
  );
}

export const SelectAll: Story = {
  render: () => <SelectAllDemo />,
  play: async ({ canvas, userEvent }) => {
    const all = canvas.getByRole('checkbox', { name: 'Seleccionar todo' });
    await expect(all).toBePartiallyChecked();
    await userEvent.click(all);
    for (const item of items) await expect(canvas.getByRole('checkbox', { name: item })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'SMS' }));
    await expect(all).toBePartiallyChecked();
  },
};
