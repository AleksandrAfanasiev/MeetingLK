"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const img = "https://www.figma.com/api/mcp/asset/56c6dc16-5a84-4a1e-b29c-f0f048b88462";
const img7 = "https://www.figma.com/api/mcp/asset/5961c272-7c41-46b8-b228-2cd9e87b6873";
const img1 = "https://www.figma.com/api/mcp/asset/cde03c08-34c4-4663-9961-ef010fdb8040";
const img2 = "https://www.figma.com/api/mcp/asset/2525d7de-5c7e-4854-963e-2ed6e2f05fdb";
const img3 = "https://www.figma.com/api/mcp/asset/d8933414-0a14-4b37-8193-d696ce137d23";
const img4 = "https://www.figma.com/api/mcp/asset/f19f5a5c-ceed-48bb-917e-07ecc383d57a";
const img5 = "https://www.figma.com/api/mcp/asset/74fee681-e788-47e2-ad14-6d1214ae788c";
const img6 = "https://www.figma.com/api/mcp/asset/bd52e165-ac60-4d0d-b143-a48503f907f3";
const img8 = "https://www.figma.com/api/mcp/asset/5ab53576-c599-46d6-854c-058cc51e03e0";
const img9 = "https://www.figma.com/api/mcp/asset/94872946-b7a7-44b5-85b2-12361bb4251f";
const img10 = "https://www.figma.com/api/mcp/asset/4c0c00a6-a210-4304-bc7a-1c3abd75f289";
const img11 = "https://www.figma.com/api/mcp/asset/55c0cef0-54c8-4a0e-b133-faa4628d1b20";
const img12 = "https://www.figma.com/api/mcp/asset/4aacc736-5d9d-4bfc-b9b8-094c4bd1a00f";
const img13 = "https://www.figma.com/api/mcp/asset/99686a39-449a-4607-9159-8af47b659423";
const img14 = "https://www.figma.com/api/mcp/asset/094f86a6-9e3a-4de6-83a0-e5f4b4b95ad1";
const img15 = "https://www.figma.com/api/mcp/asset/2b3f1269-4725-4172-a152-d0a60c908e99";
const img16 = "https://www.figma.com/api/mcp/asset/77d3999c-31c7-45ca-9744-6b6494210898";
const img17 = "https://www.figma.com/api/mcp/asset/08de6a75-9fed-4603-93c5-15845493fe95";
const img18 = "https://www.figma.com/api/mcp/asset/3749afef-ee9e-4e66-b72b-68aef47a6e56";
const img19 = "https://www.figma.com/api/mcp/asset/a0bccb9a-b56c-4bd5-bd35-6c65b66942de";
const img20 = "https://www.figma.com/api/mcp/asset/250b40f0-ba7c-40a8-b43c-410bd8b72973";
const img25 = "https://www.figma.com/api/mcp/asset/52efe0b1-1781-4b8b-b54c-8e33e2b75f7a";
const img26 = "https://www.figma.com/api/mcp/asset/4ff93eef-2705-4c31-b403-06470386e67e";
const img27 = "https://www.figma.com/api/mcp/asset/d5d44807-730f-4dea-b3d8-6333b6f402e3";
const img28 = "https://www.figma.com/api/mcp/asset/e46c5266-d052-483f-acb1-b3d425a9ab32";
const img29 = "https://www.figma.com/api/mcp/asset/b6a77b5a-16a7-46e9-af91-b503138220b5";
const img30 = "https://www.figma.com/api/mcp/asset/44842909-48e6-4333-9963-c694758add2e";
const img31 = "https://www.figma.com/api/mcp/asset/af11239a-5668-458d-b5e9-093b341f1147";
const img32 = "https://www.figma.com/api/mcp/asset/5883ca96-f0db-4b5c-a420-7129ab422d65";
const img33 = "https://www.figma.com/api/mcp/asset/f92a48a9-ecab-48f6-ba11-2b3e007ef82c";
const img34 = "https://www.figma.com/api/mcp/asset/1fc535a6-9071-4a39-9a7e-98c495c3f95f";
const img35 = "https://www.figma.com/api/mcp/asset/4d41805e-acf9-4784-a548-bdd52028f325";
const img36 = "https://www.figma.com/api/mcp/asset/4131bc39-ee41-485c-b858-9e08f5396ab4";
const img37 = "https://www.figma.com/api/mcp/asset/2af4de8d-5565-4f4d-b2b3-b2482a7c20fe";
const img38 = "https://www.figma.com/api/mcp/asset/32e765a5-10a8-4b92-ad3c-f3f3f2137189";
const img39 = "https://www.figma.com/api/mcp/asset/9b2429aa-a8c4-49d5-9144-3a77160ab7a8";
const img40 = "https://www.figma.com/api/mcp/asset/6e2a56a3-013d-4d89-9457-4810ae799a43";

function Frame({ className }: { className?: string }) {
  return (
    <div className={className} data-node-id="177:16349">
      <div className="absolute bg-[#212531] content-stretch flex flex-col h-[700px] items-center left-0 top-0 w-[56px]" data-name="Панель навигации" data-node-id="169:13419">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[8px] py-[10px] relative shrink-0 w-full" data-name="Profile" data-node-id="I169:13419;756:2778">
          <div className="relative shrink-0 size-[32px]" data-name="Circle" data-node-id="I169:13419;756:2779">
            <div className="absolute left-0 size-[32px] top-0" data-name="Subtract" data-node-id="I169:13419;756:2779;532:2950">
              <Image alt="" className="block max-w-none size-full" height={32} src={img} width={32} unoptimized />
            </div>
            <div className="absolute backdrop-blur-[3px] backdrop-filter bg-[#4bbc7c] box-border content-stretch flex gap-[10px] items-center justify-center left-[calc(50%+12px)] overflow-clip p-[4px] rounded-[50px] top-[calc(50%+12px)] translate-x-[-50%] translate-y-[-50%]" data-name="Icon" data-node-id="I169:13419;756:2779;218:217">
              <div className="relative shrink-0 size-[14px]" data-name="Emoji status" data-node-id="I169:13419;756:2779;218:217;12193:26039">
                <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal inset-0 justify-center leading-[0] text-[14px] text-black text-center" data-node-id="I169:13419;756:2779;218:217;12193:26039;1108:15942" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px] whitespace-pre-wrap">📆</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="box-border content-stretch flex flex-col gap-[8px] items-center justify-center px-[4px] py-[6px] relative shrink-0 w-full" data-name="Pages" data-node-id="I169:13419;756:2780">
          <div className="box-border content-stretch flex gap-[12px] items-start p-[8px] relative rounded-[var(--xs,8px)] shrink-0" data-name="* Item Section" data-node-id="I169:13419;756:2782">
            <div className="relative shrink-0 size-[20px]" data-name="Ic/Bubble/M/Outline" data-node-id="I169:13419;756:2782;7479:23363">
              <div className="absolute inset-[5%]" data-name="Vector" data-node-id="I169:13419;756:2782;7479:23363;151:120">
                <div className="absolute inset-[-3.61%_-3.61%_-3.62%_-3.61%]" style={{ "--stroke-0": "rgba(172, 181, 208, 1)" } as React.CSSProperties}>
                  <Image alt="" className="block max-w-none size-full" height={20} src={img1} width={20} unoptimized />
                </div>
              </div>
              <div className="absolute bottom-1/2 left-1/4 right-1/4 top-[40%]" data-name="Vector" data-node-id="I169:13419;756:2782;7479:23363;261:146">
                <Image alt="" className="block max-w-none size-full" height={20} src={img2} width={20} unoptimized />
              </div>
            </div>
            <div className="absolute bg-[#832ff4] border-[#212531] border-[1.6px] border-solid right-[-4px] rounded-[8px] top-[-4px]" data-name="Numeric" data-node-id="I169:13419;756:2782;7479:23374">
              <div className="box-border content-stretch flex flex-col items-end justify-center overflow-clip px-[4px] py-px relative rounded-[inherit]">
                <div className="flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[9px] text-center text-white whitespace-nowrap" data-node-id="I169:13419;756:2782;7479:23374;239:209" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[12px]">2</p>
                </div>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex gap-[12px] items-start p-[8px] relative rounded-[var(--xs,8px)] shrink-0" data-name="* Item Section" data-node-id="I169:13419;756:2781">
            <div className="relative shrink-0 size-[20px]" data-name="Ic/Megaphone/M/Outline" data-node-id="I169:13419;756:2781;7479:23363">
              <div className="absolute inset-[15%_10%]" data-name="Combined Shape" data-node-id="I169:13419;756:2781;7479:23363;816:182">
                <div className="absolute inset-[-4.63%_-4.06%_-4.64%_-4.06%]" style={{ "--stroke-0": "rgba(172, 181, 208, 1)" } as React.CSSProperties}>
                  <Image alt="" className="block max-w-none size-full" height={20} src={img3} width={20} unoptimized />
                </div>
              </div>
            </div>
            <div className="absolute bg-[#832ff4] border-[#212531] border-[1.6px] border-solid right-[-4px] rounded-[8px] top-[-4px]" data-name="Numeric" data-node-id="I169:13419;756:2781;7479:23374">
              <div className="box-border content-stretch flex flex-col items-end justify-center overflow-clip px-[4px] py-px relative rounded-[inherit]">
                <div className="flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[9px] text-center text-white whitespace-nowrap" data-node-id="I169:13419;756:2781;7479:23374;239:209" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[12px]">1</p>
                </div>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex gap-[12px] items-start p-[8px] relative rounded-[var(--xs,8px)] shrink-0" data-name="* Item Section" data-node-id="I169:13419;11136:12343">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Ic/Thread/M/Outline" data-node-id="I169:13419;11136:12343;7479:23363">
              <div className="absolute inset-[5%]" data-name="Vector" data-node-id="I169:13419;11136:12343;7479:23363;811:179">
                <div className="absolute inset-[-3.61%]" style={{ "--stroke-0": "rgba(172, 181, 208, 1)" } as React.CSSProperties}>
                  <Image alt="" className="block max-w-none size-full" height={20} src={img4} width={20} unoptimized />
                </div>
              </div>
            </div>
            <div className="absolute bg-[#832ff4] border-[#212531] border-[1.6px] border-solid right-[-4px] rounded-[8px] top-[-4px]" data-name="Numeric" data-node-id="I169:13419;11136:12343;7479:23374">
              <div className="box-border content-stretch flex flex-col items-end justify-center overflow-clip px-[4px] py-px relative rounded-[inherit]">
                <div className="flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-end leading-[0] relative shrink-0 text-[9px] text-center text-white whitespace-nowrap" data-node-id="I169:13419;11136:12343;7479:23374;239:209" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[12px]">2</p>
                </div>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex gap-[12px] items-start p-[8px] relative rounded-[var(--xs,8px)] shrink-0" data-name="* Item Section" data-node-id="I169:13419;756:2783">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Ic/Team/M/Outline" data-node-id="I169:13419;756:2783;393:1514">
              <div className="absolute inset-[10%_5%_13.47%_5%]" data-node-id="I169:13419;756:2783;393:1514;2956:204">
                <div className="absolute inset-[-4.25%_-3.61%_-8.49%_-3.61%]">
                  <Image alt="" className="block max-w-none size-full" height={20} src={img5} width={20} unoptimized />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white box-border content-stretch flex gap-[12px] items-start p-[8px] relative rounded-[var(--xs,8px)] shrink-0" data-name="* Item Section" data-node-id="I169:13419;19299:30103">
            <div className="relative shrink-0 size-[20px]" data-name="Ic/Phone/M/Outline" data-node-id="I169:13419;19299:30103;393:1553">
              <div className="absolute inset-[15%_5%]" data-name="Vector" data-node-id="I169:13419;19299:30103;393:1553;868:178">
                <div className="absolute inset-[-4.64%_-3.61%]" style={{ "--stroke-0": "rgba(33, 37, 49, 1)" } as React.CSSProperties}>
                  <Image alt="" className="block max-w-none size-full" height={20} src={img6} width={20} unoptimized />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="box-border content-stretch flex flex-[1_0_0] flex-col items-center justify-end min-h-px min-w-px pb-[8px] pt-0 px-0 relative shrink-0" data-name="Teams" data-node-id="I169:13419;756:2784">
          <div className="box-border content-stretch flex flex-col gap-[4px] items-center justify-center px-[12px] py-[8px] relative shrink-0" data-name="* Item Organization" data-node-id="I169:13419;756:2785">
            <div className="absolute bg-white left-1/2 rounded-[10px] size-[38px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Background" data-node-id="I169:13419;756:2785;330:1098" />
            <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Rectangle" data-node-id="I169:13419;756:2785;330:1099">
              <div className="absolute border border-[rgba(111,110,141,0.15)] border-solid inset-0 rounded-[var(--xs,8px)]" data-name="Background" data-node-id="I169:13419;756:2785;330:1099;287:1330">
                <Image alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[var(--xs,8px)] size-full" height={32} src={img7} width={32} unoptimized />
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-[4px] items-center justify-center px-[8px] py-[4px] relative shrink-0 w-full" data-name="* Item Hidden Content" data-node-id="I169:13419;777:2830">
            <div className="box-border content-stretch flex gap-[12px] items-start p-[6px] relative rounded-[var(--xs,8px)] shrink-0" data-name="Primary Large" data-node-id="I169:13419;777:2830;434:1396">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Ic/More/M/Outline" data-node-id="I169:13419;777:2830;434:1396;424:1357">
                <div className="absolute inset-[40%_10%]" data-name="Combined Shape" data-node-id="I169:13419;777:2830;434:1396;424:1357;45:101">
                  <Image alt="" className="block max-w-none size-full" height={20} src={img8} width={20} unoptimized />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute box-border content-stretch flex gap-[12px] items-start left-[10px] p-[8px] rounded-[var(--xs,8px)] top-[283px]" data-name="* Item Section" data-node-id="177:16341">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Ic/Calendar/M/Outline" data-node-id="I177:16341;393:1514">
          <div className="absolute bottom-[5%] left-[5%] right-[5%] top-0" data-name="Vector" data-node-id="I177:16341;393:1514;2473:246">
            <Image alt="" className="block max-w-none size-full" height={20} src={img9} width={20} unoptimized />
          </div>
        </div>
      </div>
    </div>
  );
}

type PrimaryMediumProps = {
  className?: string;
  condition?: "Inactivated";
  hover?: "False" | "True";
};

function PrimaryMedium({ className, condition = "Inactivated", hover = "False" }: PrimaryMediumProps) {
  return (
    <div className={className} data-name="Condition=Inactivated, Hover=False" data-node-id="18:638">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Ic/Placeholder/S/Outline" data-node-id="18:639">
        <div className="absolute inset-[6.25%]" data-name="Combined Shape" data-node-id="I18:639;315:218">
          <div className="absolute inset-[-4.64%]">
            <Image alt="" className="block max-w-none size-full" height={16} src={img10} width={16} unoptimized />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TodayPage() {
  const router = useRouter();
  
  return (
    <div className="bg-white overflow-clip relative rounded-[8px] size-full" data-name="Чаты" data-node-id="381:16716">
      <div className="absolute content-stretch flex flex-col gap-[24px] h-[676px] items-start left-[418px] top-[24px] w-[720px]" data-node-id="381:16722">
        <div className="box-border content-stretch flex gap-[6px] items-center justify-center px-0 py-[4px] relative shrink-0 w-[720px]" data-name="Search" data-node-id="381:16723">
          <div className="box-border content-stretch flex flex-[1_0_0] gap-[6px] items-center justify-center min-h-px min-w-px px-0 py-[4px] relative shrink-0" data-name="Search" data-node-id="381:16724">
            <div className="bg-white border border-[#dbdee7] border-solid flex-[1_0_0] h-[40px] min-h-px min-w-px relative rounded-[var(--xs,8px)] shrink-0" data-name="Light" data-node-id="381:16725">
              <div className="box-border content-stretch flex gap-[8px] h-[40px] items-center overflow-clip px-[16px] py-[10px] relative rounded-[inherit] w-full">
                <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[#acb5d0] text-[14px] whitespace-nowrap" data-node-id="381:16726" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px] overflow-ellipsis overflow-hidden">Найти встречу, запись файл или что то другое</p>
                </div>
                <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-node-id="381:16728">
                  <div className="relative shrink-0 size-[20px]" data-name="Ic/Cancel/S/Outline" data-node-id="381:16729">
                    <div className="absolute inset-0 overflow-clip" data-name="Master" data-node-id="I381:16729;114:111">
                      <div className="absolute inset-[20%]" data-name="Vector" data-node-id="I381:16729;114:111;55:107">
                        <div className="absolute inset-[-5.42%]" style={{ "--stroke-0": "rgba(103, 113, 139, 1)" } as React.CSSProperties}>
                          <Image alt="" className="block max-w-none size-full" height={20} src={img11} width={20} unoptimized />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Ic/Setup/M/Outline" data-node-id="381:16730">
                    <div className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Vector" data-node-id="I381:16730;1466:236">
                      <div className="absolute inset-[-4.06%]" style={{ "--stroke-0": "rgba(103, 113, 139, 1)" } as React.CSSProperties}>
                        <Image alt="" className="block max-w-none size-full" height={16} src={img12} width={16} unoptimized />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0" data-node-id="381:16749">
          <div className="content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0" data-node-id="381:16750">
            <div className="h-[32px] relative shrink-0 w-[720px]" data-node-id="381:16751">
              <div className="absolute h-[32px] left-0 top-0 w-[720px]" data-node-id="381:16752">
                <div className="absolute content-stretch flex h-[32px] items-center left-0 top-0 w-[284px]" data-name="Title" data-node-id="381:16753">
                  <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[32px] items-center min-h-px min-w-px relative shrink-0" data-name="Title" data-node-id="381:16754">
                    <div className="content-stretch flex gap-[var(--xxs,6px)] items-center relative shrink-0" data-name="Date" data-node-id="381:16755">
                      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="381:16756" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[22px] overflow-ellipsis overflow-hidden">Комнаты</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[16px] items-center left-[570px] top-[4px]" data-node-id="457:32162">
                  <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#67718b] text-[12px] whitespace-nowrap" data-node-id="457:32163" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[18px] overflow-ellipsis overflow-hidden">{` Все комнаты`}</p>
                  </div>
                  <div className="content-stretch flex items-center relative shrink-0 w-[56px]" data-node-id="457:32164">
                    <PrimaryMedium className="box-border content-stretch flex gap-[10px] items-start p-[6px] relative rounded-[var(--xxs,6px)] shrink-0" />
                    <PrimaryMedium className="box-border content-stretch flex gap-[10px] items-start p-[6px] relative rounded-[var(--xxs,6px)] shrink-0" />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-start leading-[0] relative shrink-0" data-node-id="381:16762">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-items-start relative shrink-0" data-node-id="381:16763">
                <div className="bg-white border border-[#dbdee7] border-solid col-[1] h-[147px] ml-0 mt-0 relative rounded-[16px] row-[1] w-[230px]" data-node-id="381:16764">
                  <div className="box-border content-stretch flex flex-col gap-[16px] h-[147px] items-start overflow-clip p-[16px] relative rounded-[inherit] w-[230px]">
                    <div className="content-stretch flex gap-[9px] h-[30px] items-center relative shrink-0 w-full" data-node-id="381:16765">
                      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[198px] whitespace-nowrap" data-node-id="381:16766" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[20px] overflow-ellipsis overflow-hidden">Переговорка_Стамбул_1</p>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="Small" data-node-id="381:16767">
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16767;801:2901">
                        <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16767;801:2901;77:186">
                          <Image alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100000px] size-full" height={24} src={img13} width={24} unoptimized />
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16767;801:2902">
                        <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16767;801:2902;19615:17559">
                          <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16767;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                            <p className="leading-[18px]">Антон Потапов</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="381:16768">
                      <div className="bg-[#a1debb] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16769">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16769;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16769;802:3029;19370:19832">
                            <div className="absolute inset-[8.333%]" data-name="Vector" data-node-id="I381:16769;802:3029;19370:19832;81:3147">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img14} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[rgba(53,171,255,0.2)] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16770">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16770;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16770;802:3029;19370:19832">
                            <div className="absolute inset-[4.17%_12.5%]" data-name="Icon (Stroke)" data-node-id="I381:16770;802:3029;19370:19832;81:3152">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img15} width={16} unoptimized />
                            </div>
                            <div className="absolute inset-[41.67%_1.67%_5%_58.33%]" data-name="Union" data-node-id="I381:16770;802:3029;19370:19832;81:3153">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img16} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute left-[202px] size-[12px] top-[119px]" data-name="Ic/Pinned/xxs/Filled" data-node-id="381:16771">
                        <div className="absolute inset-0 overflow-clip" data-name="Master" data-node-id="I381:16771;2287:260">
                          <div className="absolute inset-[5%_5.97%_5%_5%]" data-name="Union" data-node-id="I381:16771;2287:260;2287:252">
                            <Image alt="" className="block max-w-none size-full" height={12} src={img17} width={12} unoptimized />
                          </div>
                        </div>
                      </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-items-start relative shrink-0" data-node-id="381:16772">
                <div className="bg-white border border-[#dbdee7] border-solid col-[1] h-[147px] ml-0 mt-0 relative rounded-[16px] row-[1] w-[230px]" data-node-id="381:16773">
                  <div className="box-border content-stretch flex flex-col gap-[16px] h-[147px] items-start overflow-clip p-[16px] relative rounded-[inherit] w-[230px]">
                    <div className="content-stretch flex gap-[9px] h-[30px] items-center relative shrink-0 w-full" data-node-id="381:16774">
                      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[198px] whitespace-nowrap" data-node-id="381:16775" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[20px] overflow-ellipsis overflow-hidden">Дейлик</p>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="Small" data-node-id="381:16776">
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16776;801:2901">
                        <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16776;801:2901;207:200" />
                        <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 size-[22px] text-[10px] text-center text-white top-1/2 translate-x-[-50%] translate-y-[-50%]" data-node-id="I381:16776;801:2901;207:201" style={{ fontVariationSettings: "'wdth' 100" }}>
                          <p className="leading-[14px] whitespace-pre-wrap">Ж</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16776;801:2902">
                        <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16776;801:2902;19615:17559">
                          <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16776;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                            <p className="leading-[18px]">Женя Маковкин</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="381:16777">
                      <div className="bg-[#a1debb] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16778">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16778;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16778;802:3029;19370:19832">
                            <div className="absolute inset-[8.333%]" data-name="Vector" data-node-id="I381:16778;802:3029;19370:19832;81:3147">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img14} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[rgba(53,171,255,0.2)] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16779">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16779;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16779;802:3029;19370:19832">
                            <div className="absolute inset-[4.17%_12.5%]" data-name="Icon (Stroke)" data-node-id="I381:16779;802:3029;19370:19832;81:3152">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img15} width={16} unoptimized />
                            </div>
                            <div className="absolute inset-[41.67%_1.67%_5%_58.33%]" data-name="Union" data-node-id="I381:16779;802:3029;19370:19832;81:3153">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img16} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute left-[202px] size-[12px] top-[119px]" data-name="Ic/Pinned/xxs/Filled" data-node-id="381:16780">
                      <div className="absolute inset-0 overflow-clip" data-name="Master" data-node-id="I381:16780;2287:260">
                        <div className="absolute inset-[5%_5.97%_5%_5%]" data-name="Union" data-node-id="I381:16780;2287:260;2287:252">
                          <Image alt="" className="block max-w-none size-full" height={12} src={img17} width={12} unoptimized />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid justify-items-start relative shrink-0" data-node-id="381:16781">
                <div className="bg-white border border-[#dbdee7] border-solid col-[1] h-[147px] ml-0 mt-0 relative rounded-[16px] row-[1] w-[230px]" data-node-id="381:16782">
                  <div className="box-border content-stretch flex flex-col gap-[16px] h-[147px] items-start overflow-clip p-[16px] relative rounded-[inherit] w-[230px]">
                    <div className="content-stretch flex gap-[9px] h-[30px] items-center relative shrink-0 w-full" data-node-id="381:16783">
                      <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[198px] whitespace-nowrap" data-node-id="381:16784" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[20px] overflow-ellipsis overflow-hidden">Комната_Михаила</p>
                      </div>
                    </div>
                    <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="Small" data-node-id="381:16785">
                      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16785;801:2901">
                        <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16785;801:2901;207:200" />
                        <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 size-[22px] text-[10px] text-center text-white top-1/2 translate-x-[-50%] translate-y-[-50%]" data-node-id="I381:16785;801:2901;207:201" style={{ fontVariationSettings: "'wdth' 100" }}>
                          <p className="leading-[14px] whitespace-pre-wrap">М</p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16785;801:2902">
                        <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16785;801:2902;19615:17559">
                          <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16785;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                            <p className="leading-[18px]">Михаил Новиков</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-node-id="381:16786">
                      <div className="bg-[#a1debb] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16787">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16787;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16787;802:3029;19370:19832">
                            <div className="absolute inset-[8.333%]" data-name="Vector" data-node-id="I381:16787;802:3029;19370:19832;81:3147">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img14} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-[rgba(53,171,255,0.2)] box-border content-stretch flex gap-[6px] items-center pl-[4px] pr-[8px] py-[2px] relative rounded-[var(--xl,24px)] shrink-0 w-[32px]" data-name="chips" data-node-id="381:16788">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16788;802:3029">
                          <div className="absolute left-1/2 overflow-clip size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="IC" data-node-id="I381:16788;802:3029;19370:19832">
                            <div className="absolute inset-[4.17%_12.5%]" data-name="Icon (Stroke)" data-node-id="I381:16788;802:3029;19370:19832;81:3152">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img15} width={16} unoptimized />
                            </div>
                            <div className="absolute inset-[41.67%_1.67%_5%_58.33%]" data-name="Union" data-node-id="I381:16788;802:3029;19370:19832;81:3153">
                              <Image alt="" className="block max-w-none size-full" height={16} src={img16} width={16} unoptimized />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[720px]" data-node-id="381:16790">
            <div className="h-[32px] relative shrink-0 w-[720px]" data-node-id="381:16791">
              <div className="absolute content-stretch flex h-[32px] items-center left-0 top-0 w-[284px]" data-name="Title" data-node-id="381:16792">
                <div className="content-stretch flex flex-[1_0_0] gap-[16px] h-[32px] items-center min-h-px min-w-px relative shrink-0" data-name="Title" data-node-id="381:16793">
                  <div className="content-stretch flex gap-[var(--xxs,6px)] items-center relative shrink-0" data-name="Date" data-node-id="381:16794">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[16px] text-black whitespace-nowrap" data-node-id="381:16795" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[22px] overflow-ellipsis overflow-hidden">Сегодня</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-center leading-[0] left-[583px] overflow-ellipsis overflow-hidden text-[#67718b] text-[12px] top-[16px] translate-x-[-50%] translate-y-[-50%] whitespace-nowrap" data-node-id="381:16801" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="leading-[18px] overflow-ellipsis overflow-hidden">Смотреть в календаре</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[720px]" data-node-id="381:16802">
              <div className="bg-white border border-[#dbdee7] border-solid h-[56px] relative rounded-[16px] shrink-0 w-full" data-node-id="381:16803">
                <div className="box-border content-stretch flex flex-col gap-[16px] h-[56px] items-start justify-center overflow-clip p-[16px] relative rounded-[inherit] w-full">
                  <div className="content-stretch flex h-[30px] items-center justify-between relative shrink-0 w-full" data-node-id="381:16804">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[349px] whitespace-nowrap" data-node-id="381:16805" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px] overflow-ellipsis overflow-hidden">Дыхательные практики</p>
                    </div>
                    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="381:16806">
                      <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-[170px]" data-name="Small" data-node-id="381:16807">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16807;801:2901">
                          <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16807;801:2901;207:197">
                            <Image alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100000px] size-full" height={24} src={img18} width={24} unoptimized />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16807;801:2902">
                          <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16807;801:2902;19615:17559">
                            <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16807;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                              <p className="leading-[18px]">Машка Машкова</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Open_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#67718b] text-[14px]" data-node-id="381:16808" style={{ fontVariationSettings: "'wdth' 100" }}>
                        11:30 - 12:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[#dbdee7] border-solid h-[56px] relative rounded-[16px] shrink-0 w-full" data-node-id="381:16809">
                <div className="box-border content-stretch flex flex-col gap-[16px] h-[56px] items-start justify-center overflow-clip p-[16px] relative rounded-[inherit] w-full">
                  <div className="content-stretch flex h-[30px] items-center justify-between relative shrink-0 w-full" data-node-id="381:16810">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[349px] whitespace-nowrap" data-node-id="381:16811" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px] overflow-ellipsis overflow-hidden">Концепция личного кабинета</p>
                    </div>
                    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="381:16812">
                      <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-[170px]" data-name="Small" data-node-id="381:16813">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16813;801:2901">
                          <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16813;801:2901;77:186">
                            <Image alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100000px] size-full" height={24} src={img13} width={24} unoptimized />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16813;801:2902">
                          <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16813;801:2902;19615:17559">
                            <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16813;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                              <p className="leading-[18px]">Антон Потапов</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Open_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#67718b] text-[14px]" data-node-id="381:16814" style={{ fontVariationSettings: "'wdth' 100" }}>
                        12:30 - 13:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[#dbdee7] border-solid h-[56px] relative rounded-[16px] shrink-0 w-full" data-node-id="381:16815">
                <div className="box-border content-stretch flex flex-col gap-[16px] h-[56px] items-start justify-center overflow-clip p-[16px] relative rounded-[inherit] w-full">
                  <div className="content-stretch flex h-[30px] items-center justify-between relative shrink-0 w-full" data-node-id="381:16816">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[349px] whitespace-nowrap" data-node-id="381:16817" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px] overflow-ellipsis overflow-hidden">Как дальше жить | Ретро</p>
                    </div>
                    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="381:16818">
                      <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-[170px]" data-name="Small" data-node-id="381:16819">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16819;801:2901">
                          <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16819;801:2901;207:197">
                            <Image alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100000px] size-full" height={24} src={img18} width={24} unoptimized />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16819;801:2902">
                          <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16819;801:2902;19615:17559">
                            <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16819;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                              <p className="leading-[18px]">Машка Машкова</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Open_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#67718b] text-[14px]" data-node-id="381:16820" style={{ fontVariationSettings: "'wdth' 100" }}>
                        13:30 - 14:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[#dbdee7] border-solid h-[56px] relative rounded-[16px] shrink-0 w-full" data-node-id="381:16821">
                <div className="box-border content-stretch flex flex-col gap-[16px] h-[56px] items-start justify-center overflow-clip p-[16px] relative rounded-[inherit] w-full">
                  <div className="content-stretch flex h-[30px] items-center justify-between relative shrink-0 w-full" data-node-id="381:16822">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[349px] whitespace-nowrap" data-node-id="381:16823" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px] overflow-ellipsis overflow-hidden">ASAP баги</p>
                    </div>
                    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="381:16824">
                      <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-[170px]" data-name="Small" data-node-id="381:16825">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16825;801:2901">
                          <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16825;801:2901;207:200" />
                          <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 size-[22px] text-[10px] text-center text-white top-1/2 translate-x-[-50%] translate-y-[-50%]" data-node-id="I381:16825;801:2901;207:201" style={{ fontVariationSettings: "'wdth' 100" }}>
                            <p className="leading-[14px] whitespace-pre-wrap">Ж</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16825;801:2902">
                          <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16825;801:2902;19615:17559">
                            <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16825;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                              <p className="leading-[18px]">Армен Джагирхонян</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Open_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#67718b] text-[14px]" data-node-id="381:16826" style={{ fontVariationSettings: "'wdth' 100" }}>
                        14:30 - 15:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-[#dbdee7] border-solid h-[56px] relative rounded-[16px] shrink-0 w-full" data-node-id="381:16827">
                <div className="box-border content-stretch flex flex-col gap-[16px] h-[56px] items-start justify-center overflow-clip p-[16px] relative rounded-[inherit] w-full">
                  <div className="content-stretch flex h-[30px] items-center justify-between relative shrink-0 w-full" data-node-id="381:16828">
                    <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black w-[349px] whitespace-nowrap" data-node-id="381:16829" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px] overflow-ellipsis overflow-hidden">Не дыхательные практики</p>
                    </div>
                    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-node-id="381:16830">
                      <div className="box-border content-stretch flex gap-[10px] h-[25px] items-center px-0 py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-[170px]" data-name="Small" data-node-id="381:16831">
                        <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Circle" data-node-id="I381:16831;801:2901">
                          <div className="absolute inset-0 rounded-[100000px]" data-name="Background" data-node-id="I381:16831;801:2901;207:200" />
                          <div className="absolute flex flex-col font-['Open_Sans:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 size-[22px] text-[10px] text-center text-white top-1/2 translate-x-[-50%] translate-y-[-50%]" data-node-id="I381:16831;801:2901;207:201" style={{ fontVariationSettings: "'wdth' 100" }}>
                            <p className="leading-[14px] whitespace-pre-wrap">Д</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="* Item Description 2" data-node-id="I381:16831;801:2902">
                          <div className="content-stretch flex gap-[10px] h-[20px] items-center relative shrink-0 w-full" data-name="Title" data-node-id="I381:16831;801:2902;19615:17559">
                            <div className="flex flex-col font-['Open_Sans:Regular',sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap" data-node-id="I381:16831;801:2902;19615:17559;19598:17918" style={{ fontVariationSettings: "'wdth' 100" }}>
                              <p className="leading-[18px]">Дарья Павловна</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="font-['Open_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#67718b] text-[14px]" data-node-id="381:16832" style={{ fontVariationSettings: "'wdth' 100" }}>
                        15:30 - 16:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#eceef4] h-[700px] left-[56px] top-0 w-[300px]" data-name="Главная панель" data-node-id="381:16833">
        <div className="absolute h-[236px] left-0 top-[224px] w-[300px]" data-node-id="381:16834" />
        <div className="absolute content-stretch flex flex-col items-start left-0 top-[51px] w-[300px]" data-node-id="381:16836">
          <div className="h-[10px] relative shrink-0 w-full" data-node-id="I381:16836;169:13846">
            <Image alt="" className="block max-w-none size-full" height={10} src={img19} width={300} unoptimized />
          </div>
          <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="I381:16836;169:13848">
            <div className="box-border content-stretch flex flex-col gap-[16px] items-center justify-center px-[16px] py-[8px] relative shrink-0 w-full" data-node-id="I381:16836;169:14013">
              <div className="bg-[#832ff4] box-border content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[10px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="button" data-node-id="I381:16836;169:14014">
                <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="I381:16836;169:14016" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px]">Начать встречу</p>
                </div>
                <div className="absolute left-[232px] size-[20px] top-[10px]" data-name="Ic/Phone/M/Outline" data-node-id="I381:16836;169:14017">
                  <div className="absolute inset-[15%_5%]" data-name="Vector" data-node-id="I381:16836;169:14017;868:178">
                    <div className="absolute inset-[-4.64%_-3.61%]" style={{ "--stroke-0": "rgba(255, 255, 255, 1)" } as React.CSSProperties}>
                      <Image alt="" className="block max-w-none size-full" height={20} src={img20} width={20} unoptimized />
                    </div>
                  </div>
                </div>
              </div>
              <div className="border border-[#dbdee7] border-solid box-border content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[10px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="button" data-node-id="I381:16836;169:14018">
                <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#67718b] text-[14px] text-center whitespace-nowrap" data-node-id="I381:16836;169:14020" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px]">Запланировать встречу</p>
                </div>
              </div>
              <div className="border border-[#dbdee7] border-solid box-border content-stretch flex gap-[8px] h-[40px] items-center px-[16px] py-[10px] relative rounded-[var(--xs,8px)] shrink-0 w-full" data-name="button" data-node-id="I381:16836;169:14022">
                <div className="flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#67718b] text-[14px] text-center whitespace-nowrap" data-node-id="I381:16836;169:14024" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px]">Подключиться</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[16px] relative shrink-0 w-full" data-node-id="I381:16836;169:13850">
            <Image alt="" className="block max-w-none size-full" height={16} src={img25} width={300} unoptimized />
          </div>
          <div className="box-border content-stretch flex flex-col items-center justify-center p-[8px] relative shrink-0 w-full" data-node-id="I381:16836;169:13852">
            <div className="box-border content-stretch flex gap-[10px] h-[40px] items-center px-[8px] py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-full cursor-pointer" data-name="Primary" data-node-id="I381:16836;169:13855" onClick={() => router.push('/')}>
              <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Circle" data-node-id="I381:16836;169:13855;437:2092">
                <div className="absolute inset-[18.75%_21.88%_21.88%_21.88%]" data-name="Vector" data-node-id="I381:16836;169:13855;437:2092;158:11555">
                  <Image alt="" className="block max-w-none size-full" height={32} src={img26} width={32} unoptimized />
                </div>
                <div className="absolute flex flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[17px] justify-center leading-[0] left-[16px] text-[#832ff4] text-[10px] text-center top-[16.5px] translate-x-[-50%] translate-y-[-50%] w-[8px]" data-node-id="I381:16836;169:13855;437:2092;158:11566" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[14px] whitespace-pre-wrap">3</p>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="*Title" data-node-id="I381:16836;169:13855;19564:17593">
                <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[#832ff4] text-[14px] whitespace-nowrap" data-node-id="I381:16836;169:13855;19564:17593;19564:17454" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px] overflow-ellipsis overflow-hidden">Сегодня</p>
                </div>
              </div>
            </div>
            <div className="bg-white box-border content-stretch flex gap-[10px] h-[40px] items-center px-[8px] py-[4px] relative rounded-[var(--xs,8px)] shrink-0 w-full cursor-pointer" data-name="Primary" data-node-id="I381:16836;169:15297" onClick={() => router.push('/today')}>
              <div className="overflow-clip relative shrink-0 size-[32px]" data-name="Circle" data-node-id="I381:16836;169:15297;437:2074">
                <div className="absolute left-1/2 size-[20px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Ic/Recent/M/Outline" data-node-id="I381:16836;169:15297;437:2074;19370:19822">
                  <div className="absolute inset-[5%]" data-name="Vector" data-node-id="I381:16836;169:15297;437:2074;19370:19822;965:169">
                    <div className="absolute inset-[-3.61%]" style={{ "--stroke-0": "rgba(103, 113, 139, 1)" } as React.CSSProperties}>
                      <Image alt="" className="block max-w-none size-full" height={20} src={img27} width={20} unoptimized />
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] h-full items-center overflow-clip relative shrink-0 w-[222px]" data-name="*Title" data-node-id="I381:16836;169:15297;19564:17476">
                <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I381:16836;169:15297;19564:17476;19564:17454" style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[20px] overflow-ellipsis overflow-hidden">{`Предстоящие  `}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col h-[52px] items-start justify-center left-0 top-0 w-[300px]" data-name="Primary" data-node-id="381:16837">
          <div className="box-border content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px px-[16px] py-[10px] relative shrink-0 w-full" data-name="Container" data-node-id="I381:16837;818:3075">
            <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-center min-h-px min-w-px relative shrink-0" data-name="Center" data-node-id="I381:16837;818:3077">
              <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-center min-h-px min-w-px relative shrink-0" data-name="Avatar + Title" data-node-id="I381:16837;818:3078">
                <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-start min-h-px min-w-px relative shrink-0" data-name="Title" data-node-id="I381:16837;818:3078;476:2082">
                  <div className="flex flex-[1_0_0] flex-col font-['Open_Sans:SemiBold',sans-serif] font-semibold h-[20px] justify-center leading-[0] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black whitespace-nowrap" data-node-id="I381:16837;818:3078;476:2082;464:1728" style={{ fontVariationSettings: "'wdth' 100" }}>
                    <p className="leading-[20px] overflow-ellipsis overflow-hidden">Встречи</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Frame className="absolute h-[700px] left-0 top-0 w-[56px]" />
    </div>
  );
}

