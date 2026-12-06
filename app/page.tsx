import LabRoom from "@/components/room/lab-room"
import { getPersonalInfo } from "@/lib/data"

export default function Home() {
  const personal = getPersonalInfo()
  const linkedin = personal.social.find((s) => s.platform === "LinkedIn")?.url
  const github = personal.social.find((s) => s.platform === "GitHub")?.url

  return <LabRoom email={personal.email} bookingUrl={personal.bookingUrl} linkedin={linkedin} github={github} />
}
