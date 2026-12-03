import Image from "next/image";

/** The real Winch-In badge. Pass a height class to change the size, the width follows. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/winch-in-logo.png"
      alt="Winch-In, importer and distributor of MCC and Runva since 1989"
      width={1508}
      height={688}
      priority
      className={`h-10 w-auto ${className}`}
    />
  );
}
