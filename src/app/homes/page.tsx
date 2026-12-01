import type { Metadata } from "next";
import { HomesSearch } from "@/components/HomesSearch";
import { HowItWorks } from "@/components/HowItWorks";
import { Container, Eyebrow, Section } from "@/components/ui";
import { HOW_IT_WORKS } from "@/content/howItWorks";
import { readFilters } from "@/lib/listingFormat";

export const metadata: Metadata = {
  title: "San Antonio Homes for Sale",
  description: "Search homes, land, and rentals for sale across San Antonio and the Hill Country with The Nelson Team.",
  alternates: { canonical: "/homes" },
};

type Params = Record<string, string | string[] | undefined>;

export default async function HomesPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const f = readFilters(params);
  return (
    <Section className="pt-8! lg:pt-10!">
      <Container>
        <Eyebrow>Search homes</Eyebrow>
        <div className="flex flex-col gap-x-8 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl">Find your next home.</h1>
          {HOW_IT_WORKS.search && (
            <HowItWorks flow={HOW_IT_WORKS.search} className="mt-5 self-start sm:mt-0 sm:self-auto" />
          )}
        </div>

        <HomesSearch filters={f} params={params} basePath="/homes" />
      </Container>
    </Section>
  );
}
