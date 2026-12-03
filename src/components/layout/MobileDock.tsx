import Link from "next/link";
import { whatsappLink } from "@/data/site";

/** Thumb-reach actions on phones. Hidden from the lg breakpoint up. */
export default function MobileDock() {
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-2 lg:hidden">
      <Link href="/#garage" className="flex h-12 items-center justify-center bg-amber-500 text-base font-bold text-slate-900">
        Find parts
      </Link>
      <a href={whatsappLink("Hi Winch-In, I need help with a part.")} className="flex h-12 items-center justify-center bg-green-700 text-base font-bold text-white">
        WhatsApp us
      </a>
    </nav>
  );
}
