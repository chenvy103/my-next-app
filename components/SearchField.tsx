'use client';

import { useEffect, useState } from 'react';
import { TextField } from '@mui/material';
import { isEqual } from 'lodash';

// ----------------------------------------------------------------------

export default function SearchField({
  text,
  placeholder,
  onSearch,
  allowTypingSearch = false,
  ...other
}: {
  text?: string,
  placeholder?: string,
  onSearch?: (newText: string) => any,
  allowTypingSearch?: boolean,
}) {
  const [textSearch, setTextSearch] = useState(text || "");

  useEffect(() => {
    setTextSearch(text || '');
  }, [text]);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setTextSearch(value);
    if (allowTypingSearch) onSearch?.(value)
  }

  const handleSearch = () => {
    if (!isEqual(text, textSearch)) onSearch?.(textSearch)
  }

  const handleKeyDownChange = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.keyCode === 13) handleSearch();
  }

  const handleClear = () => {
    setTextSearch('')
    if (text) onSearch?.('')
  }

  return (
    <TextField
      size='small'
      value={textSearch || ''}
      placeholder={placeholder || 'Enter your keyword here'}
      onChange={handleInputChange}
      onKeyDown={handleKeyDownChange}
      onBlur={handleSearch}
      sx={{
        flex: 1,
      }}
    />
  );
}
