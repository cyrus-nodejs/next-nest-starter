import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Home from '../app/page';
describe('home page', () => { it('renders the starter stack', () => { render(<Home />); expect(screen.getByText(/Build faster with Next.js/)).toBeInTheDocument(); }); });
