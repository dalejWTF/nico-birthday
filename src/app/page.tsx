import { LoveLettersExperience } from "@/features/love-letters/components/LoveLettersExperience";
import { BirthdayCountdownGate } from "@/features/love-letters/components/BirthdayCountdownGate";

export default function Home() {
  return (
    <BirthdayCountdownGate
      targetDate={
        process.env.NEXT_PUBLIC_BIRTHDAY_DATE
      }
    >
      <LoveLettersExperience />
    </BirthdayCountdownGate>
  );
}