import { contact } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function TopBar() {
  return (
    <div className="border-b border-white/10 bg-[#0a1014] text-[12.5px] leading-[18.75px]">
      <div className="container-site flex h-9 items-center justify-between gap-4">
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
