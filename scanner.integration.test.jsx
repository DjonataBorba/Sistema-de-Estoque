import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ScannerInput } from '../src/components/ScannerInput';

describe('integração do leitor', () => {
  it('envia o código no Enter e limpa o campo', async () => {
    const user = userEvent.setup();
    const onScan = vi.fn().mockResolvedValue(undefined);
    render(<ScannerInput onScan={onScan} />);
    const input = screen.getByLabelText('BIPE O CÓDIGO AQUI');
    await user.type(input, '789123{Enter}');
    expect(onScan).toHaveBeenCalledWith('789123', expect.any(Object));
    expect(input).toHaveValue('');
  });
});
