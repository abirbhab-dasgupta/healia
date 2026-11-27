import { Hero } from "@/components/landing/hero";
import { ProofStrip } from "@/components/landing/proof-strip";
import { WhyHealia } from "@/components/landing/why-healia";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Integrity } from "@/components/landing/integrity";
import { Languages } from "@/components/landing/languages";
import { Independent } from "@/components/landing/independent";
import { Boundaries } from "@/components/landing/boundaries";
import { AvatarNote } from "@/components/landing/avatar-note";
import { Closing } from "@/components/landing/closing";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <WhyHealia />
      <HowItWorks />
      <Integrity />
      <Languages />
      <Independent />
      <Boundaries />
      <AvatarNote />
      <Closing />
    </>
  );
}