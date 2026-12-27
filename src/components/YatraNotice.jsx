import Link from "next/link";
import { connection } from "next/server";
import NoticeBox from "./NoticeBox";

export async function getYatraStatus() {
  await connection();
  const now = new Date();
  const timeZone = "Asia/Kolkata";
  const day = now.toLocaleDateString("en-CA", { timeZone });
  const closed = day === "2026-12-27";
  return {
    closed,
    date: now.toLocaleDateString("en-IN", { timeZone, dateStyle: "long" }),
    headline: closed ? "Yatra closed today" : "Yatra status awaiting update",
    message: closed
      ? "Local update from Katra. Reopening time has not been confirmed."
      : "Check with the Shrine Board before starting the trek.",
  };
}

export default async function YatraNotice() {
  const status = await getYatraStatus();
  return (
    <Link href="/travel/yatra-status" className="block rounded-2xl bg-white hover:shadow-md">
      <NoticeBox type={status.closed ? "warning" : "info"} title={status.headline + " · " + status.date}>
        {status.message} <strong>View Yatra status →</strong>
      </NoticeBox>
    </Link>
  );
}
