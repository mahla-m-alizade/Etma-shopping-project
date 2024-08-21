'use client';
import { useState } from 'react';
import SearchDrawer from './SearchDrawer';
import SearchForm from './searchForm';
import SearchResultDropDown from './SearchResultDropDown';

const SearchBox = () => {
  const [isOpen, setOpen] = useState(false);
  return (
    <>
      <SearchForm
        handleOpen={() => {
          setOpen((prev) => !prev);
          document.body.classList.add('.cover');
        }}
      />
      <SearchDrawer
        isOpen={isOpen}
        handleOpen={() => {
          setOpen((prev) => !prev);
        }}
      />
      <SearchResultDropDown
        isOpen={isOpen}
        handleOpen={() => {
          setOpen((prev) => !prev);
        }}
      />
    </>
  );
};

export default SearchBox;
