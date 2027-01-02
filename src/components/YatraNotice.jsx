import Link from "next/link";
import { connection } from "next/server";
import NoticeBox from "./NoticeBox";
import { yatraDisplayDate } from "@/lib/yatra-display-date.mjs";

export async function getYatraStatus() {
  await connection();
  // Keep the last confirmed status until a newer authoritative update is available.
  return {
    closed: false,
    today: yatraDisplayDate(),
    headline: "Yatra open",
    message: "The Vaishno Devi Yatra has resumed from Katra to Bhawan. Follow the latest Shrine Board advisories before starting your trek.",
    report: {
      url: "https://ddindia.co.in/2026/12/mata-vaishno-devi-pilgrimage-resumes-after-remaining-suspended-for-3-days-due-to-inclement-weather/",
      dateTime: "2026-12-28T09:52:00+05:30",
      label: "28 December 2026, 9:52 am IST",
      summary: "DD India reported that the Shrine Board announced the resumption of the pilgrimage on Monday morning after a three-day weather-related suspension.",
    },
  };
}

export default async function YatraNotice() {
  const status = await getYatraStatus();
  return (
    <Link href="/travel/yatra-status" className="block rounded-2xl bg-white hover:shadow-md">
      <NoticeBox type={status.closed ? "warning" : "success"} title={status.headline + " · Today: " + status.today}>
        Latest reported status (not a live confirmation). {status.message} <strong>View Yatra status →</strong>
      </NoticeBox>
    </Link>
  );
}
