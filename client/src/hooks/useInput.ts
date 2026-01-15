import { useState, ChangeEvent } from 'react';

interface UseInputOptions {
  initialValue?: string;
  validate?: (value: string) => boolean;
}

export const useInput = (options: UseInputOptions = {}) => {
  const { initialValue = '', validate } = options;
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    
    if (validate && !validate(newValue)) {
      setError('Неверное значение');
    } else {
      setError(null);
    }
  };

  const reset = () => {
    setValue(initialValue);
    setError(null);
  };

  const setValueDirectly = (newValue: string) => {
    setValue(newValue);
    if (validate && !validate(newValue)) {
      setError('Неверное значение');
    } else {
      setError(null);
    }
  };

  return {
    value,
    error,
    onChange,
    reset,
    setValue: setValueDirectly,
  };
};
