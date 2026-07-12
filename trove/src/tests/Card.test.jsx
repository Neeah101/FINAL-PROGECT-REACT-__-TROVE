import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../components/Card/Card.jsx';

describe('Card', () => {
  it('renders children content', () => {
    render(
      <Card>
        <p>Wireless headphones</p>
      </Card>,
    );
    expect(screen.getByText('Wireless headphones')).toBeInTheDocument();
  });

  it('renders an eyebrow label when provided', () => {
    render(<Card eyebrow="electronics">Content</Card>);
    expect(screen.getByText('electronics')).toBeInTheDocument();
  });

  it('renders a footer slot when provided', () => {
    render(<Card footer={<span>$19.99</span>}>Content</Card>);
    expect(screen.getByText('$19.99')).toBeInTheDocument();
  });
});
