'use client';
import { useState } from 'react';
import SearchDrawer from './SearchDrawer';
import SearchForm from './searchForm';
import SearchResultDropDown from './SearchResultDropDown';

const SearchBox = () => {
  const [isOpen, setOpen] = useState(true);
  return (
    <>
      <SearchForm handleOpen={() => setOpen(true)} />
      <SearchDrawer
        isOpen={isOpen}
        handleOpen={() => setOpen((prev) => !prev)}
      />
      <SearchResultDropDown isOpen={isOpen} />
    </>
  );
};

export default SearchBox;
