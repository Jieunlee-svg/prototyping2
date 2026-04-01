import svgPaths from "./svg-mzkbgd62e3";
import img1 from "figma:asset/5f4c36587a4004d508769df1105a9c89409b2988.png";
import imgDefaultStaffMain03Png from "figma:asset/717d6f1da0dc6b4460a9af4b5c9eed88ed802b68.png";
import imgPreview from "figma:asset/e07fcfa7c23664a91eeb8eb32a48b18fec7466ec.png";
import { imgGroup } from "./svg-c76n3";

function Group() {
  return (
    <div className="absolute inset-[0.98%_0]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="Group">
          <path d={svgPaths.p186f12c0} fill="var(--fill-0, #3E71F0)" id="Vector" />
          <g id="Group_2">
            <path d={svgPaths.p14a32100} fill="var(--fill-0, #21439A)" id="Vector_2" />
            <path d={svgPaths.p241ca930} fill="var(--fill-0, white)" id="Vector_3" />
            <path d={svgPaths.p11167300} fill="var(--fill-0, #20C4A0)" id="Vector_4" />
            <g id="Group_3">
              <path d={svgPaths.p1c6dd4f0} fill="var(--fill-0, white)" id="Vector_5" />
              <path d={svgPaths.p3209ac00} fill="var(--fill-0, white)" id="Vector_6" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

function Svg() {
  return (
    <div className="h-[51px] relative shrink-0 w-[50px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Group />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#09081d] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="decoration-solid leading-[16px] underline">내정보</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#09081d] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="decoration-solid leading-[16px] underline">로그아웃</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[16px] items-start relative shrink-0" data-name="Container">
      <Container2 />
      <Container3 />
    </div>
  );
}

function Container() {
  return (
    <div className="relative self-stretch shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] h-full items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#09081d] text-[16px] tracking-[-0.4px] whitespace-nowrap">
          <p className="leading-[24px]">이지은 님</p>
        </div>
        <Container1 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#efefef] border-b border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex gap-[11px] items-start pb-[25px] pl-[25px] pt-[35px] relative w-full">
        <Svg />
        <Container />
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p3be3dbc0} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">홈</p>
        </div>
      </div>
    </div>
  );
}

function Svg2() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg1 />
          <Container4 />
          <Svg2 />
        </div>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute inset-[12.27%_6.88%_12.26%_6.87%]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.8 12.075">
        <g id="Icon">
          <path d={svgPaths.p1575f080} fill="var(--fill-0, #505968)" id="Vector" />
          <path d={svgPaths.p2deb5700} fill="var(--fill-0, #505968)" id="Vector_2" />
          <path d={svgPaths.p2dd17f40} fill="var(--fill-0, #505968)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function IconHeroiconsSolidChartBar() {
  return (
    <div className="absolute contents inset-[12.27%_6.88%_12.26%_6.87%]" data-name="icon / heroicons / Solid / chart-bar">
      <Icon />
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IconHeroiconsSolidChartBar />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">통계</p>
        </div>
      </div>
    </div>
  );
}

function Svg4() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg3 />
          <Container5 />
          <Svg4 />
        </div>
      </div>
    </div>
  );
}

function IcLnbEIII() {
  return (
    <div className="absolute inset-[6.25%_8.75%_8.75%_6.25%]" data-name="ic_lnb_ê³µì§ì¬í­">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5996 13.5996">
        <g id="ic_lnb_ÃªÂ³ÂµÃ¬Â§ÂÃ¬ÂÂ¬Ã­ÂÂ­">
          <path d={svgPaths.p322a2480} fill="var(--fill-0, #505968)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IcLnbEIII />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">공지사항</p>
        </div>
      </div>
    </div>
  );
}

function Svg6() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg5 />
          <Container6 />
          <Svg6 />
        </div>
      </div>
    </div>
  );
}

function Hospital() {
  return (
    <div className="absolute inset-[11.05%_0]" data-name="Hospital">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 13.2414">
        <g id="Hospital">
          <path d={svgPaths.p2d94db00} fill="var(--fill-0, #4A6DFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg7() {
  return (
    <div className="h-[17px] relative shrink-0 w-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Hospital />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">병원 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg8() {
  return (
    <div className="h-[6px] relative w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_684)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_684">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BackgroundVerticalBorder() {
  return (
    <div className="bg-[#f4f7ff] relative shrink-0 w-full" data-name="Background+VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#4a6dff] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg7 />
          <Container7 />
          <div className="flex items-center justify-center relative shrink-0">
            <div className="flex-none rotate-180">
              <Svg8 />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[#8f96a1] text-[14px] tracking-[-0.35px]">
        <p className="leading-[15px]">병원 관리</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col items-start pl-[50px] pr-[10px] py-[10px] relative w-full">
        <Container8 />
      </div>
    </div>
  );
}

function ItemAlignStretch() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item:align-stretch">
      <Item4 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[#8f96a1] text-[14px] tracking-[-0.35px]">
        <p className="leading-[15px]">의료진 관리</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col items-start pl-[50px] pr-[10px] py-[10px] relative w-full">
        <Container9 />
      </div>
    </div>
  );
}

function ItemAlignStretch1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item:align-stretch">
      <Item5 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-[1_0_0] flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] min-h-px min-w-px relative text-[#8f96a1] text-[14px] tracking-[-0.35px]">
        <p className="leading-[15px]">초대 관리</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div className="content-stretch flex flex-col items-start pl-[50px] pr-[10px] py-[10px] relative w-full">
        <Container10 />
      </div>
    </div>
  );
}

function ItemAlignStretch2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item:align-stretch">
      <Item6 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[16px] items-start pt-[15px] relative shrink-0 w-[200px]" data-name="Margin">
      <div className="bg-[#f5f6f8] h-px shrink-0 w-[200px]" data-name="Horizontal Divider" />
    </div>
  );
}

function List1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center pt-[5px] px-[10px] relative w-full">
          <ItemAlignStretch />
          <ItemAlignStretch1 />
          <ItemAlignStretch2 />
          <Margin />
        </div>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <BackgroundVerticalBorder />
      <List1 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[0.28%_11.22%_0_11.22%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.795px_-0.045px] mask-size-[16px_16px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.4095 15.9551">
        <g id="Group">
          <path d={svgPaths.p3b030df0} fill="var(--fill-0, #505968)" id="medication_2" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group1 />
    </div>
  );
}

function Medication() {
  return (
    <div className="absolute contents inset-0" data-name="medication">
      <MaskGroup />
    </div>
  );
}

function Svg9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Medication />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">약국 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg10() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg9 />
          <Container11 />
          <Svg10 />
        </div>
      </div>
    </div>
  );
}

function Vector() {
  return (
    <div className="absolute inset-[6.25%_9.15%_9.38%_12.5%]" data-name="Vector">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.536 13.5">
        <g id="Vector">
          <path d={svgPaths.p37939300} fill="var(--fill-0, #505968)" id="Vector_2" />
          <path d={svgPaths.p1d2b8c00} fill="var(--fill-0, #505968)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute contents inset-[6.25%_9.15%_9.38%_12.5%]">
      <Vector />
    </div>
  );
}

function Svg11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Frame />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">사용자 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg12() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg11 />
          <Container12 />
          <Svg12 />
        </div>
      </div>
    </div>
  );
}

function Pulse() {
  return (
    <div className="absolute inset-[10.34%_3.13%]" data-name="Pulse">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 12.6923">
        <g id="Pulse">
          <path d={svgPaths.p216de600} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Pulse />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">비대면 진료 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg14() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg13 />
          <Container13 />
          <Svg14 />
        </div>
      </div>
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[1.96%_17.32%_0_17.32%]" data-name="Layer 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4582 15.6868">
        <g id="Layer 1">
          <path d={svgPaths.p215f9d00} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Phone() {
  return (
    <div className="absolute contents inset-[1.96%_17.32%_0_17.32%]" data-name="Phone">
      <Layer />
    </div>
  );
}

function Svg15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Phone />
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">일만사 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg16() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg15 />
          <Container14 />
          <Svg16 />
        </div>
      </div>
    </div>
  );
}

function IcLnbIIINbsp() {
  return (
    <div className="absolute inset-[18.75%_5.71%_13.26%_6.25%]" data-name="ic_lnb_ì½íì¸&nbsp;">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.0859 10.8787">
        <g id="ic_lnb_Ã¬Â½ÂÃ­ÂÂÃ¬Â¸&nbsp;">
          <path d={svgPaths.p2d863700} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IcLnbIIINbsp />
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">컨텐츠 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg18() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg17 />
          <Container15 />
          <Svg18 />
        </div>
      </div>
    </div>
  );
}

function IcLnbIEINbsp() {
  return (
    <div className="absolute inset-[0_20.31%_2.5%_18.75%]" data-name="ic_lnb_ì±ë²ì&nbsp;">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.7498 15.5996">
        <g id="ic_lnb_Ã¬ÂÂ±Ã«Â²ÂÃ¬&nbsp;Â">
          <path clipRule="evenodd" d={svgPaths.p143ada00} fill="var(--fill-0, #505968)" fillRule="evenodd" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Svg19() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IcLnbIEINbsp />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">앱버전 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg20() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg19 />
          <Container16 />
          <Svg20 />
        </div>
      </div>
    </div>
  );
}

function FirstAid() {
  return (
    <div className="absolute inset-[9.38%]" data-name="FirstAid">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <g id="FirstAid">
          <path d={svgPaths.p399bc300} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg21() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <FirstAid />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">병원 추천(신청)</p>
        </div>
      </div>
    </div>
  );
}

function Svg22() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg21 />
          <Container17 />
          <Svg22 />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute inset-[6.25%]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p37abc200} fill="var(--fill-0, #505968)" id="Vector" />
          <path d={svgPaths.p3998dd00} fill="var(--fill-0, #505968)" id="Vector_2" />
          <path d={svgPaths.p13a70b00} fill="var(--fill-0, #505968)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function IcLnbIIEE() {
  return (
    <div className="absolute contents inset-[6.25%]" data-name="ic_lnb_íìë°°ë">
      <Icon1 />
    </div>
  );
}

function Svg23() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IcLnbIIEE />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">팝업, 배너 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg24() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg23 />
          <Container18 />
          <Svg24 />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[8.33%_12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-1.333px] mask-size-[16px_16px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13.3334">
        <g id="Group">
          <path d={svgPaths.p1c030300} fill="var(--fill-0, #505968)" id="share_2" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group2 />
    </div>
  );
}

function Share() {
  return (
    <div className="absolute contents inset-0" data-name="share">
      <MaskGroup1 />
    </div>
  );
}

function Svg25() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Share />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">링크 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg26() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg25 />
          <Container19 />
          <Svg26 />
        </div>
      </div>
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute inset-[1.96%_17.32%_0_17.32%]" data-name="Layer 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.4582 15.6868">
        <g id="Layer 1">
          <path d={svgPaths.p215f9d00} fill="var(--fill-0, #505968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Phone1() {
  return (
    <div className="absolute contents inset-[1.96%_17.32%_0_17.32%]" data-name="Phone">
      <Layer1 />
    </div>
  );
}

function Svg27() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Phone1 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">일만사 이벤트 관리</p>
        </div>
      </div>
    </div>
  );
}

function Svg28() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg27 />
          <Container20 />
          <Svg28 />
        </div>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.33%_12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2px_-1.333px] mask-size-[16px_16px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 13.3334">
        <g id="Group">
          <path d={svgPaths.p1c030300} fill="var(--fill-0, #505968)" id="share_2" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group3 />
    </div>
  );
}

function Share1() {
  return (
    <div className="absolute contents inset-0" data-name="share">
      <MaskGroup2 />
    </div>
  );
}

function Svg29() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Share1 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[15px] tracking-[-0.375px] w-full">
          <p className="leading-[15px]">이벤트 페이지 만들기</p>
        </div>
      </div>
    </div>
  );
}

function Svg30() {
  return (
    <div className="h-[6px] relative shrink-0 w-[10px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 6">
        <g clipPath="url(#clip0_1_708)" id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3d9d0f80} fill="var(--fill-0, #BDC1C7)" fillRule="evenodd" id="Vector 4 (Stroke)" />
        </g>
        <defs>
          <clipPath id="clip0_1_708">
            <rect fill="white" height="6" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Item17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-l-3 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[20px] items-center pl-[25px] pr-[20px] py-[15px] relative w-full">
          <Svg29 />
          <Container21 />
          <Svg30 />
        </div>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="List">
      <div className="overflow-auto size-full">
        <div className="content-stretch flex flex-col items-start pb-[30px] relative size-full">
          <Item />
          <Item1 />
          <Item2 />
          <Item3 />
          <Item7 />
          <Item8 />
          <Item9 />
          <Item10 />
          <Item11 />
          <Item12 />
          <Item13 />
          <Item14 />
          <Item15 />
          <Item16 />
          <Item17 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="h-[1218px] relative shrink-0 w-[249px]" data-name="Nav">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <HorizontalBorder />
        <List />
      </div>
    </div>
  );
}

function BackgroundVerticalBorderShadow() {
  return (
    <div className="absolute bg-white bottom-0 left-0 top-0 w-[250px]" data-name="Background+VerticalBorder+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip pr-px relative rounded-[inherit] size-full">
        <Nav />
      </div>
      <div aria-hidden="true" className="absolute border-[#efefef] border-r border-solid inset-0 pointer-events-none shadow-[0px_4px_20px_0px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[11.84%_17.11%_11.84%_6.58%]">
      <div className="absolute inset-[-15.52%_-22.41%_-15.52%_-8.62%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 38">
          <g filter="url(#filter0_d_1_747)" id="Group 1000002012">
            <path d={svgPaths.p3e61eb70} fill="var(--fill-0, white)" id="Ellipse 17" stroke="var(--stroke-0, #D8D8D8)" />
            <path clipRule="evenodd" d={svgPaths.p39266a00} fill="var(--fill-0, #505968)" fillRule="evenodd" id="Vector 4 (Stroke)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="38" id="filter0_d_1_747" width="38" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="2" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_747" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_747" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Svg31() {
  return (
    <div className="overflow-clip relative shrink-0 size-[38px]" data-name="SVG">
      <Group4 />
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col items-start pb-[4.02px] right-[-19px] top-[210px]" data-name="Container">
      <Svg31 />
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[1218px] relative shrink-0 w-[250px]" data-name="Container">
      <Container24 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 1">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[28px] text-[rgba(0,0,0,0.87)] tracking-[-0.7px] w-full">
        <p className="leading-[40px]">병원 상세</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">목록</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#3e71f0] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#3e71f0] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">삭제</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#3e71f0] content-stretch flex h-[40px] items-center justify-center px-[25px] relative rounded-[5px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">저장</p>
      </div>
    </div>
  );
}

function ButtonQR() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center gap-[6px] px-[20px] py-px relative rounded-[5px] shrink-0 cursor-pointer hover:bg-gray-50 transition-colors" data-name="Button QR">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <svg className="relative shrink-0 size-[18px]" fill="none" viewBox="0 0 18 18">
        <path d="M0 0h7v7H0V0zm2 2v3h3V2H2zm9-2h7v7h-7V0zm2 2v3h3V2h-3zM0 11h7v7H0v-7zm2 2v3h3v-3H2zm13-2h3v3h-3v-3zm0 5h3v3h-3v-3zm-4-5h3v3h-3v-3zm0 5h3v3h-3v-3z" fill="#505968"/>
      </svg>
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">QR 코드 생성</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[5px] items-start relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
      <ButtonQR />
      <Button2 />
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[20px] pt-[39px] relative shrink-0 w-full" data-name="Header">
      <Heading />
      <Container28 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-1px] w-full">
        <p className="leading-[20px]">병원 프로필</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="min-h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center min-h-[inherit] py-[10px] relative w-full">
        <Heading2 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">구분</p>
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container32 />
    </div>
  );
}

function Container36() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#4a6dff] left-[4px] rounded-[4px] size-[8px] top-[4px]" data-name="Background" />
      </div>
    </div>
  );
}

function Radio() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center p-[2px] relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
      <div aria-hidden="true" className="absolute border-2 border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container36 />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">병원</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <Radio />
      <Label1 />
    </div>
  );
}

function Label2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">기관</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-white relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
        <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <Label2 />
    </div>
  );
}

function Label3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">동물병원</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-white relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
        <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <Label3 />
    </div>
  );
}

function Radiogroup() {
  return (
    <div className="content-stretch flex gap-[20px] h-[20px] items-start relative shrink-0" data-name="Radiogroup">
      <Container35 />
      <Container37 />
      <Container38 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Radiogroup />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container34 />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container33 />
    </div>
  );
}

function Separator() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">사용 서비스</p>
      </div>
    </div>
  );
}

function Label4() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container40 />
    </div>
  );
}

function Property1CheckOn() {
  return (
    <div className="absolute inset-[2.5%]" data-name="Property 1=check_on">
      <div className="absolute inset-[-2.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Property 1=check_on">
            <path d={svgPaths.p9664170} fill="var(--fill-0, #4A6DFF)" id="check_off" stroke="var(--stroke-0, #4A6DFF)" />
            <path d="M6 9.5L9.5 13L15 7" id="Vector 28" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg32() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="SVG">
      <Property1CheckOn />
    </div>
  );
}

function Checkbox() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Checkbox">
      <Svg32 />
    </div>
  );
}

function Label5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">일만사</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <Checkbox />
      <Label5 />
    </div>
  );
}

function Property1CheckOn1() {
  return (
    <div className="absolute inset-[2.5%]" data-name="Property 1=check_on">
      <div className="absolute inset-[-2.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Property 1=check_on">
            <path d={svgPaths.p9664170} fill="var(--fill-0, white)" id="check_off" stroke="var(--stroke-0, #D8D8D8)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg33() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="SVG">
      <Property1CheckOn1 />
    </div>
  );
}

function Checkbox1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Checkbox">
      <Svg33 />
    </div>
  );
}

function Label6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">건생</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <Checkbox1 />
      <Label6 />
    </div>
  );
}

function Property1CheckOn2() {
  return (
    <div className="absolute inset-[2.5%]" data-name="Property 1=check_on">
      <div className="absolute inset-[-2.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Property 1=check_on">
            <path d={svgPaths.p9664170} fill="var(--fill-0, white)" id="check_off" stroke="var(--stroke-0, #D8D8D8)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg34() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="SVG">
      <Property1CheckOn2 />
    </div>
  );
}

function Checkbox2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Checkbox">
      <Svg34 />
    </div>
  );
}

function Label7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">웰다</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <Checkbox2 />
      <Label7 />
    </div>
  );
}

function Property1CheckOn3() {
  return (
    <div className="absolute inset-[2.5%]" data-name="Property 1=check_on">
      <div className="absolute inset-[-2.63%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
          <g id="Property 1=check_on">
            <path d={svgPaths.p9664170} fill="var(--fill-0, white)" id="check_off" stroke="var(--stroke-0, #D8D8D8)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg35() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="SVG">
      <Property1CheckOn3 />
    </div>
  );
}

function Checkbox3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[20px]" data-name="Checkbox">
      <Svg35 />
    </div>
  );
}

function Label8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">카트비피 프로</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative self-stretch shrink-0" data-name="Container">
      <Checkbox3 />
      <Label8 />
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[20px] h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Container45 />
      <Container46 />
      <Container47 />
      <Container48 />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[339px]" data-name="Container">
      <Container44 />
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container43 />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container42 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label4 />
      <Container41 />
    </div>
  );
}

function Separator1() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Superscript() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Superscript">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f13f5f] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">*</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">병원명</p>
      </div>
      <Superscript />
    </div>
  );
}

function Label9() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container50 />
    </div>
  );
}

function Container54() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">웰체크 외과</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[240px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container54 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input />
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container53 />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container52 />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label9 />
      <Container51 />
    </div>
  );
}

function Separator2() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Superscript1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Superscript">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f13f5f] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">*</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">사업자등록번호</p>
      </div>
      <Superscript1 />
    </div>
  );
}

function Label10() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container56 />
    </div>
  );
}

function Container60() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">123456789</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[240px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container60 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input1 />
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container59 />
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container58 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label10 />
      <Container57 />
    </div>
  );
}

function Separator3() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Superscript2() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Superscript">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f13f5f] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">*</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex gap-[2px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">병원주소</p>
      </div>
      <Superscript2 />
    </div>
  );
}

function Label11() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container62 />
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-auto relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
        <p className="leading-[normal]">서울시 강남구</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container69 />
    </div>
  );
}

function Margin2() {
  return <div className="h-[10px] shrink-0 w-[14px]" data-name="Margin" />;
}

function Container67() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative w-full">
        <Container68 />
        <Margin2 />
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[500px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip pl-[11px] pr-[37px] py-[10px] relative rounded-[inherit] size-full">
        <Container67 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Search() {
  return (
    <div className="absolute inset-[16.67%]" data-name="Search">
      <div className="absolute inset-[-7.5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3335 15.3332">
          <g id="Search">
            <path d={svgPaths.p159bdd00} id="Ellipse 65" stroke="var(--stroke-0, #505968)" strokeWidth="2" />
            <path d={svgPaths.p30f50080} id="Vector 109" stroke="var(--stroke-0, #505968)" strokeLinecap="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg36() {
  return (
    <div className="overflow-clip relative shrink-0 size-[20px]" data-name="SVG">
      <Search />
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute bottom-1/4 content-stretch flex flex-col items-start right-[10px] top-1/4" data-name="Container">
      <Svg36 />
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input2 />
      <Container70 />
    </div>
  );
}

function Container73() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">5층</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[380px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container73 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <Input3 />
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">지도보기</p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-name="Container">
      <Container72 />
      <Button3 />
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative self-stretch shrink-0" data-name="Container">
      <Container66 />
      <Container71 />
    </div>
  );
}

function Container64() {
  return (
    <div className="content-stretch flex h-[90px] items-start relative shrink-0 w-full" data-name="Container">
      <Container65 />
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container64 />
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label11 />
      <Container63 />
    </div>
  );
}

function Separator4() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">요양기관번호</p>
      </div>
    </div>
  );
}

function Label12() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container75 />
    </div>
  );
}

function Container79() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">41339380</p>
        </div>
      </div>
    </div>
  );
}

function Input4() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[240px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container79 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input4 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container78 />
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container77 />
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label12 />
      <Container76 />
    </div>
  );
}

function Separator5() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">전문 진료 과목</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[12px] tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[16px]">(최대 5개)</p>
      </div>
    </div>
  );
}

function Label13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start min-w-[150px] relative shrink-0 w-[150px]" data-name="Label">
      <Container82 />
      <Container83 />
    </div>
  );
}

function Container87() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[14px] tracking-[-0.7px] whitespace-nowrap">
          <p className="leading-[14px]">건강검진</p>
        </div>
      </div>
    </div>
  );
}

function IconIoniconsFilledCloseCircle() {
  return (
    <div className="absolute inset-[9.38%]" data-name="icon / ionicons / filled / close-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
        <g id="icon / ionicons / filled / close-circle">
          <path d={svgPaths.p2971ce00} fill="var(--fill-0, #4A6DFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg37() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IconIoniconsFilledCloseCircle />
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="relative rounded-[999px] self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] h-full items-center justify-center px-[11px] py-[6.5px] relative">
          <Container87 />
          <Svg37 />
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[14px] tracking-[-0.7px] whitespace-nowrap">
          <p className="leading-[14px]">외과</p>
        </div>
      </div>
    </div>
  );
}

function IconIoniconsFilledCloseCircle1() {
  return (
    <div className="absolute inset-[9.38%]" data-name="icon / ionicons / filled / close-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
        <g id="icon / ionicons / filled / close-circle">
          <path d={svgPaths.p2971ce00} fill="var(--fill-0, #4A6DFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg38() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IconIoniconsFilledCloseCircle1 />
      </div>
    </div>
  );
}

function Border1() {
  return (
    <div className="relative rounded-[999px] self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] h-full items-center justify-center px-[11px] py-[6.5px] relative">
          <Container88 />
          <Svg38 />
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[14px] tracking-[-0.7px] whitespace-nowrap">
          <p className="leading-[14px]">위대장내시경(당일용종절제술가능)</p>
        </div>
      </div>
    </div>
  );
}

function IconIoniconsFilledCloseCircle2() {
  return (
    <div className="absolute inset-[9.38%]" data-name="icon / ionicons / filled / close-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
        <g id="icon / ionicons / filled / close-circle">
          <path d={svgPaths.p2971ce00} fill="var(--fill-0, #4A6DFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg39() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IconIoniconsFilledCloseCircle2 />
      </div>
    </div>
  );
}

function Border2() {
  return (
    <div className="relative rounded-[999px] self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] h-full items-center justify-center px-[11px] py-[6.5px] relative">
          <Container89 />
          <Svg39 />
        </div>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[14px] tracking-[-0.7px] whitespace-nowrap">
          <p className="leading-[14px]">항문외과</p>
        </div>
      </div>
    </div>
  );
}

function IconIoniconsFilledCloseCircle3() {
  return (
    <div className="absolute inset-[9.38%]" data-name="icon / ionicons / filled / close-circle">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.5 19.5">
        <g id="icon / ionicons / filled / close-circle">
          <path d={svgPaths.p2971ce00} fill="var(--fill-0, #4A6DFF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg40() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <IconIoniconsFilledCloseCircle3 />
      </div>
    </div>
  );
}

function Border3() {
  return (
    <div className="relative rounded-[999px] self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[4px] h-full items-center justify-center px-[11px] py-[6.5px] relative">
          <Container90 />
          <Svg40 />
        </div>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex gap-[10px] h-[37px] items-start relative shrink-0 w-full" data-name="Container">
      <Border />
      <Border1 />
      <Border2 />
      <Border3 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#3e71f0] content-stretch flex h-[40px] items-center justify-center px-[15px] py-[10px] relative rounded-[5px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">등록하기 +</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Container">
      <Container86 />
      <Button4 />
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container85 />
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Label13 />
      <Container84 />
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container81 />
    </div>
  );
}

function Separator6() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">양호기관 인증 표시</p>
      </div>
    </div>
  );
}

function Label14() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container92 />
    </div>
  );
}

function Container96() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#4a6dff] left-[4px] rounded-[4px] size-[8px] top-[4px]" data-name="Background" />
      </div>
    </div>
  );
}

function Radio1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center p-[2px] relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
      <div aria-hidden="true" className="absolute border-2 border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container96 />
    </div>
  );
}

function Label15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">없음</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <Radio1 />
      <Label15 />
    </div>
  );
}

function Label16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">고혈압 당뇨 진료 양호기관</p>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-white relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
        <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <Label16 />
    </div>
  );
}

function Label17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">고혈압 진료 양호기관</p>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-white relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
        <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <Label17 />
    </div>
  );
}

function Label18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.7px] whitespace-nowrap">
        <p className="leading-[16px]">당뇨 진료 양호기관</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <div className="bg-white relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
        <div aria-hidden="true" className="absolute border border-[#d3d3d3] border-solid inset-0 pointer-events-none rounded-[10px]" />
      </div>
      <Label18 />
    </div>
  );
}

function Radiogroup1() {
  return (
    <div className="content-stretch flex gap-[20px] h-[20px] items-start relative shrink-0" data-name="Radiogroup">
      <Container95 />
      <Container97 />
      <Container98 />
      <Container99 />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Radiogroup1 />
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container94 />
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label14 />
      <Container93 />
    </div>
  );
}

function Separator7() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">진료 시간</p>
      </div>
    </div>
  );
}

function Label19() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container101 />
    </div>
  );
}

function Container105() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">평일 9:00~18:30토요일 8:00~13:30일요일, 공휴일 휴진</p>
        </div>
      </div>
    </div>
  );
}

function Input5() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[11px] py-[10px] relative size-full">
          <Container105 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Input5 />
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container104 />
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container103 />
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label19 />
      <Container102 />
    </div>
  );
}

function Separator8() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container107() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">병원 소개</p>
      </div>
    </div>
  );
}

function Label20() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container107 />
    </div>
  );
}

function Container111() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#bdc1c7] text-[14px] tracking-[-0.7px] w-full">
          <p className="leading-[14px]">병원소개를 입력하세요.</p>
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="bg-white relative rounded-[5px] shrink-0 w-full" data-name="Textarea">
      <div className="overflow-auto size-full">
        <div className="content-stretch flex flex-col items-start pb-[107px] pt-[21px] px-[21px] relative w-full">
          <Container111 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Textarea />
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container110 />
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container109 />
    </div>
  );
}

function Container106() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label20 />
      <Container108 />
    </div>
  );
}

function Separator9() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container113() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">대표 번호</p>
      </div>
    </div>
  );
}

function Label21() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container113 />
    </div>
  );
}

function Container117() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">0312612226</p>
        </div>
      </div>
    </div>
  );
}

function Input6() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[11px] py-[10px] relative size-full">
          <Container117 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container116() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Input6 />
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container116 />
    </div>
  );
}

function Container114() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container115 />
    </div>
  );
}

function Container112() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label21 />
      <Container114 />
    </div>
  );
}

function Separator10() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container119() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">홈페이지 주소</p>
      </div>
    </div>
  );
}

function Label22() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container119 />
    </div>
  );
}

function Container123() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] w-full">
          <p className="leading-[normal]">{`https://blog.naver.com/unhangad`}</p>
        </div>
      </div>
    </div>
  );
}

function Input7() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[11px] py-[10px] relative size-full">
          <Container123 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container122() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Input7 />
    </div>
  );
}

function Container121() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container122 />
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container121 />
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label22 />
      <Container120 />
    </div>
  );
}

function Separator11() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">(EMR) 종류</p>
      </div>
    </div>
  );
}

function Superscript3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Superscript">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#f13f5f] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">*</p>
      </div>
    </div>
  );
}

function SuperscriptMargin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pl-[2px] relative self-stretch shrink-0" data-name="Superscript:margin">
      <Superscript3 />
    </div>
  );
}

function Container125() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">사용 차트</p>
      </div>
      <Container126 />
      <SuperscriptMargin />
    </div>
  );
}

function Label23() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container125 />
    </div>
  );
}

function Container130() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] text-center tracking-[-0.35px] whitespace-nowrap">
          <p className="leading-[14px]">브레인</p>
        </div>
      </div>
    </div>
  );
}

function Svg41() {
  return (
    <div className="h-[7px] relative shrink-0 w-[9px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 7">
        <g clipPath="url(#clip0_1_734)" id="SVG">
          <path d={svgPaths.p211d0500} fill="var(--fill-0, #09081D)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_734">
            <rect fill="white" height="7" width="9" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Combobox() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-between px-[13px] py-[11px] relative rounded-[5px] shrink-0 w-[300px]" data-name="Combobox">
      <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <Container130 />
      <Svg41 />
    </div>
  );
}

function Container131() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[12px] tracking-[-0.6px] whitespace-nowrap">
        <p className="leading-[16px]">※ 병원에서 사용중인 차트 프로그램을 선택해주세요.</p>
      </div>
    </div>
  );
}

function Container129() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Combobox />
      <Container131 />
    </div>
  );
}

function Container128() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container129 />
    </div>
  );
}

function Container127() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container128 />
    </div>
  );
}

function Container124() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label23 />
      <Container127 />
    </div>
  );
}

function Separator12() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container133() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">배경 이미지</p>
      </div>
    </div>
  );
}

function Label24() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container133 />
    </div>
  );
}

function Container139() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#bdc1c7] text-[14px] w-full">
          <p className="leading-[normal]">파일을 선택해주세요.</p>
        </div>
      </div>
    </div>
  );
}

function Input8() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[500px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container139 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container138() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input8 />
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">파일 찾기</p>
      </div>
    </div>
  );
}

function Container137() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="Container">
      <Container138 />
      <Button5 />
    </div>
  );
}

function Container141() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-[#4a6dff] left-[4px] rounded-[4px] size-[8px] top-[4px]" data-name="Background" />
      </div>
    </div>
  );
}

function Radio2() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start justify-center p-[2px] relative rounded-[10px] shrink-0 size-[20px]" data-name="Radio">
      <div aria-hidden="true" className="absolute border-2 border-[#4a6dff] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <Container141 />
    </div>
  );
}

function Component() {
  return (
    <div className="h-[180px] relative shrink-0 w-full" data-name="기본 배경이미지 1">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={img1} />
      </div>
    </div>
  );
}

function Label25() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[2px] relative shrink-0 w-[359px]" data-name="Label">
      <Component />
    </div>
  );
}

function Container140() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative self-stretch shrink-0" data-name="Container">
      <Radio2 />
      <Label25 />
    </div>
  );
}

function Radiogroup2() {
  return (
    <div className="content-stretch flex flex-wrap h-[182px] items-start relative shrink-0 w-full" data-name="Radiogroup">
      <Container140 />
    </div>
  );
}

function Container136() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[620px]" data-name="Container">
      <Container137 />
      <Radiogroup2 />
    </div>
  );
}

function Container135() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Container136 />
    </div>
  );
}

function Container134() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container135 />
    </div>
  );
}

function Container132() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label24 />
      <Container134 />
    </div>
  );
}

function Separator13() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container143() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">상태</p>
      </div>
    </div>
  );
}

function Label26() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[150px] pb-[8px] relative shrink-0 w-[150px]" data-name="Label">
      <Container143 />
    </div>
  );
}

function Container147() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-auto relative w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#8f96a1] text-[14px] w-full">
          <p className="leading-[normal]">승인대기</p>
        </div>
      </div>
    </div>
  );
}

function Input9() {
  return (
    <div className="bg-[#f6f6f8] h-[40px] relative rounded-[5px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[11px] py-[10px] relative size-full">
          <Container147 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container146() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Input9 />
    </div>
  );
}

function Container145() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Container146 />
    </div>
  );
}

function Container144() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <Container145 />
    </div>
  );
}

function Container142() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Label26 />
      <Container144 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <Separator />
      <Container39 />
      <Separator1 />
      <Container49 />
      <Separator2 />
      <Container55 />
      <Separator3 />
      <Container61 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] relative w-full">
        <Container30 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(108,117,125,0.1)]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[31px] py-[21px] relative w-full">
        <Container29 />
        <Margin1 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-1px] w-full">
        <p className="leading-[20px]">환자 정보</p>
      </div>
    </div>
  );
}

function Container148() {
  return (
    <div className="min-h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center min-h-[inherit] py-[10px] relative w-full">
        <Heading3 />
      </div>
    </div>
  );
}

function Container149() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[481.08px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">병원 연결한 환자</p>
      </div>
    </div>
  );
}

function Container150() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[26.59px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">0 명</p>
      </div>
    </div>
  );
}

function Svg42() {
  return (
    <div className="relative size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p1f5edd00} id="Vector" stroke="var(--stroke-0, #4A6DFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.29032" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-[116.33px]" data-name="Link">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">환자 목록 보기</p>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Svg42 />
        </div>
      </div>
    </div>
  );
}

function Item18() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-center pb-[16px] relative shrink-0 w-full" data-name="Item">
      <Container149 />
      <Container150 />
      <Link />
    </div>
  );
}

function Container151() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[481.08px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">일만사 참여 환자 (완료, 중단 미포함)</p>
      </div>
    </div>
  );
}

function Container152() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[26.59px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">0 명</p>
      </div>
    </div>
  );
}

function Svg43() {
  return (
    <div className="relative size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p1f5edd00} id="Vector" stroke="var(--stroke-0, #4A6DFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.29032" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">환자 목록 보기</p>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Svg43 />
        </div>
      </div>
    </div>
  );
}

function Item19() {
  return (
    <div className="content-stretch flex gap-[24px] items-center py-[16px] relative shrink-0 w-full" data-name="Item">
      <Container151 />
      <Container152 />
      <Link1 />
    </div>
  );
}

function Container153() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] w-full">
        <p className="leading-[24px]">건생 신청 관리</p>
      </div>
    </div>
  );
}

function Svg44() {
  return (
    <div className="relative size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p1f5edd00} id="Vector" stroke="var(--stroke-0, #4A6DFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.29032" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a6dff] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">환자 목록 보기</p>
      </div>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-180">
          <Svg44 />
        </div>
      </div>
    </div>
  );
}

function Item20() {
  return (
    <div className="content-stretch flex gap-[24px] items-center pt-[16px] relative shrink-0 w-full" data-name="Item">
      <Container153 />
      <Link2 />
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] relative shrink-0 w-[672px]" data-name="List">
      <Item18 />
      <Item19 />
      <Item20 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] relative w-full">
        <List2 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(108,117,125,0.1)]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[31px] py-[21px] relative w-full">
        <Container148 />
        <Margin3 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-1px] whitespace-nowrap">
        <p className="leading-[20px]">의료진 정보</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#3e71f0] content-stretch flex h-[40px] items-center justify-center px-[25px] relative rounded-[5px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        <p className="leading-[16px]">의료진 추가</p>
      </div>
    </div>
  );
}

function Container154() {
  return (
    <div className="min-h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between min-h-[inherit] relative w-full">
        <Heading4 />
        <Button6 />
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16.02px] pt-[15.5px] px-[20px] relative shrink-0 w-[245.03px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e9ecef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.35px] whitespace-nowrap">
        <p className="leading-[20px]">회원 유형</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16.02px] pt-[15.5px] px-[20px] relative shrink-0 w-[857.97px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e9ecef] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.35px] whitespace-nowrap">
        <p className="leading-[20px]">계정 상세</p>
      </div>
    </div>
  );
}

function HeaderRow() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Header → Row">
      <Cell />
      <Cell1 />
    </div>
  );
}

function Container155() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ee4951] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[normal]">대표 의사</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#fff4f5] content-stretch flex items-center justify-center px-[10px] py-[5.5px] relative rounded-[999px] shrink-0" data-name="Background">
      <Container155 />
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[25.5px] pt-[26px] px-[20px] relative shrink-0 w-[245.03px]" data-name="Data">
      <Background1 />
    </div>
  );
}

function DefaultStaffMain03Png() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative" data-name="default_staff_main03.png">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-full left-[-0.09%] max-w-none top-0 w-[100.19%]" src={imgDefaultStaffMain03Png} />
      </div>
    </div>
  );
}

function Container156() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]" data-name="Container">
      <DefaultStaffMain03Png />
    </div>
  );
}

function Container157() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ff8a00] text-[12px] tracking-[-0.3px] whitespace-nowrap">
          <p className="leading-[normal]">승인 대기</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#fffae9] content-stretch flex items-center justify-center px-[11px] py-[6.5px] relative rounded-[999px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#ffd5a4] border-solid inset-0 pointer-events-none rounded-[999px]" />
      <Container157 />
    </div>
  );
}

function Container158() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">이루지</p>
      </div>
    </div>
  );
}

function Container159() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[16px]">(drloo@naver.com)</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Link">
      <Container158 />
      <Container159 />
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center p-[20px] relative shrink-0 w-[857.97px]" data-name="Data">
      <Container156 />
      <BackgroundBorder />
      <Link3 />
    </div>
  );
}

function BodyRow() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="Body → Row">
      <Data />
      <Data1 />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Table">
      <HeaderRow />
      <BodyRow />
    </div>
  );
}

function Margin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] pt-[20px] relative w-full">
        <Table />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(108,117,125,0.1)]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[31px] py-[21px] relative w-full">
        <Container154 />
        <Margin4 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-1px] w-full">
        <p className="leading-[20px]">일차의료 만성질환관리 사업 설정</p>
      </div>
    </div>
  );
}

function Container160() {
  return (
    <div className="min-h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center min-h-[inherit] py-[10px] relative w-full">
        <Heading5 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="Heading 3">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[16px]">자동 발송 설정</p>
      </div>
    </div>
  );
}

function Container163() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[26px]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#505968] text-[14px] tracking-[-0.35px] whitespace-nowrap">
        <p className="leading-[20px]">지속적인 환자 관리를 위한 자동 메시지 발송 기능을 설정할 수 있습니다.</p>
      </div>
    </div>
  );
}

function Item21() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Item">
      <div className="-translate-y-1/2 absolute flex flex-col h-[20px] justify-center left-0 top-[10px] w-[7.35px]">
        <ul className="ml-[-1.5em]">
          <li className="list-disc ms-[21px]">
            <span className="leading-[20px]">{` `}</span>
          </li>
        </ul>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col h-[20px] justify-center left-0 top-[10px] w-[780.912px]">
        <p className="leading-[20px]">자동 메시지 발송 기능 사용 시, 환자 관리 스케쥴에 따른 활력징후 모니터링 및 합병증, 생활습관 개선 여부 관리 메시지를 자동으로 발송합니다.</p>
      </div>
    </div>
  );
}

function Item22() {
  return (
    <div className="h-[20px] relative shrink-0 w-full" data-name="Item">
      <div className="-translate-y-1/2 absolute flex flex-col h-[20px] justify-center left-0 top-[10px] w-[7.35px]">
        <ul className="ml-[-1.5em]">
          <li className="list-disc ms-[21px]">
            <span className="leading-[20px]">{` `}</span>
          </li>
        </ul>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col h-[20px] justify-center left-0 top-[10px] w-[456.398px]">
        <p className="leading-[20px]">환자와 쌍방향 소통 내역은 [당월 환자관리/교육 상담 관리]에서 확인이 가능합니다.</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal items-start leading-[0] left-0 pl-[20px] right-0 text-[#505968] text-[14px] top-[46px] tracking-[-0.35px]" data-name="List">
      <Item21 />
      <Item22 />
    </div>
  );
}

function Container162() {
  return (
    <div className="h-[86px] relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Container163 />
      <List3 />
    </div>
  );
}

function Separator14() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Label27() {
  return (
    <div className="content-stretch flex flex-col items-start min-w-[110px] pr-[20.81px] relative self-stretch shrink-0" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[16px] mb-0">자동메시지</p>
        <p className="leading-[16px]">발송 기능 사용</p>
      </div>
    </div>
  );
}

function Container167() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-0 p-[2px] rounded-[8px] top-0" data-name="Container">
      <div className="bg-white rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,35,11,0.2)] shrink-0 size-[12px]" data-name="Background+Shadow" />
      <div className="absolute bg-white left-[-16px] opacity-0 rounded-[2.5px] size-[16px] top-0" data-name="Input">
        <div aria-hidden="true" className="absolute border border-[#767676] border-solid inset-0 pointer-events-none rounded-[2.5px]" />
      </div>
    </div>
  );
}

function Container166() {
  return (
    <div className="content-stretch flex h-[16px] items-start justify-center overflow-clip relative shrink-0 w-[28px] z-[2]" data-name="Container">
      <div className="bg-[rgba(0,0,0,0.25)] flex-[1_0_0] h-full min-h-px min-w-px rounded-[8px]" data-name="Overlay" />
      <Container167 />
    </div>
  );
}

function Container168() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[5px] relative shrink-0 z-[1]" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[16px] text-[rgba(0,0,0,0.87)] tracking-[-0.4px] whitespace-nowrap">
        <p className="leading-[24px]">미사용</p>
      </div>
    </div>
  );
}

function Label28() {
  return (
    <div className="content-stretch flex isolate items-center relative shrink-0 w-full" data-name="Label">
      <Container166 />
      <Container168 />
    </div>
  );
}

function Container165() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[77px]" data-name="Container">
      <Label28 />
    </div>
  );
}

function Container164() {
  return (
    <div className="content-stretch flex gap-[20px] h-[32px] items-start relative shrink-0 w-full" data-name="Container">
      <Label27 />
      <Container165 />
    </div>
  );
}

function Separator15() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Container161() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[20px] relative shrink-0 w-full" data-name="Container">
      <Container162 />
      <Separator14 />
      <Container164 />
      <Separator15 />
    </div>
  );
}

function Margin5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] relative w-full">
        <Container161 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(108,117,125,0.1)]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[31px] py-[21px] relative w-full">
        <Container160 />
        <Margin5 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Heading 4">
      <div className="flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[20px] text-black tracking-[-1px] w-full">
        <p className="leading-[20px]">제출 서류</p>
      </div>
    </div>
  );
}

function Container169() {
  return (
    <div className="min-h-[40px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center min-h-[inherit] py-[10px] relative w-full">
        <Heading6 />
      </div>
    </div>
  );
}

function Label29() {
  return (
    <div className="content-stretch flex items-center min-w-[130px] relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[16px]">병원 사업자등록증</p>
      </div>
    </div>
  );
}

function Container172() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[130px]" data-name="Container">
      <Label29 />
    </div>
  );
}

function Container176() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#bdc1c7] text-[14px] w-full">
          <p className="leading-[normal]">파일을 선택해주세요.</p>
        </div>
      </div>
    </div>
  );
}

function Input10() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[500px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container176 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container175() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input10 />
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">파일 찾기</p>
      </div>
    </div>
  );
}

function Container174() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0 w-full" data-name="Container">
      <Container175 />
      <Button7 />
    </div>
  );
}

function Preview() {
  return (
    <div className="h-[160px] relative shrink-0 w-[113.13px]" data-name="preview">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgPreview} />
      </div>
    </div>
  );
}

function Container177() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[4.02px] relative shrink-0 w-full" data-name="Container">
      <Preview />
    </div>
  );
}

function Container173() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[620px]" data-name="Container">
      <Container174 />
      <Container177 />
    </div>
  );
}

function Container171() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Container172 />
      <Container173 />
    </div>
  );
}

function Separator16() {
  return (
    <div className="bg-[#efefef] h-px relative shrink-0 w-full" data-name="Separator">
      <div aria-hidden="true" className="absolute border-[#efefef] border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Label30() {
  return (
    <div className="content-stretch flex items-center min-w-[130px] relative shrink-0 w-full" data-name="Label">
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] tracking-[-0.8px] whitespace-nowrap">
        <p className="leading-[16px]">정산 계좌 통장 사본</p>
      </div>
    </div>
  );
}

function Container179() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[130px]" data-name="Container">
      <Label30 />
    </div>
  );
}

function Container183() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] w-full">
        <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#bdc1c7] text-[14px] w-full">
          <p className="leading-[normal]">파일을 선택해주세요.</p>
        </div>
      </div>
    </div>
  );
}

function Input11() {
  return (
    <div className="bg-white h-[40px] relative rounded-[5px] shrink-0 w-[500px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip px-[11px] py-[10px] relative rounded-[inherit] size-full">
        <Container183 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[5px]" />
    </div>
  );
}

function Container182() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Input11 />
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-white content-stretch flex h-[40px] items-center justify-center px-[26px] py-px relative rounded-[5px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#bdc1c7] border-solid inset-0 pointer-events-none rounded-[5px]" />
      <div className="flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#505968] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[16px]">파일 찾기</p>
      </div>
    </div>
  );
}

function Container181() {
  return (
    <div className="content-stretch flex gap-[5px] items-center relative shrink-0" data-name="Container">
      <Container182 />
      <Button8 />
    </div>
  );
}

function Container180() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container181 />
    </div>
  );
}

function Container178() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Container">
      <Container179 />
      <Container180 />
    </div>
  );
}

function Container170() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Container171 />
      <Separator16 />
      <Container178 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[10px] relative w-full">
        <Container170 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#e8e8e8] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_2px_8px_0px_rgba(108,117,125,0.1)]" />
      <div className="content-stretch flex flex-col gap-[20px] items-start px-[31px] py-[21px] relative w-full">
        <Container169 />
        <Margin6 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-[1225px] relative w-[1225px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[20px] items-start min-w-[inherit] pb-[30px] px-[30px] relative size-full">
        <Header />
        <BackgroundBorderShadow />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-[1240px] relative w-[1240px]" data-name="Container">
      <Container27 />
    </div>
  );
}

function Item23() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Item">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#333d48] text-[13px] tracking-[-0.325px] whitespace-nowrap">
        <p className="leading-[18.2px]">이용약관</p>
      </div>
    </div>
  );
}

function Item24() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Item">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#333d48] text-[13px] tracking-[-0.325px] whitespace-nowrap">
        <p className="leading-[18.2px]">개인정보처리방침</p>
      </div>
    </div>
  );
}

function Item25() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Item">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#333d48] text-[13px] tracking-[-0.325px] whitespace-nowrap">
        <p className="leading-[18.2px]">고객센터</p>
      </div>
    </div>
  );
}

function List4() {
  return (
    <div className="content-stretch flex gap-[28px] h-[19px] items-start relative shrink-0 w-full" data-name="List">
      <Item23 />
      <Item24 />
      <Item25 />
    </div>
  );
}

function Term() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Term">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">사업자등록번호</p>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#eeeff4] h-[8px] right-[-2.99px] top-1/2 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Details">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">288-87-03573</p>
      </div>
    </div>
  );
}

function Container185() {
  return (
    <div className="content-stretch flex gap-[5.99px] items-start relative self-stretch shrink-0" data-name="Container">
      <Term />
      <Details />
    </div>
  );
}

function Term1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Term">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">통신판매업 신고번호</p>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#eeeff4] h-[8px] right-[-3.01px] top-1/2 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Details">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">제2026-서울강남-01545호</p>
      </div>
    </div>
  );
}

function Container186() {
  return (
    <div className="content-stretch flex gap-[6.01px] items-start relative self-stretch shrink-0" data-name="Container">
      <Term1 />
      <Details1 />
    </div>
  );
}

function Term2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Term">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">대표자</p>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#eeeff4] h-[8px] right-[-3px] top-1/2 w-px" data-name="Vertical Divider" />
    </div>
  );
}

function Details2() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0" data-name="Details">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#7c7c7c] text-[12px] tracking-[-0.3px] whitespace-nowrap">
        <p className="leading-[18px]">이찬란, 정윤미</p>
      </div>
    </div>
  );
}

function Container187() {
  return (
    <div className="content-stretch flex gap-[6px] items-start relative self-stretch shrink-0" data-name="Container">
      <Term2 />
      <Details2 />
    </div>
  );
}

function Descriptions() {
  return (
    <div className="content-stretch flex gap-[30px] h-[18px] items-start relative shrink-0 w-full" data-name="Descriptions">
      <Container185 />
      <Container186 />
      <Container187 />
    </div>
  );
}

function Container184() {
  return (
    <div className="content-stretch flex flex-col gap-[15.01px] h-full items-start relative shrink-0 w-[560px]" data-name="Container">
      <List4 />
      <Descriptions />
    </div>
  );
}

function Container188() {
  return (
    <div className="content-stretch flex h-[51.2px] items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Noto_Sans_KR:Regular',sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#8b95a1] text-[12px] tracking-[-0.48px] whitespace-nowrap">
        <p className="leading-[32px]">Copyright ©Mcircle Corp. All rights reserved.</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex items-end justify-between pb-[32px] pl-[29.8px] pr-[29.79px] pt-[31px] relative shrink-0 w-[1225px]" data-name="Footer">
      <div className="flex flex-row items-end self-stretch">
        <Container184 />
      </div>
      <Container188 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-[3234.26px] items-start min-h-px min-w-px relative" data-name="Container">
      <Container26 />
      <Footer />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f5f6f8] content-stretch flex h-[1218px] items-start relative shrink-0 w-[1490px]" data-name="Background">
      <Container23 />
      <Container25 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Background />
    </div>
  );
}

function Container190() {
  return (
    <div className="content-stretch flex flex-col items-start p-[4px] relative rounded-[9999px] shrink-0" data-name="Container">
      <div className="bg-[#3b82f6] rounded-[9999px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.2)] shrink-0 size-[10px]" data-name="Background+Shadow" />
    </div>
  );
}

function Container189() {
  return (
    <div className="absolute content-stretch flex items-center left-0 opacity-0 top-0" data-name="Container">
      <Container190 />
    </div>
  );
}

function CgwWriterModalHtmlBody() {
  return (
    <div className="h-[0.01px] relative shrink-0 w-full" data-name="cgw-writer-modal → Html → Body">
      <Container189 />
    </div>
  );
}

function Component1490WDark() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-0" data-name="1490w dark" style={{ backgroundImage: "linear-gradient(90deg, rgb(250, 250, 250) 0%, rgb(250, 250, 250) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <BackgroundVerticalBorderShadow />
      <Container22 />
      <CgwWriterModalHtmlBody />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="relative size-full">
      <Component1490WDark />
    </div>
  );
}