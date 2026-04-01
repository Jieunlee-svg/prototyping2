function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ee4951] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[normal]">대표 의사</p>
      </div>
    </div>
  );
}

export default function Background() {
  return (
    <div className="bg-[#fff4f5] content-stretch flex items-center justify-center px-[10px] py-[5.5px] relative rounded-[999px] size-full" data-name="Background">
      <Container />
    </div>
  );
}