import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { SplashPage } from './SplashPage';

afterEach(() => {
  cleanup();
});

describe('SplashPage', () => {
  it('fills the sky with the birthday balloons and confetti', () => {
    render(<SplashPage />);
    expect(screen.getByRole('heading', { name: 'Happy Birth Yusur' })).toBeTruthy();
    expect(document.querySelectorAll('.splash-balloon')).toHaveLength(5);
    expect(document.querySelectorAll('.splash-confetti-rect')).toHaveLength(7);
    expect(document.querySelectorAll('.splash-confetti-dot')).toHaveLength(6);
    expect(document.querySelectorAll('.splash-confetti-slash')).toHaveLength(5);
  });
});
