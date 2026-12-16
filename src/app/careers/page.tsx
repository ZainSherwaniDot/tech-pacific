import type { Metadata } from "next";
import PlaceHolder from "@/components/PlaceHolder/PlaceHolder";

export const metadata: Metadata = {
  title: "Careers | Tech Pacific Distribution FZCO",
  description:
    "Career information is coming soon. Introduce your experience and how you might contribute to Tech Pacific Distribution FZCO.",
};

export default function CareersPage() {
  return (
    <PlaceHolder
      breadcrumbParent={null}
      breadcrumbLabel="Careers"
      // formHeading="How could you contribute?"
      // formDescription="Share your experience, strengths, and where you might add value to Tech Pacific."
      formCardEyebrow="CAREER ENQUIRY"
      // formCardDescription="A few details will help the team understand your background."
      enquiryTypes={[
        "Sales & business development",
        "Technical infrastructure",
        "Vendor and reseller partnerships",
        "Operations and logistics",
        "Other",
      ]}
      enquiryLabel="My area of experience"
      messageLabel="How can you contribute to Tech Pacific?"
      messagePlaceholder="Describe your experience, strengths, or the kind of role you have in mind."
      // submitLabel="Prepare careers enquiry email"
      subjectPrefix="Careers enquiry"
    />
  );
}
