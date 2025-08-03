'use client';

import ChooseLocationModal from '@/components/base/modal/ChooseLocationModal';
import { Button } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { IoLocationOutline } from 'react-icons/io5';
export default function UserLocation() {
  const [city, setCity] = useState(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [translatedCity, setTranslatedCity] = useState(null);

  useEffect(() => {
    const fetchAPI = async () => {
      try {
        const res = await fetch('https://ipwho.is/');
        const data = await res.json();

        setCity(data.city);
      } catch (error) {}
    };
    setMounted(true);
    fetchAPI();
  }, []);

  useEffect(() => {
    if (!city) return;

    const translate = async (text) => {
      try {
        const res = await fetch('/api/userLocation', {
          method: 'POST',
          body: JSON.stringify({ text })
        });

        const data = await res.json();

        setTranslatedCity(data.translated);
      } catch (err) {
        console.error('Translation failed:', err);
      }
    };
    translate(city);
  }, [city]);

  return (
    <div className="flex items-center w-auto">
      <Button
        variant="text"
        className="flex items-center justify-end  p-0 m-0 "
        onClick={() => setOpen(true)}
      >
        <IoLocationOutline className="text-xl " />
        {translatedCity && (
          <span className="whitespace-nowrap font-normal px-2 text-sm">
            {' '}
            ارسال به {translatedCity}
          </span>
        )}
        {!translatedCity && (
          <p className="whitespace-nowrap font-normal px-2 text-sm">
            لطفا شهر خود را انتخاب کنید{' '}
          </p>
        )}
      </Button>
      {mounted && (
        <ChooseLocationModal
          open={open}
          setOpen={setOpen}
          title={'انتخاب شهر'}
          value={translatedCity}
          setvalue={setTranslatedCity}
        />
      )}
    </div>
  );
}
