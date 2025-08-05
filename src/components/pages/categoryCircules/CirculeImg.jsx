import Image from 'next/image';

export default function CirculeImg({ src }) {
  return (
    <div className="w-[52px] h-[52px]  rounded-full overflow-hidden">
      <Image src={src} alt="Banner" width={70} height={70} />
    </div>
  );
}
