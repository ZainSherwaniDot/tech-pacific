import type { Metadata } from "next";
import PlaceHolder from "@/components/PlaceHolder/PlaceHolder";

export const metadata: Metadata = {
  title: "Partner Login | Tech Pacific Distribution FZCO",
  description:
    "Partner account functionality is in the works. Contact Tech Pacific with questions about partner access or accounts.",
};

export default function PartnerLoginPage() {
  return (
    <PlaceHolder
      breadcrumbLabel="Partner Login"
      titleCopy="Accounts functionality is in the works."
      primaryButtonText="Talk to us"
      formEyebrow="ENQUIRIES"
      formHeading="Need to discuss partner access?"
      formDescription="Partner login is not available yet. Use the form to ask the team about future account access or another partnership question."
      formCardEyebrow="PARTNER ACCOUNT ENQUIRY"
      // formCardDescription="Share a little context and the team can direct your enquiry."
      enquiryTypes={[
        "Partner login question",
        "Partner account enquiry",
        "Partnership enquiry",
        "Other",
      ]}
      enquiryLabel="I am contacting about"
      messageLabel="What would you like to discuss?"
      messagePlaceholder="Tell us about your company and your partner access question."
      // submitLabel="Prepare account enquiry email"
      subjectPrefix="Partner account enquiry"
    />
  );
}
