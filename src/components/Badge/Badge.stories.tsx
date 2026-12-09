import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  component: Badge,
  tags: ['ai-generated', 'autodocs'],
  args: { children: 'Activo', tone: 'success', dot: true },
  argTypes: {
    tone: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'danger'] },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: (args) => (
    <div className="flex gap-2">
      <Badge {...args} tone="neutral">Borrador</Badge>
      <Badge {...args} tone="info">Nuevo</Badge>
      <Badge {...args} tone="success">Activo</Badge>
      <Badge {...args} tone="warning">Pendiente</Badge>
      <Badge {...args} tone="danger">Vencido</Badge>
    </div>
  ),
};

export const WithoutDot: Story = { args: { dot: false, tone: 'info', children: 'Nuevo' } };
