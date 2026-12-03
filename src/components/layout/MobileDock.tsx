import Link from "next/link";
import { whatsappLink } from "@/data/site";

/** Thumb-reach actions on phones. Hidden from the lg breakpoint up. */
export default function MobileDock() {
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-neutral-200 bg-white/95 p-2 backdrop-blur lg:hidden">
      <Link href="/#garage" className="flex h-12 items-center justify-center rounded-full bg-neutral-950 text-sm font-semibold text-white">
        Find parts
      </Link>
      <a href={whatsappLink("Hi Winch-In, I need help with a part.")} className="flex h-12 items-center justify-center rounded-full bg-red-600 text-sm font-semibold text-white">
        WhatsApp us
      </a>
    </nav>
  );
}
