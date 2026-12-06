import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ContactEmail } from './ContactEmail';

describe('ContactEmail', () => {
  it('omits the address from server-rendered HTML', () => {
    const html = renderToString(<ContactEmail />);
    expect(html).toContain('Email me');
    expect(html).not.toContain('@');
  });

  it('becomes a mailto link in the browser', () => {
    render(<ContactEmail />);
    expect(screen.getByRole('link', { name: /Email me/ })).toHaveAttribute(
      'href',
      'mailto:alice.m.j.barnes@gmail.com',
    );
  });
});
