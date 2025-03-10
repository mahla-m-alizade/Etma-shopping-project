'use client';

import InputTypeBase from '@/components/base/input/InputTypeBase';
import Container from '@/components/pages/layout/container/Container';
import { useState } from 'react';

export default function Page() {

  const [StoreName, setStoreName] = useState('')

  return (
    <Container title="تنظیمات" >
      <div className="">
        <div className="">
          <InputTypeBase value={StoreName} onChange={e => setStoreName(e.target.value)} placeholder={"نام فروشگاه خود را وارد کنید ..."} label={"نام فروشگاه"} type="text" />
        </div>
      </div>
    </Container>
  );
}
