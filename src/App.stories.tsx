import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import App from './App';

const meta = {
  component: App,
  tags: ['ai-generated'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// El botón de tema cambia data-theme y con eso todos los tokens.
export const ToggleDarkMode: Story = {
  play: async ({ canvas, userEvent, canvasElement }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Modo oscuro' }));
    await expect(canvas.getByRole('button', { name: 'Modo claro' })).toBeVisible();
    const root = canvasElement.querySelector('[data-theme]');
    await expect(root).toHaveAttribute('data-theme', 'dark');
  },
};
