import { useState } from 'react';

const FooterTextSection = ({ textColor, fromColor }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-12/12">
      <h4 className={`text-lg font-bold ${textColor} mb-3`}>
        اتما, بزرگترین فروشگاه اینترنتی فرهنگیان
      </h4>
      <div
        className={`text-sm leading-6 ${textColor} transition-all duration-300 overflow-hidden ${expanded ? 'max-h-full' : 'max-h-20'} relative`}
      >
        <p className={`text-sm leading-6 ${textColor}`}>
          دیجی کالا سال‌ها است که به انتخاب اول بسیاری از خریداران اینترنتی
          تبدیل شده است. اتما به عنوان بزرگ‌ترین و معتبرترین فروشگاه آنلاین
          فرهنگیان شناخته‌شده‌ترین فروشگاه نیز محسوب می‌شود. این فروشگاه آنلاین
          نه‌تنها گسترده‌ترین تنوع کالا را در دسته‌بندی‌های مختلف ارائه می‌دهد،
          بلکه با خدمات بی‌نظیر، سرعت ارسال بالا، ضمانت اصل بودن کالا و پشتیبانی
          حرفه‌ای، استاندارد جدیدی در خرید اینترنتی ایران تعریف کرده است. این
          فروشگاه با سال‌ها تجربه و اعتماد مشتریان، کامل‌ترین و بهترین گزینه
          برای خرید آنلاین در ایران محسوب می‌شود.
        </p>

        <h4 className="text-lg font-bold mb-2 mt-6">ویژگی های مهم اتما</h4>

        <p className={`text-sm leading-6 ${textColor}`}>
          یکی از ویژگی‌های مهم در خرید از اتما تنوع بی‌نظیر محصولات است. این
          فروشگاه اینترنتی طیف وسیعی از کالاها را در دسته‌های مختلف از جمله
          لوازم دیجیتال، لوازم خانگی، مد و پوشاک، لوازم آرایشی و بهداشتی،
          محصولات سلامت و زیبایی، و بسیاری از محصولات دیگر ارائه می‌دهد. به
          عنوان مثال، اگر به دنبال خرید یک گوشی موبایل جدید باشید، اتما
          مجموعه‌ای از بهترین گوشی‌ها از برندهای معتبر مانند اپل، سامسونگ و
          شیائومی را ارائه می‌دهد. همچنین این فروشگاه اینترنتی انواع لپ‌تاپ،
          تلویزیون، اسپیکر، و هندزفری بلوتوثی با کیفیت بالا را برای خرید آنلاین
          فراهم کرده است.
        </p>

        {!expanded && (
          <div
            className={`absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t  ${fromColor} to-transparent pointer-events-none`}
          ></div>
        )}
      </div>
      <div
        onClick={() => setExpanded(!expanded)}
        className="text-cyan-500 mt-4 text-sm hover:underline transition-all duration-200 cursor-pointer w-40"
      >
        {expanded ? 'بستن' : 'مشاهده بیشتر >'}
      </div>
    </div>
  );
};

export default FooterTextSection;
