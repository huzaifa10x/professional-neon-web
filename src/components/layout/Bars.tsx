import { contact } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function TopBar() {
  return (
    <div className="border-b border-white/10 bg-[#0a1014] text-[12.5px] leading-[18.75px]">
      {/* Same desktop edges as the header below, so the address lines up with the
          logo/banner copy and the numbers with the WhatsApp button/banner arrows. */}
      <div className="mx-auto flex h-9 w-full max-w-[1200px] items-center justify-between gap-4 px-5 md:px-6 lg:max-w-none lg:pl-[6.5vw] lg:pr-[3vw] min-[100rem]:pl-[calc(50%-600px)] min-[100rem]:pr-[calc(50%-600px)]">
        <p className="truncate text-white/70 max-md:hidden">{contact.address}</p>
        <div className="flex items-center gap-5 max-md:w-full max-md:justify-center">
          {[contact.phones.landline, contact.phones.mobile].map((phone) => (
            <a key={phone.href} href={phone.href} className="flex items-center gap-2 text-white/85 transition-colors hover:text-brand">
              <PhoneIcon className="size-3.5 text-brand" />
              {phone.display}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
