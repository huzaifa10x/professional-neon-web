import Image from "next/image";
import Link from "next/link";
import { contact, serviceLinks } from "@/lib/site";
import { PhoneIcon } from "@/components/icons";

export function TopBar() {
  return (
    <div className="bg-ink text-[12.5px] leading-[18.75px]">
      <div className="container-site flex h-9 items-center justify-between gap-4">
        <p className="truncate text-white/60 max-md:hidden">{contact.address}</p>
        <div className="flex items-center gap-5 max-md:w-full max-md:justify-center">
          {[contact.phones.landline, contact.phones.mobile].map((phone) => (
            <a key={phone.href} href={phone.href} className="flex items-center gap-2 text-white/80 hover:text-brand">
              <PhoneIcon className="size-3.5 text-brand" />
              {phone.display}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServiceBar() {
  return (
    <nav aria-label="Services" className="border-b border-line bg-white">
      <ul className="container-site flex h-[63px] items-center gap-2 overflow-x-auto [scrollbar-width:none]">
        {serviceLinks.map((s) => (
          <li key={s.label} className="shrink-0">
            <Link
              href={s.href}
              className="flex items-center gap-2 rounded-full border border-line bg-white py-[5px] pl-1.5 pr-4 text-[13px] font-semibold text-ink-2 transition-colors hover:border-brand hover:bg-brand/10"
            >
              <span className="grid size-7 place-items-center rounded-full bg-surface">
                <Image src={s.icon} alt="" width={16} height={16} />
              </span>
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
