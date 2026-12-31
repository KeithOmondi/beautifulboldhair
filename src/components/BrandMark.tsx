import { DEMO } from "../lib/demo";
import { cx } from "./ui";

/** The salon's round logo mark (Zelvani Hair Studio). It has no city printed on it, so it is right for every branch. */
export default function BrandMark({ className }: { className?: string }) {
  return <img src={DEMO ? "/demo/mark.svg" : "/brand-mark.svg"} alt="" width={512} height={512} decoding="async" className={cx("shrink-0 rounded-full", className)} />;
}
